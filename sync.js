(() => {
const V = "https://www.gstatic.com/firebasejs/12.4.0/";
const CONFIG = { apiKey:"AIzaSyBJmurGCDhkpXj9I4Le69jfU_4MqbUDRII", authDomain:"reclatrack.firebaseapp.com", projectId:"reclatrack", appId:"1:763379403825:web:41a83e0a279b6f4d525910" };
const KEYS = ["type","owner","phone","meter","address","sector","status","subject","treatment","created","resolved","lat","lng","deletedAt"];
const same = (a, b) => KEYS.every(k => (a[k] || "") === (b[k] || "")) && a.files.map(f => f.fid).join() === (b.files || []).map(f => f.fid).join();
const isDirty = r => r.dirty || r.rev === undefined;

async function firebaseCloud(){
  const [A, U, F] = await Promise.all([import(V+"firebase-app.js"), import(V+"firebase-auth.js"), import(V+"firebase-firestore.js")]);
  const app = A.initializeApp(CONFIG), auth = U.getAuth(app), db = F.getFirestore(app);
  const ref = p => F.doc(db, ...p.split("/"));
  return {
    onUser: fn => U.onAuthStateChanged(auth, u => fn(u && u.email)),
    login: (e, p) => U.signInWithEmailAndPassword(auth, e, p),
    logout: () => U.signOut(auth),
    reset: e => U.sendPasswordResetEmail(auth, e),
    get: async p => (await F.getDoc(ref(p))).data(),
    set: (p, d) => F.setDoc(ref(p), d),
    del: p => F.deleteDoc(ref(p)),
    tx: (p, fn) => F.runTransaction(db, async t => { const d = fn((await t.get(ref(p))).data()); if (d) t.set(ref(p), d); }),
    watch: (fn, err) => F.onSnapshot(F.collection(db, "complaints"), s => fn(s.docChanges().map(c => c.doc.data())), err)
  };
}

const box = document.createElement("section");
box.className = "panel";
box.innerHTML = `<h2>المزامنة</h2>
<div id="loginBox"><label>البريد الإلكتروني</label><input id="email" type="email" dir="ltr" autocomplete="username">
<label>كلمة السر</label><input id="pass" type="password" dir="ltr" autocomplete="current-password">
<div class="actions"><button type="button" id="login">دخول</button></div></div>
<p class="hint" id="syncState"></p>
<div class="actions hidden" id="userBox"><button type="button" id="syncNow">مزامنة الآن</button><button type="button" class="secondary" id="logout">خروج</button></div>`;
document.querySelector("main").prepend(box);

let cloud, user, stop, last = "", chain = Promise.resolve(), starting;
const remote = new Map();
const purged = () => JSON.parse(localStorage.getItem("purged") || "[]");
const say = msg => {
  const n = records.filter(isDirty).length + purged().length;
  $("syncState").textContent = msg || (user ? `${last ? "آخر مزامنة: " + last : "في انتظار المزامنة"} · غير متزامنة: ${n}` : "سجّل الدخول لمشاركة الشكايات");
};
const queue = job => (chain = chain.then(job).catch(e => say(e && e.code === "permission-denied" ? "هذا الحساب غير مسموح له" : "تعذرت المزامنة، ستُعاد المحاولة")));

// Writes one record locally without marking it as a user change.
function store(rec, newFiles = [], removeId){
  return new Promise((ok, no) => {
    const t = idb.transaction(["rec","files"], "readwrite");
    newFiles.forEach(f => t.objectStore("files").put(f));
    if (removeId){
      const old = records.find(r => r.id === removeId);
      if (old) old.files.forEach(f => t.objectStore("files").delete(f.fid));
      t.objectStore("rec").delete(removeId);
    } else t.objectStore("rec").put(rec);
    t.oncomplete = () => {
      records = records.filter(r => r.id !== (removeId || rec.id));
      if (rec) records.push(rec);
      if (!document.querySelector("#list .solve:not(.hidden)")) render(); ok();
    };
    t.onabort = () => no(t.error);
  });
}

async function pull(d){
  const local = records.find(r => r.id === d.id);
  if (d.purged){ if (local && !isDirty(local)) await store(null, [], d.id); return; }
  if (local && (isDirty(local) || local.rev >= d.rev)) return;
  const have = new Set(local ? local.files.map(f => f.fid) : []), got = [];
  for (const f of d.files){
    if (have.has(f.fid)) continue;
    const doc = await cloud.get(`complaints/${d.id}/files/${f.fid}`);
    if (doc) got.push({ fid:f.fid, data:doc.data });
  }
  if (records.find(r => r.id === d.id) !== local) return;
  await store({ ...d, dirty:false, remoteFids:d.files.map(f => f.fid) }, got);
}

async function push(local){
  const path = `complaints/${local.id}`, old = new Set(local.remoteFids || []);
  const files = []; let tooBig = 0;
  for (const f of local.files){
    if (!old.has(f.fid)){
      const data = await getFile(f.fid);
      if (!data || data.length > 1000000){ tooBig++; continue; }
      await cloud.set(`${path}/files/${f.fid}`, { data });
    }
    files.push(f);
  }
  let conflict, rev;
  await cloud.tx(path, cur => {
    conflict = null;
    if (cur && cur.rev !== local.rev){ conflict = cur; return; }
    rev = (cur ? cur.rev : 0) + 1;
    const doc = { id:local.id, rev, by:user, files };
    KEYS.forEach(k => doc[k] = local[k] || "");
    return doc;
  });
  if (records.find(r => r.id === local.id) !== local) return;
  if (conflict){
    if (!conflict.purged && same(local, conflict)) return store({ ...local, rev:conflict.rev, dirty:false, remoteFids:local.files.map(f => f.fid) });
    // Both sides changed: keep this phone's version as a separate copy.
    const id = local.id + "-c" + Date.now().toString(36);
    const copy = { ...local, id, subject:"(نسخة متعارضة) " + local.subject, rev:undefined, remoteFids:[], dirty:true, files:[] };
    const extra = [];
    for (const f of local.files){ const fid = newId(), data = await getFile(f.fid); if (data){ extra.push({ fid, data }); copy.files.push({ ...f, fid }); } }
    await store(copy, extra);
    await store(null, [], local.id);
    await pull(conflict);
    toast("عُدلت الشكاية من هاتف آخر؛ حُفظت نسختك منفصلة");
    return;
  }
  const kept = new Set(files.map(f => f.fid));
  for (const fid of old) if (!kept.has(fid)) await cloud.del(`${path}/files/${fid}`);
  await store({ ...local, rev, dirty:tooBig > 0, remoteFids:[...kept] });
  if (tooBig) toast("مرفق كبير لم يُرسل إلى الهاتف الآخر");
}

async function syncAll(){
  if (!user || !ready || !navigator.onLine) return say();
  say("جارٍ المزامنة...");
  for (const p of purged()){
    await cloud.tx(`complaints/${p}`, cur => ({ id:p, purged:true, rev:(cur ? cur.rev : 0) + 1 }));
    localStorage.setItem("purged", JSON.stringify(purged().filter(x => x !== p)));
  }
  for (const d of remote.values()) await pull(d);
  for (const r of records.filter(isDirty)) await push(r);
  last = new Date().toLocaleTimeString("fr-FR", { hour:"2-digit", minute:"2-digit" });
  say();
}
const sync = () => queue(syncAll);

function onUser(email){
  user = email;
  $("loginBox").classList.toggle("hidden", !!email);
  $("userBox").classList.toggle("hidden", !email);
  if (stop) stop(); stop = null; remote.clear();
  if (email) stop = cloud.watch(docs => { docs.forEach(d => remote.set(d.id, d)); sync(); }, () => say("هذا الحساب غير مسموح له أو تعذر الاتصال"));
  say();
}

function start(){
  if (starting) return starting;
  return starting = (window.__cloud ? Promise.resolve(window.__cloud) : firebaseCloud())
    .then(c => { cloud = c; c.onUser(onUser); })
    .catch(() => { starting = null; say("المزامنة تحتاج إلى الإنترنت"); });
}

$("login").onclick = async () => {
  await start();
  if (!cloud) return;
  try { await cloud.login($("email").value.trim(), $("pass").value); $("pass").value = ""; }
  catch { say("تعذر الدخول: تحقق من البريد وكلمة السر"); }
};
$("logout").onclick = async () => { await cloud.logout(); window.dispatchEvent(new Event("recla-logout")); };
window.recla = {
  login: async (e, p) => { await start(); if (!cloud) throw 0; await cloud.login(e, p); },
  reset: async e => { await start(); if (!cloud) throw 0; await cloud.reset(e); }
};
$("syncNow").onclick = sync;
window.addEventListener("online", () => { start(); sync(); });
window.addEventListener("recla-saved", sync);
setInterval(() => { if (document.visibilityState === "visible") sync(); }, 60000);
const wait = setInterval(() => { if (ready){ clearInterval(wait); say(); start(); } }, 200);
})();

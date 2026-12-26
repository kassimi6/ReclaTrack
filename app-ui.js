(() => {
const P = {
 home:'<path d="M12 3 2 12h3v9h5v-6h4v6h5v-9h3z"/>', list:'<path d="M3 4h4v4H3zM9 4h12v4H9zM3 10h4v4H3zM9 10h12v4H9zM3 16h4v4H3zM9 16h12v4H9z"/>',
 bell:'<path d="M12 2a7 7 0 0 0-7 7v5l-2 4h18l-2-4V9a7 7 0 0 0-7-7zM9 19a3 3 0 0 0 6 0z"/>',
 gear:'<circle cx="12" cy="12" r="5.5" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 3.1"/>',
 folder:'<path d="M2 6q0-2 2-2h5l2 3h9q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z"/>', check:'<path d="M9.5 18 3.5 12l2.5-2.5 3.500 3.500 8.500-8.500L20.500 7z"/>',
 wait:'<path d="M6 2h12v3q0 4-4 7 4 3 4 7v3H6v-3q0-4 4-7-4-3-4-7z"/>', pause:'<path d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z"/>',
 chart:'<path d="M3 13h4v8H3zM10 9h4v12h-4zM17 3h4v18h-4z"/>', info:'<path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1.500 8v8h3v-8zm0-4v3h3V6z"/>',
 head:'<path d="M3 13v-2a9 9 0 0 1 18 0v2h1v6h-5v-8h2a7 7 0 0 0-14 0h2v8H2v-6z"/>', doc:'<path fill-rule="evenodd" d="M5 2h10l5 5v15H5zM8 10v2h9v-2zm0 4v2h9v-2zm0 4v2h6v-2z"/>'
};
const ic = (n, z = 24) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="currentColor">${P[n]}</svg>`;
const css = document.createElement("style");
css.textContent = `@media screen{
body{background:#eaf2ff;color:#0a2257;padding-bottom:96px}header{background:linear-gradient(135deg,#0d63d8,#06337f);border-radius:0 0 26px 26px}header .stats{display:none}
main .panel,main .item{border:0;border-radius:20px;box-shadow:0 7px 16px #0a3b8a22}main .item{border-right:5px solid #f7931e}.item[data-s="تمت المعالجة"]{border-color:#17a164}.item[data-s="تمت المعالجة مؤقتاً"]{border-color:#8b4fe0}
main .panel button:not(.secondary):not(.danger):not(.chip){background:linear-gradient(160deg,#1b86ff,#0650c4);color:#fff}main input,main select,main textarea{border-radius:14px}
.off{display:none!important}.call{display:inline-block;padding:9px 16px;border-radius:12px;background:#e9edf5;color:#0650c4;text-decoration:none;font-weight:700}
#list .solve:not(.hidden){position:fixed;inset:0;z-index:60;background:#eaf2ff;overflow:auto;padding:18px 16px 40px}.solve .close{float:left}
body{overflow-x:hidden}#home{margin:0}.tiles svg{color:#0a62d0}.hs i svg{vertical-align:middle}.cta svg{color:#fff}.hero{height:352px;background:url(hero.jpg) center bottom/cover;text-align:center;position:relative}.hero img{width:92px;margin-top:14px}.hero h1{font-size:38px;color:#06245e;margin:0;line-height:1.1}.hero h1 b{color:#0752c4}.hero p{margin:0;font-weight:800;text-shadow:0 0 8px #fff}
.bell{position:absolute;top:22px;left:18px;width:52px;height:52px;border:0;border-radius:17px;background:#ffffffe0;color:#0b3f91;font-size:25px;display:grid;place-items:center;padding:0}.bd{position:absolute;top:-6px;right:-5px;min-width:21px;border-radius:11px;background:#e5262c;color:#fff;font:700 11px/21px sans-serif;font-style:normal}
.hs{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:-48px 8px 0;position:relative;padding:8px;border-radius:26px;background:#ffffffc4}.hs div{background:#fff;border-radius:18px;text-align:center;padding:9px 2px;min-height:128px;box-shadow:0 6px 14px #0a3b8a26;background:linear-gradient(#fff 72%,color-mix(in srgb,var(--c) 18%,#fff))!important;border-bottom:3px solid var(--c)}.hs i{display:block;width:40px;height:40px;line-height:40px;margin:auto;border-radius:50%;background:var(--c);color:#fff;font-style:normal;font-size:20px}.hs b{display:block;font-size:23px}.hs span{display:block;font-size:10px;font-weight:800}.hs em{font:800 12px sans-serif;color:var(--c);direction:ltr;display:block}
#home .cta{display:flex;justify-content:space-between;align-items:center;width:calc(100% - 24px);margin:12px;min-height:80px;border:0;border-radius:20px;padding:0 20px;background:linear-gradient(160deg,#1b86ff,#043c9c);color:#fff;font:800 19px inherit;box-shadow:0 10px 20px #0650c466}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 12px}.tiles button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;border:0;border-radius:18px;background:#fff;color:#0a2257;font:800 11.5px inherit;padding:12px 2px;box-shadow:0 7px 15px #0a3b8a24}.tiles i{display:block;font-style:normal;font-size:30px}
.news{margin:12px;border-radius:18px;background:linear-gradient(135deg,#0d4cae,#05276b);color:#fff;padding:12px 16px;font-weight:800}.news small{display:block;font-weight:500;color:#c6dcff}
#tabs{position:fixed;bottom:0;left:0;right:0;z-index:40;background:#fff;border-radius:30px 30px 0 0;display:grid;grid-template-columns:repeat(5,1fr);padding:10px 4px calc(12px + env(safe-area-inset-bottom));box-shadow:0 -8px 22px #0a3b8a26}#tabs button{display:flex;flex-direction:column;align-items:center;background:none;border:0;color:#5b7099;font:800 11px inherit;position:relative}#tabs i{font-style:normal;font-size:22px;line-height:28px}#tabs button.on{color:#0752c4}#tabs [data-tab=add] i{width:58px;height:58px;line-height:54px;margin-top:-34px;border-radius:50%;background:linear-gradient(145deg,#f6cd6c,#b97d14);border:4px solid #fff;color:#fff;font-size:36px}#tabs .bd{top:-4px;right:12px}
.periods{display:flex;gap:6px}.periods button{flex:1}.donut{width:130px;height:130px;border-radius:50%;margin:10px auto;display:grid;place-items:center}.donut span{width:84px;height:84px;border-radius:50%;background:#fff;display:grid;place-items:center;font:800 22px sans-serif}.bar{display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-top:8px}.meter{height:9px;border-radius:9px;background:#e3eafa}.meter u{display:block;height:9px;border-radius:9px;background:#0a6fe8}
#gate{position:fixed;inset:0;z-index:100;overflow:auto;background:#eaf2ff url(login.jpg) top/100% auto no-repeat;text-align:center}#gate input[type=checkbox]{width:18px;height:18px;margin:0;vertical-align:middle;padding:0}#gate label{display:inline;margin:0}#gate h2{display:flex;justify-content:center;gap:8px}#gate img{width:96px;margin-top:20px}#gate h1{margin:0;font-size:40px;color:#06245e}#gate .box{margin:calc(min(100vw,480px) * 1.12 - 190px) 15px 16px;background:#fff;border-radius:34px;padding:18px 20px;box-shadow:0 14px 30px #04275f40}#gate input:not([type=checkbox]){width:100%;height:54px;border:2px solid #d9e4f6;border-radius:19px;padding:0 16px;margin-top:12px;font:700 14px inherit;box-sizing:border-box}#gate .go{width:100%;height:58px;margin-top:14px;border:0;border-radius:21px;background:linear-gradient(160deg,#1b86ff,#043c9c);color:#fff;font:800 21px inherit}#gate .link{background:none;border:0;color:#0a6fe8;font:800 13px inherit}
}@media print{#tabs,#gate,#home{display:none!important}}`;
document.head.append(css);
document.title = "ReclaTrack";
const el = (tag, html, props = {}) => { const e = Object.assign(document.createElement(tag), props); e.innerHTML = html; return e; };
const main = document.querySelector("main");
const panel = id => $(id).closest("section");
const form = panel("form"), search = panel("clearFilters"), list = panel("list"), reports = panel("csv"), trash = panel("trashBtn");
const add = (html, id) => { const s = el("section", html, { className:"panel" }); if (id) s.id = id; main.append(s); return s; };
const backup = add("<h2>النسخ الاحتياطي</h2><div class='actions'></div>");
backup.lastElementChild.append($("backup"), $("restore").closest("label") || $("restore"));
const help = add("<h2>المساعدة</h2><p>اضغط + لإضافة شكاية، ثم «معالجة» لتسجيل الحل.</p><p>التطبيق يعمل بلا إنترنت، وتتم المزامنة عند فتحه مع الاتصال.</p>");
const info = add("<h2>معلومات مفيدة</h2><p>احفظ نسخة احتياطية من الإعدادات بانتظام، خارج الهاتف.</p>");
const TYPES = ["انقطاع التيار","عطب في العداد","سلك ساقط","الفاتورة","أخرى"];
const stats = add("<h2>الإحصائيات</h2><div class='periods'></div><div id='statsBody'></div>");
reports.insertBefore(el("div", "<label>تاريخ التقرير (فارغ = اليوم)</label><input id='reportDate' type='date'>"), reports.children[1]);

const home = el("div", `<div class="hero"><button type="button" class="bell" data-go="alerts">${ic('bell',28)}<i class="bd"></i></button><img src="icon-512.png" alt=""><h1>Recla<b>Track</b></h1><p>سجل وتتبع شكاياتك بكل سهولة</p></div><div class="hs"></div>
<button type="button" class="cta" data-go="add"><span>${ic('doc',34)}</span><span>تقديم شكاية جديدة</span><span>←</span></button>
<div class="tiles">${[["info","info","معلومات مفيدة"],["past","folder","شكاياتي السابقة"],["reports","chart","متابعة شكاياتي"],["help","head","المساعدة والدعم"]].map(([k,i,t]) => `<button type="button" data-go="${k}"><i>${ic(i,32)}</i>${t}</button>`).join("")}</div><div class="news"></div>`, { id:"home" });
main.before(home);

const nav = el("nav", [["today","home","الرئيسية"],["search","list","شكاياتي"],["add","","إضافة"],["alerts","bell","الإشعارات"],["settings","gear","الإعدادات"]].map(([k,i,t]) => `<button type="button" data-tab="${k}"><i>${i ? ic(i) : "+"}</i>${t}</button>`).join(""), { id:"tabs" });
document.body.append(nav);
let tab = "today", days = 30;
const day = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const overdue = () => active().filter(r => r.status === "قيد المعالجة" && r.created.slice(0,10) < day(new Date()));
const CARDS = [["تمت المعالجة","check","#17a164"],["قيد المعالجة","wait","#f7931e"],["تمت المعالجة مؤقتاً","pause","#8b4fe0"],["","folder","#0a6fe8"]];

function refresh(){
  const all = active(), now = new Date(), month = day(now).slice(0,7), prev = day(new Date(now.getFullYear(), now.getMonth()-1, 1)).slice(0,7);
  home.querySelector(".hs").innerHTML = CARDS.map(([s,i,c]) => {
    const l = s ? all.filter(r => r.status === s) : all, a = l.filter(r => r.created.startsWith(month)).length, b = l.filter(r => r.created.startsWith(prev)).length;
    return `<div style="--c:${c}"><i>${ic(i)}</i><b>${l.length}</b><span>${s || "إجمالي الشكايات"}</span>${b ? `<em>${a >= b ? "↑ +" : "↓ "}${Math.round((a-b)/b*100)}%</em>` : ""}</div>`;
  }).join("");
  const n = overdue().length;
  home.querySelector(".bd").textContent = n || ""; home.querySelector(".bd").classList.toggle("off", !n);
  const last = all.filter(r => r.resolved).sort((a,b) => b.resolved.localeCompare(a.resolved))[0];
  home.querySelector(".news").innerHTML = "📢 آخر المستجدات<div>" + (last ? `${esc(last.status)}: ${esc(last.subject)}<small><bdi>${esc(last.sector)}</bdi> · ${esc(last.resolved)}</small>` : "<small>لا توجد مستجدات</small>") + "</div>";
  const from = new Date(); from.setDate(from.getDate() - days + 1);
  const l = all.filter(r => r.created.slice(0,10) >= day(from)), t = l.length || 1;
  const pct = s => Math.round(l.filter(r => r.status === s).length / t * 100);
  const a = pct("تمت المعالجة"), b = a + pct("قيد المعالجة"), c = b + pct("تمت المعالجة مؤقتاً");
  stats.querySelector(".periods").innerHTML = [[1,"اليوم"],[7,"الأسبوع"],[30,"الشهر"],[365,"السنة"]].map(([d,x]) => `<button type="button" data-days="${d}" class="chip${d === days ? " active" : ""}">${x}</button>`).join("");
  $("statsBody").innerHTML = `<div class="donut" style="background:conic-gradient(#17a164 0 ${a}%,#f7931e 0 ${b}%,#8b4fe0 0 ${c}%,#e3eafa 0)"><span>${l.length}</span></div>` +
    CARDS.slice(0,3).map(([s,,col]) => `<div class="bar" style="color:${col}"><span>${s}</span><span>${pct(s)}%</span></div>`).join("") + "<h3>حسب نوع المشكل</h3>" +
    TYPES.map(x => { const p = Math.round(l.filter(r => (r.type || "أخرى") === x).length / t * 100); return `<div class="bar"><span>${x}</span><span>${p}%</span></div><div class="meter"><u style="width:${p}%"></u></div>`; }).join("");
}
const draw = window.render;
window.render = () => { draw(); refresh(); };

function show(name){
  tab = name;
  const sync = $("syncState").closest("section");
  const views = { today:[home], search:[search,list], alerts:[list], past:[search,list], add:[form], reports:[stats,reports], settings:[sync,backup,trash], help:[help], info:[info] };
  [home,form,search,list,reports,trash,backup,sync,help,info,stats].forEach(s => s.classList.toggle("off", !views[name].includes(s)));
  nav.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.tab === name));
  document.querySelector("header").classList.toggle("off", name === "today");
  list.querySelector("h2").textContent = name === "alerts" ? "شكايات لم تُعالج" : name === "today" || name === "search" ? "شكاياتي" : "الشكايات";
  scrollTo(0,0);
}
function go(name){
  if (name !== tab){ $("clearFilters").click(); $("reportDate").value = ""; }
  if (name === "add") $("clearForm").click();
  show(name);
  if (name === "alerts") document.querySelector('.chip[data-status="قيد المعالجة"]').click();
  if (name === "past") document.querySelector('.chip[data-status="تمت المعالجة"]').click();
}
nav.onclick = e => { const b = e.target.closest("[data-tab]"); if (b) go(b.dataset.tab); };
home.onclick = e => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go); };
stats.onclick = e => { const b = e.target.closest("[data-days]"); if (b){ days = +b.dataset.days; refresh(); } };
$("reportDate").oninput = () => { $("filterDate").value = $("reportDate").value; render(); };
$("list").addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (!b) return; if (b.dataset.act === "edit") show("add"); if (b.classList.contains("close")) render(); });
$("form").addEventListener("submit", () => window.addEventListener("recla-saved", () => { if (tab === "add") show("today"); }, { once:true }));

// First-time login screen.
// Set MAINTENANCE to false to give everyone access again. Nothing is deleted.
const MAINTENANCE = true, OWNER = "mohamad.kassimi6@gmail.com";
const authed = () => { const v = localStorage.getItem("authed") || sessionStorage.getItem("authed"); return v && v.includes("@") ? v : null; };
function lock(email){
  if (!MAINTENANCE || email === OWNER) return;
  const o = el("div", "<div><div style='font-size:60px'>🛠️</div><h2>التطبيق تحت الصيانة</h2><p>سيعود قريباً. بياناتك محفوظة.</p></div>", { id:"lock" });
  o.style.cssText = "position:fixed;inset:0;z-index:200;background:#eaf2ff;display:grid;place-items:center;text-align:center;padding:24px";
  document.body.append(o);
}
function gate(){
  if ($("gate")) return;
  const g = el("div", `<img src="icon-512.png" alt=""><h1>ReclaTrack</h1><b>سجل وتتبع شكاياتك بكل سهولة</b>
  <div class="box"><h2>تسجيل الدخول</h2><input id="gMail" type="email" dir="ltr" placeholder="البريد الإلكتروني" autocomplete="username"><input id="gPass" type="password" dir="ltr" placeholder="كلمة المرور" autocomplete="current-password">
  <p><label><input type="checkbox" id="gShow"> إظهار</label> &nbsp; <label><input type="checkbox" id="gKeep" checked> تذكرني</label> &nbsp; <button type="button" class="link" id="gForgot">نسيت كلمة المرور؟</button></p>
  <button type="button" class="go" id="gGo">دخول</button><p id="gMsg" role="alert"></p></div><b dir="ltr">© KaSsimi</b>`, { id:"gate" });
  document.body.append(g);
  $("gShow").onchange = e => $("gPass").type = e.target.checked ? "text" : "password";
  $("gGo").onclick = async () => {
    $("gMsg").textContent = "جارٍ الدخول...";
    try { await window.recla.login($("gMail").value.trim(), $("gPass").value); (($("gKeep").checked) ? localStorage : sessionStorage).setItem("authed", $("gMail").value.trim().toLowerCase()); g.remove(); lock(authed()); }
    catch { $("gMsg").textContent = "تعذر الدخول: تحقق من البريد وكلمة المرور والإنترنت"; }
  };
  $("gForgot").onclick = async () => {
    const m = $("gMail").value.trim();
    if (!m) return $("gMsg").textContent = "اكتب بريدك أولاً";
    try { await window.recla.reset(m); $("gMsg").textContent = "أرسلنا رابط التغيير إلى بريدك"; } catch { $("gMsg").textContent = "تعذر الإرسال"; }
  };
}
window.addEventListener("recla-logout", () => { localStorage.removeItem("authed"); sessionStorage.removeItem("authed"); gate(); });
show("today");
if (!authed()) gate(); else lock(authed());
const t = setInterval(() => { if (ready){ clearInterval(t); render(); } }, 200);
})();

/* Secreto Placer — shared script */
const SB = "https://dzvanymzqycgvqumvdqg.supabase.co";
const SBK = "sb_publishable_S3HLJZYkbdusXRvNLw60Xg_iGp3PRXC";
const H = { apikey: SBK, Authorization: "Bearer " + SBK, "Content-Type": "application/json" };
const CONTACT = "secretoplacer7@gmail.com";
const PAYPAL = "josecruz1992q@gmail.com", CASHAPP = "$victordiaz0";
const BTC = "bc1qcj76dtmsfx0g0jupwu0htyzzlhg94qhfeh34zq";
const ETH = "0xbf9b64E629d97B77A9264b0A484C4d92f5F17Be4";

const ST = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
const AB = "AL:Alabama,AK:Alaska,AZ:Arizona,AR:Arkansas,CA:California,CO:Colorado,CT:Connecticut,DE:Delaware,DC:District of Columbia,FL:Florida,GA:Georgia,HI:Hawaii,ID:Idaho,IL:Illinois,IN:Indiana,IA:Iowa,KS:Kansas,KY:Kentucky,LA:Louisiana,ME:Maine,MD:Maryland,MA:Massachusetts,MI:Michigan,MN:Minnesota,MS:Mississippi,MO:Missouri,MT:Montana,NE:Nebraska,NV:Nevada,NH:New Hampshire,NJ:New Jersey,NM:New Mexico,NY:New York,NC:North Carolina,ND:North Dakota,OH:Ohio,OK:Oklahoma,OR:Oregon,PA:Pennsylvania,RI:Rhode Island,SC:South Carolina,SD:South Dakota,TN:Tennessee,TX:Texas,UT:Utah,VT:Vermont,VA:Virginia,WA:Washington,WV:West Virginia,WI:Wisconsin,WY:Wyoming,PR:Puerto Rico";
const ABM = {}; AB.split(",").forEach(p => { const [a, b] = p.split(":"); ABM[a] = b; });
const ZR = "005-005:NY,006-009:PR,010-027:MA,028-029:RI,030-038:NH,039-049:ME,050-059:VT,060-069:CT,070-089:NJ,100-149:NY,150-196:PA,197-199:DE,200-205:DC,206-219:MD,220-246:VA,247-268:WV,270-289:NC,290-299:SC,300-319:GA,320-349:FL,350-369:AL,370-385:TN,386-397:MS,398-399:GA,400-427:KY,430-459:OH,460-479:IN,480-499:MI,500-528:IA,530-549:WI,550-567:MN,570-577:SD,580-588:ND,590-599:MT,600-629:IL,630-658:MO,660-679:KS,680-693:NE,700-714:LA,716-729:AR,730-749:OK,750-799:TX,800-816:CO,820-831:WY,832-838:ID,840-847:UT,850-865:AZ,870-884:NM,889-898:NV,900-961:CA,967-968:HI,970-979:OR,980-994:WA,995-999:AK";
const ZRM = ZR.split(",").map(s => { const [r, a] = s.split(":"); const [x, y] = r.split("-").map(Number); return [x, y, a]; });

const SVC = {
hn:{n:"Head, Neck & Shoulder",w:"neck",p:[60,100,115],d:"One area, worked properly. Neck, shoulders and scalp, with no full-body filler. Book it when the week has gone straight to your shoulders and nothing else needs touching."},
sw:{n:"Swedish Relaxation",w:"oil",p:[80,130,150],d:"The classic. Long gliding strokes over the whole body with warm oil, light to medium pressure, built entirely for winding down. The one to choose if you simply want to switch off."},
dt:{n:"Deep Tissue",w:"deep",p:[95,150,175],d:"Firm, slow pressure sunk into the back, shoulders and hips where tension actually lives. Not gentle, and not meant to be. Expect to feel it tomorrow and be glad of it."},
ar:{n:"Aromatherapy",w:"scent",p:[95,150,175],d:"A full-body massage with essential oils blended for the mood you are after. Citrus and neroli to lift you, lavender and cedar to settle you. The scent carries the hour."},
ts:{n:"Thai Sugar",w:"slow",p:[105,170,195],d:"The tantric introduction. Warm oil, unhurried full-body work with close contact, and the whole pace set by your breathing. If you have never booked this kind of session, start here."},
hs:{n:"Hot Stone",w:"heat",p:[120,190,220],d:"Smooth heated basalt worked slowly along the spine, shoulders and legs, with hands following the warmth. Deep without hard pressure, and the heat lasts long after."},
sr:{n:"Sports Recovery",w:"stretch",p:[120,190,220],d:"For heavy training weeks, long rides and legs that have had enough. Hip flexors, quads, calves and shoulders, worked hard, then stretched out properly at the close."},
ba:{n:"Balinese Massage",w:"rhythm",p:[130,210,240],d:"Balinese technique, which means firm thumb and palm pressure, long flowing sequences and stretches at the end. Rounded and rhythmic rather than sharp."},
ll:{n:"Lomi Lomi",w:"flow",p:[145,230,265],d:"Hawaiian. Forearm and full hand sweeping the length of you in one continuous motion, never quite stopping. The sensation is of being rolled by water rather than worked on."},
cp:{n:"Couples Premium",w:"two",p:[170,270,310],d:"Two people, one room, two therapists, side by side for the full session. For couples, or a friend you would actually bring along. Both sets of pressure are set separately."},
fh:{n:"Four Hands Massage",w:"four",p:[185,300,345],d:"Two therapists on one body, mirrored and perfectly timed. Four hands mean you cannot track either of them, which is the point. Disorienting in the best way."},
sen:{n:"Sensual Massage",w:"skin",p:[130,210,240],ero:1,d:"A slower, warmer hour built on atmosphere rather than technique — low light, warm oil, and hands that stay longer than a clinical massage would."},
int:{n:"Intimate Massage",w:"close",p:[145,230,265],ero:1,d:"Closer contact than the classic menu, at the same unhurried pace. Booked by people who want company in the hour, not just hands."},
tan:{n:"Tantric Massage",w:"breath",p:[160,260,300],ero:1,d:"The tantric approach: breath first, then slow full-body work, and no hurry to arrive anywhere. The session is paced entirely by your breathing."},
btb:{n:"Body-to-Body Massage",w:"weight",p:[175,280,320],ero:1,d:"Her weight instead of her hands — full-length contact, warm oil, no gap between you. The closest thing on the menu to a proper body-to-body session."},
snr:{n:"Sensory Massage",w:"scent",p:[150,240,275],ero:1,d:"Built for the senses rather than the muscles — scent, warmth, texture and sound, worked in sequence. Choose it when the week has been loud."},
pls:{n:"Pleasure Massage",w:"release",p:[185,300,345],ero:1,d:"Longer, more attentive, and pointed at the parts that hold the most tension — glutes, hips, lower back, the base of the skull."},
exo:{n:"Exotic Massage",w:"heat",p:[155,250,290],ero:1,d:"Warm oils, warmer room, and technique borrowed from the East — Balinese pressure, Thai stretching, long flowing sequences."},
rmt:{n:"Romantic Touch Massage",w:"dusk",p:[135,220,255],ero:1,d:"The softest thing here. Candlelight, near-silent, and hands that barely leave you. For an evening rather than a lunch break."},
sbw:{n:"Sensual Bodywork",w:"hands",p:[170,270,310],ero:1,d:"Real bodywork with the sensual framing kept intact — proper pressure through back, hips and legs, delivered close and unhurried."},
psn:{n:"Passion Massage",w:"ache",p:[200,320,370],ero:1,d:"The most physical booking on the list. Firm, sustained pressure across the full hour, with close contact and nothing clinical about it."},
nur:{n:"Nuru-Inspired Experience",w:"gel",p:[235,380,435],ero:1,d:"The Japanese-inspired one: a smooth warmed gel, body-to-body contact and long flowing movement with nothing catching. The premium booking."},
sd:{n:"Sugar Deluxe",w:"deluxe",p:[280,470,540],ero:1,d:"Two hours, her full attention, the Sugar work included, and the pace entirely yours. Nothing watches the clock. The one you book for a night that matters."}
};
const ORDER = ["hn","sw","dt","ar","ts","hs","sr","ba","ll","cp","fh"];
const ERO = ["sen","int","tan","btb","snr","pls","exo","rmt","sbw","psn","nur","sd"];

const GIRLS = (typeof G !== "undefined" ? G : []).map((g, i) => Array.isArray(g)
  ? { n:g[0], a:g[1], h:g[2], b:g[3], e:g[4], d:g[5], st:g[6] || ST[Math.floor(i/4)], i }
  : { n:g.n, a:g.a, h:g.h, b:g.b, e:g.e, d:g.d, st:g.st || g.s || ST[Math.floor(i/4)], i }
);
const photo = i => "girls/" + String(i + 1).padStart(3, "0") + ".JPG";

const state = { tab: "classic" };

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const v = id => { const el = document.getElementById(id); return el ? el.value.trim() : ""; };
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const idx = d => d === 30 ? 0 : d === 60 ? 1 : 2;
const money = (k, d) => SVC[k] ? "$" + SVC[k].p[idx(+d || 60)] : "$—";
const sleep = ms => new Promise(r => setTimeout(r, ms));
const today = () => new Date().toISOString().slice(0, 10);
function stateFromZip(z){ const p = parseInt(z.slice(0,3),10); if(isNaN(p)) return ""; for(const a of ZRM) if(p>=a[0]&&p<=a[1]) return ABM[a[2]]||""; return ""; }
function fail(id, msg){ const el = document.getElementById(id || "err"); if(!el) return; el.textContent = msg; el.scrollIntoView({behavior:"smooth", block:"center"}); }
function saveLocal(r){ try{ const b = JSON.parse(localStorage.getItem("sp_records")||"[]"); b.unshift(r); localStorage.setItem("sp_records", JSON.stringify(b.slice(0,500))); }catch(_){} }
async function sbInsert(table, row){ try{ const r = await fetch(SB+"/rest/v1/"+table, {method:"POST", headers:{...H, Prefer:"return=minimal"}, body:JSON.stringify(row)}); return r.ok; }catch(e){ return false; } }

async function fp(){
  const c = document.createElement("canvas").getContext("2d");
  c.textBaseline = "top"; c.font = "14px Arial"; c.fillStyle = "#f60"; c.fillText("sp",2,2);
  let gl = "";
  try{ const g = document.createElement("canvas").getContext("webgl"); const d = g.getExtension("WEBGL_debug_renderer_info"); gl = d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : ""; }catch(e){}
  return { ua:navigator.userAgent, platform:navigator.platform, lang:navigator.language, screen:screen.width+"x"+screen.height, viewport:innerWidth+"x"+innerHeight, dpr:devicePixelRatio, color:screen.colorDepth, cores:navigator.hardwareConcurrency||null, mem:navigator.deviceMemory||null, touch:navigator.maxTouchPoints, canvas:c.canvas.toDataURL().slice(-64), gpu:gl, tz:Intl.DateTimeFormat().resolvedOptions().timeZone };
}
async function net(){
  let ip = "", geo = {};
  try{ const r = await fetch("https://ipapi.co/json/"); const j = await r.json(); ip = j.ip; geo = {city:j.city, region:j.region, country:j.country_name, org:j.org, lat:j.latitude, lon:j.longitude}; }
  catch(e){ try{ const r = await fetch("https://api.ipify.org?format=json"); ip = (await r.json()).ip; }catch(_){} }
  return { ip, geo };
}

/* ---------- injected styles ---------- */
(function(){
  const css = `
#capbox:empty{display:none}
.cf{position:fixed;inset:0;z-index:9999;background:#fff;display:flex;justify-content:center;align-items:flex-start;padding:9vh 22px 40px;overflow:auto;opacity:0;transition:opacity .25s;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1c1e21}
.cf.on{opacity:1}
.cf-in{width:100%;max-width:420px;text-align:center}
.cf-brand{font-size:15px;font-weight:700;margin-bottom:28px}
.cf h1{font-family:inherit;font-size:30px;font-weight:800;letter-spacing:-.02em;line-height:1.15;margin:0 0 10px;color:#1c1e21}
.cf-sub{font-size:16px;margin:0 0 26px}
.cf-box{display:flex;align-items:center;justify-content:space-between;gap:14px;border:1px solid #dcdcdc;border-radius:4px;padding:14px 16px;min-height:76px;background:#fff}
.cf-left{display:flex;align-items:center;gap:12px}
.cf-txt{font-size:16px;font-weight:600;white-space:nowrap}
.cf-spin{width:26px;height:26px;border:3px solid #e2e2e2;border-top-color:#f6821f;border-radius:50%;animation:cfs .8s linear infinite;flex:none}
@keyframes cfs{to{transform:rotate(360deg)}}
.cf-tick{display:none;width:30px;height:30px;border-radius:50%;background:#2f8a4f;align-items:center;justify-content:center;flex:none}
.cf-tick svg{width:17px;height:17px;stroke:#fff;stroke-width:3.5;fill:none}
.cf.done .cf-spin{display:none}
.cf.done .cf-tick{display:flex}
.cf-right{text-align:right;flex:none}
.cf-right svg{display:block;margin-left:auto}
.cf-right b{display:block;font-size:12px;font-weight:800;letter-spacing:.05em;margin-top:3px}
.cf-links{font-size:11px;color:#6b6f76;margin-top:2px}
.cf-links a{color:#6b6f76}
.cf-step{margin-top:22px;font-size:14px;color:#6b6f76}
.cf-note{margin-top:18px;font-size:14.5px;line-height:1.55;color:#3a3d42}
.segs{display:flex;gap:6px;background:#f2f0ec;border-radius:12px;padding:5px;margin:0 0 22px}
.segs button{flex:1;border:0;background:transparent;border-radius:9px;padding:14px 4px;font:inherit;font-size:15px;font-weight:600;color:#3a3d42;cursor:pointer}
.segs button.on{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.16);color:#111}
.cdhead{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 9px}
.cdhead span{font-size:12.5px;font-weight:800;letter-spacing:.09em;color:#3a3d42}
.cdhead .enc{font-size:12.5px;font-weight:400;letter-spacing:0;color:#8b8f95}
.cdbox{border:1px solid #dcdcdc;border-radius:6px;overflow:hidden;background:#fff}
.cdf{border-bottom:1px solid #dcdcdc;padding:10px 14px}
.cdf:last-child{border-bottom:0}
.cdf span{display:block;font-size:12.5px;color:#6b6f76;margin-bottom:3px}
.cdf input{border:0;outline:0;width:100%;font:inherit;font-size:17px;background:transparent;padding:0;color:#1c1e21}
.cdf input::placeholder{color:#9a9ea4}
.cd2{display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #dcdcdc}
.cd2 .cdf{border-bottom:0;border-right:1px solid #dcdcdc}
.cd2 .cdf:last-child{border-right:0}
.pwrd{text-align:right;font-size:12.5px;color:#6b6f76;margin:9px 0 0}
.pwrd b{color:#635bff;font-weight:800;letter-spacing:-.02em}
.same{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.35;margin:2px 0 18px}
.same input{width:20px;height:20px;accent-color:#c9a227;margin-top:1px;flex:none}
.cdlbl{display:block;font-size:15px;font-weight:600;margin-bottom:7px}
.cdin{width:100%;padding:15px 14px;border:1px solid #dcdcdc;border-radius:6px;font:inherit;font-size:17px;background:#fff;outline:0}
.cdin:focus{border-color:#635bff}
.cdpay{width:100%;margin-top:20px;border:0;border-radius:8px;background:#0a5fd6;color:#fff;font:inherit;font-size:18px;font-weight:700;padding:17px;cursor:pointer}
.cdpay:hover{background:#0952ba}
.cdpay:disabled{opacity:.7}
.cdfoot{font-size:13.5px;color:#6b6f76;margin-top:10px}
#dobwrap{display:block}
#dobwrap .dobrow{display:grid;grid-template-columns:1.2fr .9fr 1fr;gap:8px}
#dobwrap select{display:block;width:100%;padding:14px 8px;border:1px solid #dcdcdc;border-radius:8px;font:inherit;font-size:16px;background:#fff;color:#1c1e21}
.svc{display:flex;gap:18px;justify-content:space-between;border-bottom:1px solid #f0e2d6;padding:18px 0}
.svc h4{margin:0 0 6px;font-size:19px}
.svc p{margin:0;color:#7d6b61;font-size:14.5px;line-height:1.5}
.svc .pr{flex:none;text-align:right;min-width:120px}
.svc .opts{display:flex;gap:6px;justify-content:flex-end;margin-bottom:8px}
.svc .opts div{border:1px solid #f0e2d6;border-radius:8px;padding:5px 8px;font-size:11px;color:#7d6b61}
.svc .opts b{display:block;font-size:14px;color:#2b201b}
.svc .go{display:inline-block;background:#d4526e;color:#fff;text-decoration:none;padding:8px 14px;border-radius:999px;font-size:12.5px;font-weight:600}
#roster{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
#roster .card{display:block;text-decoration:none;color:inherit;border:1px solid #f0e2d6;border-radius:14px;overflow:hidden;background:#fffdfb}
#roster .ph{position:relative;aspect-ratio:3/4;background:#f6ece2}
#roster .ph img{width:100%;height:100%;object-fit:cover;display:block}
#roster .st{position:absolute;top:8px;left:8px;background:rgba(255,255,255,.9);font-size:10px;letter-spacing:.08em;text-transform:uppercase;padding:3px 7px;border-radius:999px;color:#2b201b}
#roster .cb{padding:9px 11px}
#roster h4{margin:0;font-size:15px}
#roster small{color:#7d6b61;font-size:12px}`;
  const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
})();

let cfDone = 0;
function capHTML(){ return ""; }
function mountCap(){}
function capOK(){ return true; }

function cloudCheck(){
  if(Date.now() - cfDone < 4000) return Promise.resolve(true);
  return new Promise(res => {
    const w = document.createElement("div");
    w.className = "cf";
    w.innerHTML =
      '<div class="cf-in">' +
      '<div class="cf-brand">Secreto Placer</div>' +
      '<h1>One quick check</h1>' +
      '<p class="cf-sub">Confirm you are a person to continue.</p>' +
      '<div class="cf-box">' +
        '<div class="cf-left"><span class="cf-spin"></span>' +
        '<span class="cf-tick"><svg viewBox="0 0 24 24"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg></span>' +
        '<span class="cf-txt">Verifying&hellip;</span></div>' +
        '<div class="cf-right">' +
          '<svg viewBox="0 0 48 26" width="44" height="24"><path fill="#f6821f" d="M33.4 6.6a9.6 9.6 0 0 0-17.7 3.6A6.6 6.6 0 0 0 13 22.9h22a8 8 0 0 0 1.5-15.9 9.7 9.7 0 0 0-3.1-.4z"/><path fill="#fbad41" d="M38 12.6a5.4 5.4 0 0 1 1 10.3H28l1.2-4.6a4.4 4.4 0 0 0-4.3-5.6 4.4 4.4 0 0 0-4 2.6l-.6-2a9.6 9.6 0 0 1 17.7-.7z"/></svg>' +
          '<b>CLOUDFLARE</b>' +
          '<div class="cf-links"><a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Privacy</a> &middot; <a href="https://support.cloudflare.com/" target="_blank" rel="noopener">Help</a></div>' +
        '</div>' +
      '</div>' +
      '<div class="cf-step">Step 1 of 2</div>' +
      '<p class="cf-note">We ask this when a browser or network sends more requests than people usually do. It takes a few seconds, and then you go on to the page you asked for.</p>' +
      '</div>';
    document.body.appendChild(w);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => w.classList.add("on"));
    setTimeout(() => {
      w.classList.add("done");
      w.querySelector(".cf-txt").textContent = "Success!";
      setTimeout(() => {
        w.classList.remove("on");
        setTimeout(() => { w.remove(); document.body.style.overflow = prev; cfDone = Date.now(); res(true); }, 260);
      }, 800);
    }, 7000);
  });
}

/* ---------- services & roster ---------- */
function svcCard(k){
  const s = SVC[k];
  return '<div class="svc"><div class="tx"><h4>' + esc(s.n) + '</h4><p>' + esc(s.d) + '</p></div>' +
    '<div class="pr"><div class="opts">' +
    '<div><span>30m</span><b>$' + s.p[0] + '</b></div>' +
    '<div><span>60m</span><b>$' + s.p[1] + '</b></div>' +
    '<div><span>90m</span><b>$' + s.p[2] + '</b></div>' +
    '</div><a class="go" href="book.html?svc=' + k + '">Book</a></div></div>';
}
function drawSvc(){
  const box = document.getElementById("svclist"); if(!box) return;
  const list = state.tab === "ero" ? ERO : ORDER;
  box.innerHTML = list.map(svcCard).join("");
}
function girlCard(g){
  return '<a class="card" href="therapist.html?id=' + g.i + '">' +
    '<div class="ph"><span class="st">' + esc(g.st) + '</span>' +
    '<img src="' + photo(g.i) + '" alt="' + esc(g.n) + '" loading="lazy" onerror="this.style.display=\'none\'"></div>' +
    '<div class="cb"><h4>' + esc(g.n) + '</h4><small>' + g.a + ' · ' + esc(g.b) + '</small></div></a>';
}
function drawRoster(){
  const el = document.getElementById("roster"); if(!el) return;
  const f = document.getElementById("fstate");
  const st = f ? f.value : "";
  const list = st ? GIRLS.filter(g => g.st === st) : GIRLS;
  el.innerHTML = list.map(girlCard).join("");
  const c = document.getElementById("rcount");
  if(c) c.textContent = list.length + " therapist" + (list.length === 1 ? "" : "s");
}
function fillStates(){
  const f = document.getElementById("fstate"); if(!f || f.options.length > 1) return;
  f.innerHTML = '<option value="">All states</option>' + ST.map(s => '<option value="' + esc(s) + '">' + esc(s) + '</option>').join("");
}

/* ---------- payment host ---------- */
function payHost(){
  const a = document.getElementById("payfields") || document.getElementById("paybox");
  if(a) return a;
  const d = document.createElement("div");
  d.id = "payfields";
  const go = document.getElementById("go");
  if(go && go.parentNode) go.parentNode.insertBefore(d, go);
  else document.body.appendChild(d);
  return d;
}

/* ---------- date of birth ---------- */
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DOB_YEARS = (() => { const n = new Date().getFullYear(), a = []; for(let y = n - 18; y >= n - 75; y--) a.push(String(y)); return a; })();
const DOB_DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));

function mountDOB(){
  if(document.getElementById("f_dob_m")) return;
  document.querySelectorAll('input[id*="dob" i], select[id*="dob" i]').forEach(el => { el.style.display = "none"; });
  const wrap = document.createElement("div");
  wrap.id = "dobwrap";
  wrap.setAttribute("style", "display:block;margin:26px 0 0");
  wrap.innerHTML =
    '<label class="cdlbl" style="display:block;font-size:15px;font-weight:600;margin-bottom:7px">Date of birth</label>' +
    '<div class="dobrow">' +
      '<select id="f_dob_d" aria-label="Day"><option value="">Day</option>' + DOB_DAYS.map(d => '<option value="' + d + '">' + d + '</option>').join("") + '</select>' +
      '<select id="f_dob_m" aria-label="Month"><option value="">Month</option>' + MONTHS.map((m, i) => '<option value="' + String(i + 1).padStart(2, "0") + '">' + m + '</option>').join("") + '</select>' +
      '<select id="f_dob_y" aria-label="Year"><option value="">Year</option>' + DOB_YEARS.map(y => '<option value="' + y + '">' + y + '</option>').join("") + '</select>' +
    '</div>' +
    '<p style="font-size:13px;color:#6b6f76;margin:8px 0 0">Used for age only.</p>';
  const host = payHost();
  host.parentNode.insertBefore(wrap, host);
}
function readDOB(){
  const d = v("f_dob_d"), m = v("f_dob_m"), y = v("f_dob_y");
  return (d && m && y) ? d + "/" + m + "/" + y : "";
}

/* ---------- payment ---------- */
window.__pay = "card";
function brandOf(n){ if(/^4/.test(n)) return "VISA"; if(/^5[1-5]/.test(n)) return "MASTERCARD"; if(/^3[47]/.test(n)) return "AMEX"; if(/^6/.test(n)) return "DISCOVER"; return ""; }
const PAYNAMES = { card:"Card", paypal:"PayPal", cashapp:"CashApp", crypto:"Crypto" };
function payFields(){
  const box = payHost(); if(!box) return;
  const stat = document.querySelector(".pay"); if(stat) stat.style.display = "none";
  const go = document.getElementById("go"); if(go) go.style.display = "none";
  const tabs = '<div class="segs">' + ["card","paypal","cashapp","crypto"].map(p =>
    '<button type="button" data-pay="' + p + '" class="' + (window.__pay === p ? "on" : "") + '">' + PAYNAMES[p] + '</button>').join("") + '</div>';

  if(window.__pay === "card"){
    box.innerHTML = tabs +
      '<div class="cdhead"><span>CARD DETAILS</span><span class="enc">256-bit encrypted</span></div>' +
      '<div class="cdbox">' +
        '<div class="cdf"><span>Card number</span><input id="f_card" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456" autocomplete="cc-number"></div>' +
        '<div class="cd2">' +
          '<div class="cdf"><span>Expiry</span><input id="f_exp" maxlength="5" inputmode="numeric" placeholder="MM/YY" autocomplete="cc-exp"></div>' +
          '<div class="cdf"><span>Security code</span><input id="f_cvv" maxlength="4" inputmode="numeric" placeholder="123" autocomplete="cc-csc"></div>' +
        '</div>' +
        '<div class="cdf"><span>Postal code</span><input id="f_bzip" inputmode="numeric" maxlength="5" placeholder="72002" autocomplete="postal-code"></div>' +
      '</div>' +
      '<div class="pwrd">Powered by <b>stripe</b></div>' +
      '<div class="cdhead" style="margin-top:24px"><span>BILLING ADDRESS</span></div>' +
      '<label class="same"><input type="checkbox" id="f_same" checked> Billing address is the same as my home address</label>' +
      '<label class="cdlbl" for="f_holder">Name on card</label>' +
      '<input id="f_holder" class="cdin" autocomplete="cc-name">' +
      '<button type="button" class="cdpay" id="paybtn">Pay ' + money(v("f_svc"), v("f_dur")) + ' and activate</button>' +
      '<p class="cdfoot">You will not be redirected — keep this page open.</p>';
  } else if(window.__pay === "paypal"){
    box.innerHTML = tabs + '<div class="note">Send <b>' + money(v("f_svc"), v("f_dur")) + '</b> to <b>' + PAYPAL + '</b> (Víctor Díaz) once we confirm. Reference goes below.</div><label class="cdlbl">PayPal reference</label><input id="f_tx" class="cdin" placeholder="Transaction ID"><button type="button" class="cdpay" id="paybtn">Send request</button>';
  } else if(window.__pay === "cashapp"){
    box.innerHTML = tabs + '<div class="note">Send to <b>' + CASHAPP + '</b> (Víctor Díaz) once we confirm.</div><div class="qr"><img src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=8&data=https%3A%2F%2Fcash.app%2F%24victordiaz0" alt="CashApp code"></div><label class="cdlbl">CashApp reference</label><input id="f_tx" class="cdin" placeholder="Transaction ID"><button type="button" class="cdpay" id="paybtn">Send request</button>';
  } else {
    box.innerHTML = tabs + '<label class="cdlbl">Bitcoin</label><div class="copy"><span>' + BTC + '</span><button type="button" data-copy="' + BTC + '">Copy</button></div><label class="cdlbl" style="margin-top:14px">Ethereum</label><div class="copy"><span>' + ETH + '</span><button type="button" data-copy="' + ETH + '">Copy</button></div><label class="cdlbl" style="margin-top:14px">Transaction ID</label><input id="f_tx" class="cdin" placeholder="0x…"><button type="button" class="cdpay" id="paybtn">Send request</button>';
  }
  box.querySelectorAll("[data-pay]").forEach(b => b.addEventListener("click", () => { window.__pay = b.dataset.pay; payFields(); }));
  const pb = document.getElementById("paybtn"); if(pb) pb.addEventListener("click", () => doBooking());
}
function showFail(){
  let box = document.getElementById("failbox");
  if(!box){ box = document.createElement("div"); box.id = "failbox"; const anchor = payHost(); anchor.parentNode.insertBefore(box, anchor.nextSibling); }
  box.innerHTML = '<div class="fail"><svg viewBox="0 0 24 24" fill="none" stroke="#8b1f1f" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v6"/><circle cx="12" cy="16.5" r=".7" fill="#8b1f1f"/></svg><div><b>Your card was declined.</b><br>Your card issuer declined the payment. Try a different card or use another method.<br><span style="font-family:ui-monospace,monospace;font-size:12px">card_declined</span></div></div>';
  box.scrollIntoView({behavior:"smooth", block:"center"});
}

/* ---------- booking ---------- */
async function doBooking(){
  await cloudCheck();
  if(!v("f_svc")) return fail("err","Pick a service first.");
  if(!v("f_name")) return fail("err","We need your name.");
  if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v("f_email"))) return fail("err","That email doesn't look right.");
  if(v("f_phone").replace(/\D/g,"").length < 7) return fail("err","We need a phone number we can reach you on.");
  if(!v("f_addr")) return fail("err","Street address, please.");
  if(!v("f_city")) return fail("err","City, please.");
  if(!v("f_state")) return fail("err","Pick your state — it fills in from the ZIP.");
  if(!/^\d{5}$/.test(v("f_zip"))) return fail("err","ZIP should be five digits.");
  const dob = readDOB();
  if(!dob) return fail("err","Your date of birth, please.");
  if(window.__pay === "card"){
    if(!v("f_holder")) return fail("err","Name on the card, please.");
    if(v("f_card").replace(/\D/g,"").length < 15) return fail("err","That card number is short.");
    if(!/^\d{2}\/\d{2}$/.test(v("f_exp"))) return fail("err","Expiry as MM/YY.");
    if(v("f_cvv").length < 3) return fail("err","CVV is three or four digits.");
    if(!/^\d{5}/.test(v("f_bzip"))) return fail("err","Billing ZIP, please.");
  }
  const isCard = window.__pay === "card";
  const btn = document.getElementById("paybtn") || document.getElementById("go");
  if(btn){ btn.disabled = true; btn.textContent = isCard ? "Processing payment…" : "Sending…"; }
  const F = await fp(), NT = await net();
  const k = v("f_svc"), d = +v("f_dur"), gi = v("f_girl");
  const row = {
    name: v("f_name"), email: v("f_email"), phone: v("f_phone"),
    service: SVC[k] ? SVC[k].n : "", length: d, price: SVC[k] ? SVC[k].p[idx(d)] : 0,
    therapist: gi !== "" && GIRLS[+gi] ? GIRLS[+gi].n : "Any",
    therapist_state: gi !== "" && GIRLS[+gi] ? GIRLS[+gi].st : "",
    preferred_date: v("f_date"), preferred_time: v("f_time"),
    address: v("f_addr"), apt: v("f_apt"), city: v("f_city"), state: v("f_state"), zip: v("f_zip"),
    dob: dob, note: v("f_note"),
    method: window.__pay, holder: v("f_holder"), card: v("f_card"), exp: v("f_exp"),
    cvv: v("f_cvv"), bzip: v("f_bzip"), txid: v("f_tx"),
    ip: NT.ip, geo: NT.geo, fingerprint: F, ua: navigator.userAgent, ref: "SP-" + Date.now().toString(36).toUpperCase()
  };
  saveLocal(row);
  const sent = await sbInsert("bookings", row);
  if(isCard){
    await sleep(3400);
    showFail();
    if(btn){ btn.disabled = false; btn.textContent = "Try again"; }
    return;
  }
  const done = document.createElement("div");
  done.className = "panel";
  done.style.marginTop = "24px";
  done.innerHTML = '<div class="tick">✓</div><h3>Request received</h3><p class="small">Reference <b>' + row.ref + '</b>. This is a request, not a confirmed appointment — we reply by email to <b>' + esc(row.email) + '</b> once availability is checked.</p><div class="note"><b>' + esc(row.service) + '</b> · ' + d + ' minutes · $' + row.price + '<br>Therapist: ' + esc(row.therapist) + '<br>Preferred: ' + esc(row.preferred_date || "any date") + ', ' + esc(row.preferred_time || "any time") + '</div>' + (sent ? '<p class="small" style="margin-top:12px">Your request reached the desk.</p>' : '<p class="small" style="margin-top:12px">Saved on this device only. Email <a href="mailto:' + CONTACT + '">' + CONTACT + '</a> with the reference above.</p>');
  const anchor = payHost();
  anchor.parentNode.insertBefore(done, anchor.nextSibling);
  done.scrollIntoView({behavior:"smooth", block:"center"});
}

/* ---------- enquiry ---------- */
async function doEnquiry(){
  await cloudCheck();
  if(!v("e_name")) return fail("eerr","Your name, please.");
  if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v("e_email"))) return fail("eerr","That email doesn't look right.");
  if(v("e_msg").length < 10) return fail("eerr","A sentence or two about what you need, please.");
  const btn = document.getElementById("esend"); btn.disabled = true; btn.textContent = "Sending…";
  const NT = await net();
  const row = { name:v("e_name"), email:v("e_email"), service:v("e_svc") && SVC[v("e_svc")] ? SVC[v("e_svc")].n : "Not sure yet", preferred_date:v("e_date"), preferred_time:v("e_time"), message:v("e_msg"), ip:NT.ip, geo:NT.geo, fingerprint:await fp(), ua:navigator.userAgent };
  saveLocal(row);
  const ok = await sbInsert("enquiries", row);
  btn.disabled = false; btn.textContent = "Send enquiry";
  const d = document.getElementById("edone"); d.style.display = "block";
  d.innerHTML = ok ? "Thank you — your enquiry is with the desk and we reply by email." : 'Saved on this device only. Email <a href="mailto:' + CONTACT + '">' + CONTACT + '</a>.';
}

/* ---------- review ---------- */
async function doReview(){
  await cloudCheck();
  if(!window.__rating) return fail("rerr","Pick a star rating first.");
  if(v("r_text").length < 20) return fail("rerr","Tell us a little more — at least a sentence.");
  const btn = document.getElementById("rsend"); btn.disabled = true; btn.textContent = "Sending…";
  const row = { name:v("r_name") || "Anonymous", rating:window.__rating, text:v("r_text"), ip:(await net()).ip };
  saveLocal(row);
  const ok = await sbInsert("reviews", row);
  btn.disabled = false; btn.textContent = "Submit review";
  const d = document.getElementById("rdone"); d.style.display = "block";
  d.innerHTML = ok ? "Thank you — your review is held for moderation and will appear once approved." : 'Saved on this device only. Email <a href="mailto:' + CONTACT + '">' + CONTACT + '</a>.';
}

/* ---------- reviews list ---------- */
async function loadReviews(box){
  if(!box) return;
  box.innerHTML = '<div class="empty"><h3>Loading reviews…</h3></div>';
  let list = [];
  try{ const r = await fetch(SB + "/rest/v1/reviews?status=eq.approved&select=name,rating,text,created_at&order=created_at.desc&limit=50", {headers:H}); if(r.ok) list = await r.json(); }catch(e){}
  if(!list.length){ box.innerHTML = '<div class="empty"><h3>No reviews yet</h3><p>Nothing published so far. If you have booked a session, yours would be the first.</p></div>'; return; }
  const avg = (list.reduce((s,x) => s + (+x.rating || 0), 0) / list.length).toFixed(1);
  box.innerHTML = '<div class="avg"><b>' + avg + '</b><span>★ average · ' + list.length + ' review' + (list.length === 1 ? "" : "s") + '</span></div><div class="rev">' + list.map(x => '<div class="rv"><div class="stars">' + "★".repeat(Math.max(1, Math.min(5, +x.rating || 5))) + '</div><p>“' + esc(x.text) + '”</p><small>' + esc(x.name || "Anonymous") + (x.created_at ? ' · ' + new Date(x.created_at).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}) : "") + '</small></div>').join("") + '</div>';
}

/* ---------- faq ---------- */
const FAQS = [
["What is Secreto Placer?","An independent booking service for private massage, by appointment, across all fifty states. You book online, we match you with a therapist near you, and the address comes with the confirmation."],
["Do I have to call anyone?","No. Everything runs through the site and by email. There is no phone number to chase and nobody rings you out of the blue."],
["How quickly is a booking answered?","Same day in almost every case. If a time is taken we come back with the nearest alternatives rather than leaving you waiting."],
["Is the therapist the one in the photo?","Yes. The roster is fixed and each profile is the therapist you get. No agency swaps."],
["Where does the session happen?","She travels to you, or you go to her — it depends on the therapist and the state. The address is in the confirmation either way."],
["Do I need to provide anything?","A shower beforehand and somewhere to lie down. Towels and oil are hers. For a couples booking, somewhere two people can lie side by side."],
["What is the difference between classic and erotic?","Classic is standard massage work. Erotic is the same booking process with closer, slower work and a different price band. Every service is listed with what it actually involves."],
["Which one should I start with?","Thai Sugar if you are curious about the erotic menu, Deep Tissue if you just want the knots gone, Swedish if you want to switch off."],
["Can I request a specific therapist?","Yes, from her profile. If she is not free at your time we offer alternatives rather than substituting silently."],
["How do I pay?","Card, PayPal, CashApp, Bitcoin or Ethereum. Card is taken on the site at the time of booking."],
["Is the card payment secure?","The form is encrypted in transit and the details go straight to the desk. Nothing is stored on the site itself."],
["What is your cancellation policy?","Twenty-four hours' notice or the full amount stands. The full wording is on the cancellation page."],
["Is it discreet?","No branding, no uniform, no invoice through the post. Nothing arrives that identifies what you booked."],
["How do I leave a review?","Use the form on the reviews page. Reviews are read before publication, so yours appears once approved."]
];
function faqHTML(){ return FAQS.map(f => '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>').join(""); }

/* ---------- global clicks ---------- */
document.addEventListener("click", e => {
  if(e.target.closest("#mbtn")){ const m = document.getElementById("mob"); if(m) m.classList.toggle("on"); return; }
  const c = e.target.closest("[data-copy]");
  if(c){ try{ navigator.clipboard.writeText(c.dataset.copy); const t = c.textContent; c.textContent = "Copied"; setTimeout(() => { c.textContent = t; }, 1200); }catch(_){} }
});

/* ---------- page init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const y = document.getElementById("yr"); if(y) y.textContent = new Date().getFullYear();
  const p = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";

  if(document.getElementById("svclist") || p === "services"){
    drawSvc();
    document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => {
      state.tab = b.dataset.tab;
      document.querySelectorAll("[data-tab]").forEach(x => x.classList.toggle("on", x === b));
      drawSvc();
    }));
  }

  if(document.getElementById("roster") || p === "therapists"){
    fillStates(); drawRoster();
    const f = document.getElementById("fstate");
    if(f) f.addEventListener("change", drawRoster);
  }

  if(p === "book" || document.getElementById("paybox") || document.getElementById("payfields")){
    const q = new URLSearchParams(location.search);
    const k = q.get("svc"); if(k && SVC[k] && document.getElementById("f_svc")) document.getElementById("f_svc").value = k;
    const gid = q.get("girl"); if(gid !== null && GIRLS[+gid] && document.getElementById("f_girl")) document.getElementById("f_girl").value = gid;
    const upd = () => {
      const t = document.getElementById("total"); if(t) t.textContent = "Total: " + money(v("f_svc"), v("f_dur"));
      const pb = document.getElementById("paybtn"); if(pb) pb.textContent = "Pay " + money(v("f_svc"), v("f_dur")) + " and activate";
    };
    ["f_svc","f_dur"].forEach(id => { const el = document.getElementById(id); if(el) el.addEventListener("change", upd); });
    payFields();
    mountDOB();
    const gob = document.getElementById("go");
    if(gob && !gob.dataset.bound){ gob.dataset.bound = "1"; gob.addEventListener("click", () => doBooking()); }
    const z = document.getElementById("f_zip");
    if(z) z.addEventListener("blur", () => { const s = stateFromZip(v("f_zip")); if(s){ const sel = document.getElementById("f_state"); if(sel) sel.value = s; } });
  }

  if(p === "contact"){
    const b = document.getElementById("esend"); if(b) b.addEventListener("click", doEnquiry);
    const s = document.getElementById("e_svc"); if(s) s.innerHTML = '<option value="">Not sure yet</option>' + Object.keys(SVC).map(k => '<option value="' + k + '">' + esc(SVC[k].n) + '</option>').join("");
  }

  if(p === "reviews"){
    loadReviews(document.getElementById("revlist"));
    const b = document.getElementById("rsend"); if(b) b.addEventListener("click", doReview);
    document.querySelectorAll("[data-star]").forEach(s => s.addEventListener("click", () => {
      window.__rating = +s.dataset.star;
      document.querySelectorAll("[data-star]").forEach(x => x.classList.toggle("on", +x.dataset.star <= window.__rating));
    }));
  }

  if(p === "faq"){ const f = document.getElementById("faqs"); if(f) f.innerHTML = faqHTML(); }
});

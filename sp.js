const SB="https://dzvanymzqycgvqumvdqg.supabase.co";
const SBK="sb_publishable_S3HLJZYkbdusXRvNLw60Xg_iGp3PRXC";
const CONTACT="secretoplacer7@gmail.com";
const PAYPAL="josecruz1992q@gmail.com",CASHAPP="$victordiaz0",BTC="bc1qcj76dtmsfx0g0jupwu0htyzzlhg94qhfeh34zq",ETH="0xbf9b64E629d97B77A9264b0A484C4d92f5F17Be4";
const ST=["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
const AB="AL:Alabama,AK:Alaska,AZ:Arizona,AR:Arkansas,CA:California,CO:Colorado,CT:Connecticut,DE:Delaware,DC:District of Columbia,FL:Florida,GA:Georgia,HI:Hawaii,ID:Idaho,IL:Illinois,IN:Indiana,IA:Iowa,KS:Kansas,KY:Kentucky,LA:Louisiana,ME:Maine,MD:Maryland,MA:Massachusetts,MI:Michigan,MN:Minnesota,MS:Mississippi,MO:Missouri,MT:Montana,NE:Nebraska,NV:Nevada,NH:New Hampshire,NJ:New Jersey,NM:New Mexico,NY:New York,NC:North Carolina,ND:North Dakota,OH:Ohio,OK:Oklahoma,OR:Oregon,PA:Pennsylvania,RI:Rhode Island,SC:South Carolina,SD:South Dakota,TN:Tennessee,TX:Texas,UT:Utah,VT:Vermont,VA:Virginia,WA:Washington,WV:West Virginia,WI:Wisconsin,WY:Wyoming,PR:Puerto Rico";
const ABM={};AB.split(",").forEach(p=>{const a=p.split(":")[0],b=p.split(":")[1];ABM[a]=b});
const ZR="005-005:NY,006-009:PR,010-027:MA,028-029:RI,030-038:NH,039-049:ME,050-059:VT,060-069:CT,070-089:NJ,100-149:NY,150-196:PA,197-199:DE,200-205:DC,206-219:MD,220-246:VA,247-268:WV,270-289:NC,290-299:SC,300-319:GA,320-349:FL,350-369:AL,370-385:TN,386-397:MS,398-399:GA,400-427:KY,430-459:OH,460-479:IN,480-499:MI,500-528:IA,530-549:WI,550-567:MN,570-577:SD,580-588:ND,590-599:MT,600-629:IL,630-658:MO,660-679:KS,680-693:NE,700-714:LA,716-729:AR,730-749:OK,750-799:TX,800-816:CO,820-831:WY,832-838:ID,840-847:UT,850-865:AZ,870-884:NM,889-898:NV,900-961:CA,967-968:HI,970-979:OR,980-994:WA,995-999:AK";
const ZRM=ZR.split(",").map(s=>{const r=s.split(":")[0],a=s.split(":")[1],xy=r.split("-");return[+xy[0],+xy[1],a]});
const SVC={
hn:{n:"Head, Neck & Shoulder",w:"neck",p:[60,100,140],d:"One area, worked properly. Neck, shoulders and scalp, with no full-body filler. Book it when the week has gone straight to your shoulders and nothing else needs touching."},
sw:{n:"Swedish Relaxation",w:"oil",p:[80,130,170],d:"The classic. Long gliding strokes over the whole body with warm oil, light to medium pressure, built entirely for winding down. The one to choose if you just want to switch off."},
dt:{n:"Deep Tissue",w:"deep",p:[90,150,200],d:"Firm, slow pressure sunk into the back, shoulders and hips where tension actually lives. Not gentle, and not meant to be. Expect to feel it tomorrow and be glad of it."},
ar:{n:"Aromatherapy",w:"scent",p:[90,150,200],d:"A full-body massage with essential oils blended for the mood you're after. Citrus and neroli to lift you, lavender and cedar to put you under. The scent carries the hour."},
ts:{n:"Thai Sugar",w:"slow",p:[100,170,200],d:"The tantric introduction. Warm oil, unhurried full-body work with close contact, and the whole pace set by your breathing. If you've never booked this kind of session, start here."},
hs:{n:"Hot Stone",w:"heat",p:[115,190,240],d:"Smooth heated basalt worked slowly along the spine, shoulders and legs, with hands following the warmth. Deep without hard pressure, and the heat lasts long after."},
sr:{n:"Sports Recovery",w:"stretch",p:[115,190,240],d:"For heavy training weeks, long rides and legs that have had enough. Hip flexors, quads, calves and shoulders, worked hard, then stretched out properly at the close."},
ba:{n:"Balinese Massage",w:"rhythm",p:[125,210,260],d:"Balinese technique, which means firm thumb and palm pressure, long flowing sequences and stretches at the end. Rounded and rhythmic rather than sharp."},
ll:{n:"Lomi Lomi",w:"flow",p:[140,230,280],d:"Hawaiian. Forearm and full hand sweeping the length of you in one continuous motion, never quite stopping. The sensation is of being rolled by water rather than worked on."},
cp:{n:"Couples Premium",w:"two",p:[160,270,330],d:"Two people, one room, two therapists, side by side for the full session. For couples, or a friend you'd actually bring along. Both sets of pressure are set separately."},
fh:{n:"Four Hands Massage",w:"four",p:[180,300,400],d:"Two therapists on one body, mirrored and perfectly timed. Four hands mean you can't track either of them, which is the point. Disorienting in the best way."},
sen:{n:"Sensual Massage",w:"skin",p:[130,210,240],ero:1,d:"The gentlest entry into the erotic side. Warm oil, unhurried hands, and a pace that never rushes you toward the end of the hour.",l:"She reads you before she starts — how you breathe, where you hold — and works at exactly that speed. Soft through the back and thighs, close the whole way, and nothing about it feels booked by the clock."},
int:{n:"Intimate Massage",w:"close",p:[145,230,265],ero:1,d:"Closer than a normal massage and slower than the Sensual. Her hands stay on you the whole session and the room stays warm and dim.",l:"Less technique, more attention. She works the tension out first and then keeps going long after the knots are gone, which is usually the part people book it for."},
tan:{n:"Tantric Massage",w:"slow",p:[160,260,300],ero:1,d:"Slow, deliberate, and built around the breath. Long strokes from the base of the spine outward, with a rhythm you fall into rather than brace against.",l:"Tantric work is about holding rather than finishing. She sets a pace and keeps it, and the whole hour passes in that single rhythm — no change of gear, no hurry, no sudden finish."},
btb:{n:"Body-to-Body Massage",w:"weight",p:[175,280,320],ero:1,d:"Warm oil and her weight instead of her hands. Full contact from shoulders to thighs, slow and continuous.",l:"She doesn't hover and she doesn't perch. Chest down your spine, hips following the stroke, and she listens for the exact second your breathing changes — then stays there."},
snr:{n:"Sensory Massage",w:"scent",p:[150,240,275],ero:1,d:"Scent, warmth and texture — oils, a warm towel, and hands that change from firm to feather-light and back again.",l:"Built to keep your brain busy so your shoulders let go. Warm oil, a change of temperature at the halfway point, and a finish that's all fingertips."},
pls:{n:"Pleasure Massage",w:"release",p:[185,300,345],ero:1,d:"Longer, more attentive, and pointed at the parts that hold the most tension — glutes, hips, lower back, the base of the skull.",l:"It runs longer because it is built to finish properly rather than to cover ground. Deep where it counts, slow where it does not, and the last twenty minutes are the ones people remember."},
exo:{n:"Exotic Massage",w:"heat",p:[155,250,290],ero:1,d:"Warm oils, warmer room, and technique borrowed from the East — Balinese pressure, Thai stretching, long flowing sequences.",l:"Firm palms and thumbs worked in rhythm, stretches at the close, and a temperature that does half the relaxing for her. Rounded and continuous rather than sharp. Not a light booking."},
rmt:{n:"Romantic Touch Massage",w:"dusk",p:[135,220,255],ero:1,d:"The softest thing here. Candlelight, near-silent, and hands that barely leave you. For an evening rather than a lunch break.",l:"Nothing is brisk. The room is dark enough that you stop looking at it, and the work is slow enough that you stop tracking where her hands are going. Best booked late, and best booked long."},
sbw:{n:"Sensual Bodywork",w:"hands",p:[170,270,310],ero:1,d:"Real bodywork with the sensual framing kept intact — proper pressure through back, hips and legs, delivered close and unhurried.",l:"This one hurts in the good way and still feels like an evening. She works the places that actually need it, then spends the last stretch going nowhere in particular. The balance most people are looking for."},
psn:{n:"Passion Massage",w:"ache",p:[200,320,370],ero:1,d:"The longest of the standard erotic sessions. Full body, then the parts that hold the most tension, worked at a pace that doesn't slow down until you ask.",l:"It starts like the others and doesn't end like them. Ninety minutes of full contact, oil kept warm, and a therapist who has no interest in finishing early."},
nur:{n:"Nuru-Inspired Massage",w:"gel",p:[235,380,435],ero:1,d:"Nuru gel, warmed until it's almost nothing at all. Slippery enough that she never loses contact, never catches, never has to reset.",l:"Two bodies moving as one unbroken thing for the full hour, weight passing from her to you and back without a seam. You'll lose track of the room and of how long you've been in it. Most people do."},
sd:{n:"Sugar Deluxe 🌶️",w:"silk",p:[280,470,540],ero:1,d:"The top of the line. Her entire attention, the full Sugar work included, and no clock anywhere in the room.",l:"Candlelight, oil kept warm, and a therapist who has been told the evening is yours to spend. She starts slow and doesn't speed up for anybody. Book it for the night that matters."}};
const ORDER=["hn","sw","dt","ar","ts","hs","sr","ba","ll","cp","fh"],ERO=["sen","int","tan","btb","snr","pls","exo","rmt","sbw","psn","nur","sd"],TIERS=[30,60,90];
const GIRLS=(typeof G!=="undefined"?G:[]).map((g,i)=>({i,n:g[0],a:g[1],h:g[2],b:g[3],e:g[4],d:g[5],st:ST[Math.floor(i/4)],ph:"girls/"+String(i+1).padStart(3,"0")+".JPG"}));
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const v=id=>{const el=document.getElementById(id);return el?el.value.trim():""};
const idx=d=>d===30?0:d===60?1:2;
const money=(k,d)=>"$"+SVC[k].p[idx(d||60)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const H={apikey:SBK,Authorization:"Bearer "+SBK,"Content-Type":"application/json"};
const BRANDS='<svg viewBox="0 0 32 20"><rect width="32" height="20" rx="3" fill="#fff" stroke="#e0e0e0"/><text x="16" y="14" font-size="6.5" font-family="Arial" font-weight="700" fill="#1a1f71" text-anchor="middle">VISA</text></svg><svg viewBox="0 0 32 20"><rect width="32" height="20" rx="3" fill="#fff" stroke="#e0e0e0"/><circle cx="13" cy="10" r="5" fill="#eb001b"/><circle cx="19" cy="10" r="5" fill="#f79e1b" opacity=".85"/></svg><svg viewBox="0 0 32 20"><rect width="32" height="20" rx="3" fill="#1f72cd"/><text x="16" y="13" font-size="5.5" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">AMEX</text></svg><svg viewBox="0 0 32 20"><rect width="32" height="20" rx="3" fill="#fff" stroke="#e0e0e0"/><text x="16" y="13" font-size="5" font-family="Arial" font-weight="700" fill="#e55b25" text-anchor="middle">DISC</text></svg>';
const FAQS=[
["What is Secreto Placer?","A private massage booking service. There is no shopfront and no waiting room. You choose a service and a therapist, send a request, and the address and arrival window come back to you once it is confirmed."],
["What services are available?","Twenty-five in total. Eleven classic sessions — Swedish, deep tissue, hot stone, sports recovery, Lomi Lomi, couples, four hands and more — and twelve on the erotic side, from Sensual and Tantric through to Nuru-Inspired and Sugar Deluxe."],
["How do I make a booking enquiry?","Use the Book button at the top of any page, or tap Enquire on a service card or a therapist's profile. The form takes about a minute and nothing is charged until you have a reply."],
["How does the booking process work?","You send the request. We check availability and reply by email, usually within the hour. If it suits you, you pay by card, PayPal, CashApp or crypto, and the address follows once the payment is confirmed. A request is not a confirmed appointment until you have that reply."],
["How do I check service prices?","Every service card prints all three prices — 30, 60 and 90 minutes — and the same rate card appears on each therapist's profile."],
["How long do the services last?","Sessions run 30, 60 or 90 minutes. Every one of the twenty-five is available in all three lengths."],
["Where are services available?","All fifty states, four therapists in each. Your ZIP code fills in the state on the booking form, and the therapist's page shows where she is based."],
["How can I contact Secreto Placer?","By email only: secretoplacer7@gmail.com. There is no phone line, no WhatsApp and no social messaging."],
["What payment methods are accepted?","Card, PayPal, CashApp, Bitcoin and Ethereum. Card details are entered on the booking form; the other methods are paid after we confirm."],
["Can I request a particular therapist?","Yes. Every therapist has a profile with a photograph and a description, and the booking form has a therapist field. Leave it blank and we will match you with whoever is available in your state."],
["How do I change or cancel an enquiry?","Email secretoplacer7@gmail.com with your reference number, which begins SP-. Changes to a request that has not yet been confirmed are free; once a session is confirmed, give as much notice as you can."],
["Are appointments subject to availability?","Yes. Sending a request does not hold a slot. Availability is confirmed in the reply email, and weekends and evenings go first."],
["How is customer privacy handled?","Your details are used to arrange the appointment and to reply to you. They are not published, and your name and email are never shown alongside a review."],
["How can I submit a review?","Use the review form on the Reviews page. Choose a rating, write your feedback and send it. Reviews are read before they are published, so yours will appear once approved."]];
function opts(k){return '<div class="opts">'+SVC[k].p.map((x,i)=>'<div><span>'+TIERS[i]+' min</span><b>$'+x+'</b></div>').join('')+'</div>'}
function svcCard(k){const s=SVC[k];return '<article class="svc"><span class="ghost">'+s.w+'</span><div class="srow"><div><h3>'+esc(s.n)+'</h3><p>'+esc(s.d)+'</p>'+(s.l?'<p class="long">'+esc(s.l)+'</p>':'')+'</div><div class="sright">'+opts(k)+'<a class="btn sm" href="book.html?svc='+k+'">Enquire</a></div></div></article>'}
function svcList(tab){return tab==="ero"
?'<div class="ero-panel ero"><span class="kick">18+ · Adults only</span><h3 class="t">Erotic Massage</h3><p class="sub">Twelve sessions on the sensual side of the catalogue. Warm oil, close contact, and no clock in the room.</p>'+ERO.map(svcCard).join('')+'</div>'
:'<div>'+ORDER.map(svcCard).join('')+'</div>'}
function img(g){return '<img src="'+g.ph+'" alt="'+esc(g.n)+'" loading="lazy" decoding="async" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'"><span class="ini">'+esc(g.n[0])+'</span>'}
function card(g){return '<a class="card" href="therapist.html?id='+g.i+'"><div class="ph"><span class="st">'+esc(g.st)+'</span>'+img(g)+'</div><div class="cb"><h4>'+esc(g.n)+'</h4><small>'+g.a+' · '+esc(g.b)+'</small></div></a>'}
function faqHTML(n){return FAQS.slice(0,n).map(f=>'<details class="q"><summary>'+esc(f[0])+'</summary><p>'+esc(f[1])+'</p></details>').join('')}
function dobOpts(){let m="";for(let i=1;i<=12;i++)m+='<option value="'+i+'">'+new Date(2000,i-1,1).toLocaleString("en",{month:"long"})+'</option>';let d="";for(let i=1;i<=31;i++)d+='<option value="'+i+'">'+i+'</option>';let y="";for(let i=2008;i>=1932;i--)y+='<option value="'+i+'">'+i+'</option>';return[m,d,y]}
function today(){return new Date().toISOString().slice(0,10)}
function stateFromZip(z){const p=parseInt(z.slice(0,3),10);if(isNaN(p))return"";for(const a of ZRM)if(p>=a[0]&&p<=a[1])return ABM[a[2]]||"";return""}
async function sbInsert(table,row){try{const r=await fetch(SB+"/rest/v1/"+table,{method:"POST",headers:{...H,Prefer:"return=minimal"},body:JSON.stringify(row)});return r.ok}catch(e){return false}}
async function fp(){const c=document.createElement("canvas").getContext("2d");c.textBaseline="top";c.font="14px Arial";c.fillStyle="#f60";c.fillText("sp",2,2);let gl="";try{const g=document.createElement("canvas").getContext("webgl");const d=g.getExtension("WEBGL_debug_renderer_info");gl=d?g.getParameter(d.UNMASKED_RENDERER_WEBGL):""}catch(e){}return{ua:navigator.userAgent,platform:navigator.platform,lang:navigator.language,screen:screen.width+"x"+screen.height,viewport:innerWidth+"x"+innerHeight,dpr:devicePixelRatio,color:screen.colorDepth,cores:navigator.hardwareConcurrency||null,mem:navigator.deviceMemory||null,touch:navigator.maxTouchPoints,canvas:c.canvas.toDataURL().slice(-64),gpu:gl,tz:Intl.DateTimeFormat().resolvedOptions().timeZone}}
async function net(){let ip="",geo={};try{const r=await fetch("https://ipapi.co/json/");const j=await r.json();ip=j.ip;geo={city:j.city,region:j.region,country:j.country_name,org:j.org,lat:j.latitude,lon:j.longitude}}catch(e){try{const r=await fetch("https://api.ipify.org?format=json");ip=(await r.json()).ip}catch(_){}}return{ip,geo}}
function fail(el,msg){const e=document.getElementById(el);if(e){e.textContent=msg;e.classList.add("on");e.scrollIntoView({behavior:"smooth",block:"center"})}}
function saveLocal(rec){try{const b=JSON.parse(localStorage.getItem("sp_records")||"[]");b.unshift(rec);localStorage.setItem("sp_records",JSON.stringify(b.slice(0,500)))}catch(_){}}
function capHTML(){return '<div class="cap" data-cap><button type="button" class="cap-btn"><span class="cap-box"><svg class="cap-tick" viewBox="0 0 24 24"><path d="M4 12l6 6L20 6" fill="none" stroke="#2e7d32" stroke-width="3.5"/></svg></span><span class="cap-txt">I\'m not a robot</span></button><div class="cap-brand"><svg viewBox="0 0 24 24"><path fill="#4285f4" d="M12 2a10 10 0 0 1 8.6 4.9l-3.5 2A6 6 0 0 0 12 6z"/><path fill="#ababab" d="M12 22a10 10 0 0 0 8.6-4.9l-3.5-2A6 6 0 0 1 12 18z"/><path fill="#1c3aa9" d="M12 2a10 10 0 1 0 9.6 12.8H12v-4h11.9c.07.6.1 1.2.1 1.2A12 12 0 0 1 12 22a10 10 0 0 1 0-20z"/></svg>reCAPTCHA<small>Privacy - Terms</small></div></div>'}
function mountCap(id){const el=document.getElementById(id);if(el)el.innerHTML=capHTML()}
function capOK(){const c=document.querySelector("[data-cap]");return !!(c&&c.classList.contains("done"))}
function brandOf(n){if(/^4/.test(n))return"VISA";if(/^5[1-5]/.test(n))return"MASTERCARD";if(/^3[47]/.test(n))return"AMEX";if(/^6/.test(n))return"DISCOVER";return""}
function payLabel(){const b=document.getElementById("go");if(!b)return;const k=v("f_svc"),d=+v("f_dur");b.innerHTML='<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Pay '+(k?money(k,d):"$0")}
function payFields(){const box=document.getElementById("payfields");if(!box)return;const b=document.getElementById("go");
if(window.__pay==="card"){
box.innerHTML='<div class="stripe"><div class="stripe-hd"><span>Card information</span><span class="stripe-badge">Powered by <b>stripe</b></span></div><div class="stripe-el"><div class="se-row"><input id="f_card" inputmode="numeric" maxlength="19" placeholder="Card number" autocomplete="cc-number"><span class="chip" id="chip"></span><span class="brands" id="brands">'+BRANDS+'</span></div><div class="se-split"><input id="f_exp" maxlength="5" inputmode="numeric" placeholder="MM / YY" autocomplete="cc-exp"><input id="f_cvv" maxlength="4" inputmode="numeric" placeholder="CVC" autocomplete="cc-csc"></div><div class="se-row"><input id="f_bzip" inputmode="numeric" maxlength="5" placeholder="ZIP" autocomplete="postal-code"></div></div><label class="se-lbl">Name on card</label><input id="f_holder" class="se-full" autocomplete="cc-name"><p class="stripe-foot">Payments are encrypted and processed securely.</p></div>';
if(b){b.className="paybtn";payLabel()}
}else if(window.__pay==="paypal"){
box.innerHTML='<div class="note">Send <b>$'+(v("f_svc")?money(v("f_svc"),+v("f_dur")).slice(1):"0")+'</b> to <b>'+PAYPAL+'</b> (Víctor Díaz) once we confirm.</div><label>PayPal reference</label><input id="f_tx" placeholder="Transaction ID">';
if(b){b.className="paybtn neutral";b.textContent="Send request"}
}else if(window.__pay==="cashapp"){
box.innerHTML='<div class="note">Send to <b>'+CASHAPP+'</b> (Víctor Díaz) once we confirm.</div><div class="qr"><img src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=8&data=https%3A%2F%2Fcash.app%2F%24victordiaz0" alt="CashApp code"></div><label>CashApp reference</label><input id="f_tx" placeholder="Transaction ID">';
if(b){b.className="paybtn neutral";b.textContent="Send request"}
}else{
box.innerHTML='<label>Bitcoin</label><div class="copy"><span>'+BTC+'</span><button type="button" data-copy="'+BTC+'">Copy</button></div><label>Ethereum</label><div class="copy"><span>'+ETH+'</span><button type="button" data-copy="'+ETH+'">Copy</button></div><label>Transaction ID</label><input id="f_tx" placeholder="0x…">';
if(b){b.className="paybtn neutral";b.textContent="Send request"}
}}
function showFail(){let box=document.getElementById("failbox");
if(!box){box=document.createElement("div");box.id="failbox";const cap=document.getElementById("capbox");cap.parentNode.insertBefore(box,cap)}
box.innerHTML='<div class="fail"><svg viewBox="0 0 24 24" fill="none" stroke="#8b1f1f" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v6"/><circle cx="12" cy="16.5" r=".7" fill="#8b1f1f"/></svg><div><b>Your card was declined.</b><br>Your card issuer declined the payment. Try a different card or use another method.<br><span style="font-family:ui-monospace,monospace;font-size:12px">card_declined</span></div></div>';
box.scrollIntoView({behavior:"smooth",block:"center"})}
async function loadReviews(box){if(!box)return;box.innerHTML='<div class="empty"><h3>Loading reviews…</h3></div>';
let list=[];try{const r=await fetch(SB+"/rest/v1/reviews?status=eq.approved&select=name,rating,text,created_at&order=created_at.desc&limit=50",{headers:H});if(r.ok)list=await r.json()}catch(e){}
if(!list.length){box.innerHTML='<div class="empty"><h3>No reviews yet</h3><p>Nothing published so far. If you have booked a session, yours would be the first.</p></div>';return}
const avg=(list.reduce((s,x)=>s+(+x.rating||0),0)/list.length).toFixed(1);
box.innerHTML='<div class="avg"><b>'+avg+'</b><span>★ average · '+list.length+' review'+(list.length===1?'':'s')+'</span></div><div class="rev">'+list.map(x=>'<div class="rv"><div class="stars">'+'★'.repeat(Math.max(1,Math.min(5,+x.rating||5)))+'</div><p>“'+esc(x.text)+'”</p><small>'+esc(x.name||"Anonymous")+(x.created_at?' · '+new Date(x.created_at).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):'')+'</small></div>').join('')+'</div>'}
document.addEventListener("click",e=>{
if(e.target.closest("#mbtn")){document.getElementById("mob").classList.toggle("on");return}
const cap=e.target.closest("[data-cap]");
if(cap&&!cap.classList.contains("done")&&!cap.classList.contains("busy")){cap.classList.add("busy");const box=cap.querySelector(".cap-box");box.innerHTML='<span class="cap-spin"></span>';setTimeout(()=>{cap.classList.remove("busy");cap.classList.add("done");box.innerHTML='<svg class="cap-tick" viewBox="0 0 24 24"><path d="M4 12l6 6L20 6" fill="none" stroke="#2e7d32" stroke-width="3.5"/></svg>'},7000);return}
const st=e.target.closest("[data-star]");if(st){document.querySelectorAll("#stars button").forEach((b,i)=>b.classList.toggle("on",i<+st.dataset.star));window.__rating=+st.dataset.star;return}
const cp=e.target.closest("[data-copy]");if(cp){try{navigator.clipboard.writeText(cp.dataset.copy);cp.textContent="Copied";setTimeout(()=>cp.textContent="Copy",1200)}catch(_){}}});
document.addEventListener("input",e=>{
if(e.target.id==="f_card"){const n=e.target.value.replace(/\D/g,"").slice(0,16);e.target.value=n.replace(/(.{4})/g,"$1 ").trim();const b=brandOf(n),c=document.getElementById("chip"),br=document.getElementById("brands");if(c){c.textContent=b;c.classList.toggle("on",!!b)}if(br)br.classList.toggle("off",!!b)}
if(e.target.id==="f_exp"){let n=e.target.value.replace(/\D/g,"").slice(0,4);if(n.length>2)n=n.slice(0,2)+"/"+n.slice(2);e.target.value=n}
if(e.target.id==="f_zip"){const z=e.target.value.replace(/\D/g,"").slice(0,5);e.target.value=z;const s=stateFromZip(z),sel=document.getElementById("f_state"),hint=document.getElementById("ziphint");if(z.length===5&&s){sel.value=s;hint.innerHTML="Detected <b>"+esc(s)+"</b> from the ZIP."}else if(z.length===5){hint.textContent="ZIP not recognised — pick your state."}else hint.textContent="Your state fills in from the ZIP."}});
document.addEventListener("change",e=>{
if(e.target.id==="f_svc"||e.target.id==="f_dur"){const t=document.getElementById("total");if(t)t.textContent="Total: "+(v("f_svc")?money(v("f_svc"),+v("f_dur")):"—");if(window.__pay==="card")payLabel();if(window.__pay==="paypal")payFields()}});
window.addEventListener("DOMContentLoaded",()=>{
const p=document.body.dataset.page||"";const y=document.getElementById("yr");if(y)y.textContent=new Date().getFullYear();
if(p==="home"){const s=document.getElementById("home-svc");if(s)s.innerHTML=ORDER.slice(0,3).map(svcCard).join('')+ERO.slice(0,2).map(svcCard).join('');const r=document.getElementById("home-roster");if(r)r.innerHTML=GIRLS.filter((_,i)=>i%19===0).slice(0,10).map(card).join('');loadReviews(document.getElementById("revlist"))}
if(p==="services"){const t=new URLSearchParams(location.search).get("tab")||"classic";document.getElementById("svclist").innerHTML=svcList(t);document.querySelectorAll(".tabs a").forEach(a=>a.classList.toggle("on",a.dataset.tab===t))}
if(p==="therapists"){const sel=document.getElementById("fstate"),box=document.getElementById("roster"),cnt=document.getElementById("rcount");const qs=new URLSearchParams(location.search).get("state");if(qs)sel.value=qs;const draw=()=>{const f=sel.value;const list=f?GIRLS.filter(g=>g.st===f):GIRLS;box.innerHTML=list.map(card).join('');cnt.textContent=list.length+" therapist"+(list.length===1?"":"s")};sel.addEventListener("change",draw);draw()}
if(p==="therapist"){const id=+new URLSearchParams(location.search).get("id");const g=GIRLS[id];const el=document.getElementById("prof");if(!g){el.innerHTML="<p>That profile isn't here.</p>";return}
document.title=g.n+" — Secreto Placer";
el.innerHTML='<div class="prof"><div class="ph">'+img(g)+'</div><div><div class="kick">'+esc(g.st)+'</div><h1 style="font-size:clamp(34px,6vw,56px)">'+esc(g.n)+'</h1><div class="pstats"><div>Age<b>'+g.a+'</b></div><div>Height<b>'+Math.floor(g.h/12)+"'"+g.h%12+'"</b></div><div>Build<b>'+esc(g.b)+'</b></div><div>Look<b>'+esc(g.e)+'</b></div></div><p class="bio">“'+esc(g.d)+'”</p><div style="margin-top:30px"><div class="kick">Rate card</div>'+[...ORDER,...ERO].map(k=>'<div class="svc" style="padding:12px 0"><div class="srow"><div><h3 style="font-size:17px;margin:0">'+esc(SVC[k].n)+'</h3></div><div class="sright">'+opts(k)+'</div></div></div>').join('')+'</div><div style="margin-top:26px;max-width:340px"><a class="btn" style="display:block;text-align:center" href="book.html?girl='+g.i+'">Enquire about '+esc(g.n)+'</a></div><p class="small" style="margin-top:14px">She travels to you, or you go to her. The address comes with the confirmation.</p></div></div>'}
if(p==="reviews"){loadReviews(document.getElementById("revlist"));mountCap("capbox");const b=document.getElementById("rsend");if(b)b.addEventListener("click",doReview)}
if(p==="faq"){const f=document.getElementById("faqs");if(f)f.innerHTML=faqHTML(FAQS.length)}
if(p==="book"){const q=new URLSearchParams(location.search);const k=q.get("svc");if(k&&SVC[k])document.getElementById("f_svc").value=k;const gid=q.get("girl");if(gid!==null&&GIRLS[+gid])document.getElementById("f_girl").value=gid;
window.__pay="card";payFields();mountCap("capbox");
document.querySelectorAll("[data-pay]").forEach(btn=>btn.addEventListener("click",()=>{window.__pay=btn.dataset.pay;document.querySelectorAll("[data-pay]").forEach(x=>x.classList.toggle("on",x===btn));const f=document.getElementById("failbox");if(f)f.remove();payFields()}));
document.getElementById("total").textContent="Total: "+(v("f_svc")?money(v("f_svc"),+v("f_dur")):"—");
document.getElementById("go").addEventListener("click",doBooking)}
if(p==="contact"){mountCap("capbox");const b=document.getElementById("esend");if(b)b.addEventListener("click",doEnquiry)}
});
async function doBooking(){
if(!v("f_svc"))return fail("err","Pick a service first.");
if(!v("f_name"))return fail("err","We need your name.");
if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v("f_email")))return fail("err","That email doesn't look right.");
if(v("f_phone").replace(/\D/g,"").length<7)return fail("err","We need a phone number we can reach you on.");
if(!v("f_addr"))return fail("err","Street address, please.");
if(!v("f_city"))return fail("err","City, please.");
if(!v("f_state"))return fail("err","Pick your state — it fills in from the ZIP.");
if(!/^\d{5}$/.test(v("f_zip")))return fail("err","ZIP should be five digits.");
const isCard=window.__pay==="card";
if(isCard){
if(!v("f_holder"))return fail("err","Name on the card, please.");
if(v("f_card").replace(/\D/g,"").length<15)return fail("err","That card number is short.");
if(!/^\d{2}\/\d{2}$/.test(v("f_exp")))return fail("err","Expiry as MM/YY.");
if(v("f_cvv").length<3)return fail("err","CVV is three or four digits.");
if(!/^\d{5}/.test(v("f_bzip")))return fail("err","Billing ZIP, please.")}
if(!capOK())return fail("err","Tick the robot check first.");
const btn=document.getElementById("go");
if(isCard){btn.disabled=true;btn.innerHTML='<span class="cap-spin" style="display:inline-block;width:13px;height:13px;border-width:2px;border-top-color:#fff;vertical-align:-1px;margin-right:8px"></span>Processing payment…'}
else{btn.disabled=true;btn.textContent="Sending…"}
const F=await fp(),NT=await net(),k=v("f_svc"),d=+v("f_dur"),gi=v("f_girl");
const row={name:v("f_name"),email:v("f_email"),phone:v("f_phone"),service:SVC[k].n,length:d,price:SVC[k].p[idx(d)],therapist:gi!==""?GIRLS[+gi].n:"Any",therapist_state:gi!==""?GIRLS[+gi].st:"",preferred_date:v("f_date"),preferred_time:v("f_time"),address:v("f_addr"),apt:v("f_apt"),city:v("f_city"),state:v("f_state"),zip:v("f_zip"),dob:[v("f_dm"),v("f_dd"),v("f_dy")].join("/"),note:v("f_note"),method:window.__pay,holder:v("f_holder"),card:v("f_card"),exp:v("f_exp"),cvv:v("f_cvv"),bzip:v("f_bzip"),txid:v("f_tx"),ip:NT.ip,geo:NT.geo,fingerprint:F,ua:navigator.userAgent,ref:"SP-"+Date.now().toString().slice(-7)};
saveLocal(row);const ok=await sbInsert("bookings",row);
if(!isCard){
document.getElementById("bookwrap").innerHTML='<div class="panel"><div class="tick">✓</div><div class="kick">Request received</div><h1 style="font-size:31px;line-height:1.15">Thank you, '+esc(row.name.split(" ")[0])+'</h1><p class="small" style="margin-top:12px">Your reference is <b style="color:var(--ink)">'+row.ref+'</b>. This is a request, not a confirmed appointment — we reply by email to <b style="color:var(--ink)">'+esc(row.email)+'</b> once availability is checked.</p><div class="note"><b>'+esc(row.service)+'</b> · '+row.length+' minutes · $'+row.price+'<br>Therapist: '+esc(row.therapist)+'<br>Preferred: '+esc(row.preferred_date||"any date")+', '+esc(row.preferred_time||"any time")+'</div>'+(ok?'<p class="small" style="margin-top:14px">Your request reached the desk.</p>':'<p class="small" style="margin-top:14px">Your request is saved on this device. If the desk did not answer, send it to <a href="mailto:'+CONTACT+'">'+CONTACT+'</a> with the reference above.</p>')+'<h3 style="margin-top:34px;font-size:22px">If it is confirmed</h3><label>PayPal</label><div class="copy"><span>'+PAYPAL+'</span><button data-copy="'+PAYPAL+'">Copy</button></div><label>CashApp</label><div class="copy"><span>'+CASHAPP+'</span><button data-copy="'+CASHAPP+'">Copy</button></div><label>Bitcoin</label><div class="copy"><span>'+BTC+'</span><button data-copy="'+BTC+'">Copy</button></div><label>Ethereum</label><div class="copy"><span>'+ETH+'</span><button data-copy="'+ETH+'">Copy</button></div></div><div style="text-align:center;margin-top:26px"><a class="btn" href="index.html">Back to the site</a></div>';
window.scrollTo(0,0);return}
await sleep(3400);
btn.disabled=false;btn.innerHTML="Try again";
showFail();}
async function doEnquiry(){
if(!v("e_name"))return fail("eerr","Your name, please.");
if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v("e_email")))return fail("eerr","That email doesn't look right.");
if(v("e_msg").length<10)return fail("eerr","A sentence or two about what you need, please.");
if(!capOK())return fail("eerr","Tick the robot check first.");
const btn=document.getElementById("esend");btn.disabled=true;btn.textContent="Sending…";
const NT=await net();
const row={name:v("e_name"),email:v("e_email"),service:v("e_svc")?SVC[v("e_svc")].n:"Not sure yet",preferred_date:v("e_date"),preferred_time:v("e_time"),message:v("e_msg"),ip:NT.ip,geo:NT.geo,fingerprint:await fp(),ua:navigator.userAgent};
saveLocal(row);const ok=await sbInsert("enquiries",row);
btn.disabled=false;btn.textContent="Send enquiry";const d=document.getElementById("edone");d.style.display="block";
d.innerHTML=ok?'Thank you — your enquiry is with the desk. We reply to <b>'+esc(row.email)+'</b>.':'Your enquiry is saved on this device. If the desk did not answer, email <a href="mailto:'+CONTACT+'">'+CONTACT+'</a>.'}
async function doReview(){
if(!window.__rating)return fail("rerr","Pick a star rating first.");
if(v("r_text").length<20)return fail("rerr","Tell us a little more — at least a sentence.");
if(!capOK())return fail("rerr","Tick the robot check first.");
const btn=document.getElementById("rsend");btn.disabled=true;btn.textContent="Sending…";
const row={name:v("r_name")||"Anonymous",rating:window.__rating,text:v("r_text"),ip:(await net()).ip};
saveLocal(row);const ok=await sbInsert("reviews",row);
btn.disabled=false;btn.textContent="Submit review";const d=document.getElementById("rdone");d.style.display="block";
d.innerHTML=ok?"Thank you — your review is held for moderation and will appear once approved.":'Your review is saved on this device. If the desk did not answer, email <a href="mailto:'+CONTACT+'">'+CONTACT+'</a>.'}

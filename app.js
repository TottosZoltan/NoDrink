
const MN=["január","február","március","április","május","június","július","augusztus","szeptember","október","november","december"];
const WD=["Hé","Ke","Sze","Cs","Pé","Szo","Va"];
const WDL=["vasárnap","hétfő","kedd","szerda","csütörtök","péntek","szombat"];
const CFG={
 alc:{label:"Alkohol",units:{shot:["Shot (4 cl)",40],pohar:["Pohár (500 ml)",500]},reasons:["Stressz","Társaság / buli","Unalom","Ünneplés","Magány","Rossz kedv","Fáradtság","Munka utáni lazítás","Veszekedés / konfliktus","Szokás"],drinks:["Sör","Bor","Pálinka","Vodka","Whisky","Fröccs","Rövidital / koktél"],q:"Ugye nem ittál ma?",title:"napok ivás nélkül",types:["Sör","Bor","Pezsgő","Shot","Szeszes ital","Koktél / likőr","Egyéb"],alts:["Rövid séta","Pohár víz vagy tea","Hívj fel valakit","Zuhany","10 fekvőtámasz"],last:"ivás",facts:[[1,"Az alkohol kiürülőben van a szervezetedből, és sokaknál javul a hidratáltság."],[3,"Sokaknál kezd javulni az alvás és a koncentráció."],[7,"Egy hét után sokan több energiát és jobb hangulatot tapasztalnak."],[14,"Két hét: a bőr gyakran frissebb, a reggelek könnyebbek."],[30,"Egy hónap: sokaknál javul a vérnyomás, az alvásminőség és a máj állapota."],[90,"Három hónap: a hangulat és a koncentráció tartósabban javulhat."]]},
 ene:{label:"Energiaital",units:{kicsi:["Kis doboz (250 ml)",250],nagy:["Nagy doboz (500 ml)",500]},reasons:["Fáradtság","Tanulás / vizsga","Munka","Vezetés","Edzés előtt","Kávé helyett","Éjszakai műszak","Unalom","Stressz","Szokás"],drinks:["Red Bull","Monster","Burn","Hell","Rockstar"],q:"Ugye nem ittál ma energiaitalt?",title:"napok energiaital nélkül",types:["Klasszikus","Cukormentes","Egyéb"],alts:["Pohár víz","10 perc séta","Rövid szunyókálás","Gyümölcs","Tea kávé helyett"],last:"energiaital",facts:[[1,"Az elvonási tünetek (fejfájás, fáradtság) 1–2 napon belül jelentkezhetnek."],[3,"A tünetek sokaknál néhány nap alatt enyhülnek, jellemzően 2–9 nap alatt múlnak."],[7,"Az alvás és a nyugodtabb szívritmus sokaknál javul."],[30,"Egy hónap: stabilabb energiaszint, kevesebb cukorbevitel."]]}
};
Object.assign(CFG.alc,{drink:true,act:"ivás",useN:"ivós",vp:"ittál",v1:"ittam",pr:"iszom"});
Object.assign(CFG.ene,{drink:true,act:"energiaital",useN:"energiaitalos",vp:"ittál energiaitalt",v1:"ittam energiaitalt",pr:"iszom energiaitalt"});
const KEN={alc:["Alcohol","drink","drank","drinking"],ene:["Energy drinks","drink energy drinks","drank an energy drink","energy drinks"],cigi:["Cigarettes","smoke","smoked","smoking"],vape:["Vape","vape","vaped","vaping"],nasi:["Snacks / sweets","snack","snacked","snacking"],kave:["Coffee","have coffee","had coffee","coffee"],udito:["Sugary drinks","drink sugary drinks","drank sugary drinks","sugary drinks"],gyors:["Fast food","eat fast food","ate fast food","fast food"],szeren:["Gambling","gamble","gambled","gambling"],social:["Social media","use social media","used social media","social media"],game:["Video games","play video games","played video games","video games"],vasar:["Impulse buying","shop impulsively","shopped impulsively","impulse buying"]};
const kenOf=k=>KEN[k]||KEN[(store.t[k]||{}).kind];
const E=()=>store.lang==="en";
const cap=x=>x.charAt(0).toUpperCase()+x.slice(1);
const GENR=["Stressz","Unalom","Szokás","Társaság","Fáradtság","Jutalom"],GENA=["Pohár víz","Rövid séta","Mély lélegzés"];
const GENF=[[1,"Az első nap után már bizonyítottad, hogy képes vagy rá."],[7,"Egy hét: a szokás ereje gyengülni kezd."],[30,"Egy hónap: az új rutin kezd megszilárdulni."]];
const KINDS={
 cigi:{name:"Cigi",act:"cigi",useN:"cigis",vp:"szívtál",v1:"szívtam",pr:"szívok",unit:"Szál",items:["Cigaretta","Szivar"],facts:[[1,"Az első nap után a szén-monoxid szint a vérben csökkenni kezd."],[3,"A légzés sokaknál könnyebbé válik, közben a nikotinéhség tetőzhet."],[7,"Egy hét: az íz- és szaglás sokaknál érezhetően javul."],[30,"Egy hónap: a köhögés és a fáradékonyság sokaknál enyhül."],[90,"Három hónap: a tüdőfunkció javulhat."]]},
 vape:{name:"Vape / e-cigi",act:"vape",useN:"vapes",vp:"vapeoltál",v1:"vapeoltam",pr:"vapeolok",unit:"Alkalom"},
 nasi:{name:"Nasi / édesség",act:"nasi",useN:"nasis",vp:"nasiztál",v1:"nasiztam",pr:"nasizok",unit:"Adag",items:["Csokoládé","Chips","Süti"]},
 kave:{drink:true,name:"Kávé",act:"kávé",useN:"kávés",vp:"ittál kávét",v1:"ittam kávét",pr:"iszom kávét",unit:"Csésze",items:["Eszpresszó","Cappuccino","Tejeskávé"],facts:[[1,"A koffein-elvonási tünetek (fejfájás, fáradtság) 1–2 napon belül jelentkezhetnek."],[3,"A tünetek sokaknál néhány nap alatt enyhülnek."],[7,"Az alvás és az energiaszint sokaknál stabilabbá válik."],[30,"Egy hónap: nyugodtabb energiaszint koffein nélkül."]]},
 udito:{drink:true,name:"Cukros üdítő",act:"cukros üdítő",useN:"üdítős",vp:"ittál cukros üdítőt",v1:"ittam cukros üdítőt",pr:"iszom cukros üdítőt",unit:"Adag"},
 gyors:{name:"Gyorsétel",act:"gyorsétel",useN:"gyorskajás",vp:"ettél gyorskaját",v1:"ettem gyorskaját",pr:"eszem gyorskaját",unit:"Adag"},
 szeren:{name:"Szerencsejáték",act:"szerencsejáték",useN:"szerencsejátékos",vp:"játszottál szerencsejátékot",v1:"játszottam szerencsejátékot",pr:"játszom szerencsejátékot",unit:"Alkalom"},
 social:{name:"Közösségi média",act:"közösségi média",useN:"közösségi médiás",vp:"görgetted a közösségi médiát",v1:"görgettem a közösségi médiát",pr:"görgetem a közösségi médiát",unit:"Alkalom"},
 game:{name:"Videójáték",act:"videójáték",useN:"játékos",vp:"játszottál videójátékot",v1:"játszottam videójátékot",pr:"játszom videójátékot",unit:"Alkalom"},
 vasar:{name:"Impulzusvásárlás",act:"impulzusvásárlás",useN:"vásárlós",vp:"vásároltál impulzusból",v1:"vásároltam impulzusból",pr:"vásárolok impulzusból",unit:"Vásárlás"},
 own:{name:"Saját"}
};
function xCfg(T){
  const k=KINDS[T.kind]||KINDS.own,nm=T.name||k.name,own=!k.vp,a=k.act||nm.toLowerCase();
  return{drink:!!k.drink,label:nm,units:{adag:[k.unit||"Adag",0]},reasons:GENR,drinks:k.items||[],types:["Általános"],alts:GENA,last:"alkalom",facts:k.facts||GENF,act:a,useN:k.useN||"érintett",vp:own?null:k.vp,v1:own?null:k.v1,pr:own?null:k.pr,q:own?"Ugye ma nem volt: "+nm.toLowerCase()+"?":"Ugye ma nem "+k.vp+"?",title:"napok "+a+" nélkül"};
}
const W={no:c=>c.enk?"I didn't "+c.enk[1]:(c.v1?"Nem "+c.v1:"Nem volt"),yes:c=>c.enk?"I "+c.enk[2]:(c.v1?cap(c.v1):"Volt"),today:c=>c.enk?"You "+c.enk[2]+" today. Tomorrow is a new day.":(c.vp?"Ma "+c.vp+". Holnap új nap, új széria.":"Ma volt. Holnap új nap, új széria."),pr:c=>c.enk?"I won't "+c.enk[1]:(c.pr?"Nem "+c.pr:"Nem lesz")};
let REASONS=CFG.alc.reasons;
const C=()=>{const c=CFG[store.mode]||xCfg(store.t[store.mode]);if(!E())return c;const n=kenOf(store.mode);return n?Object.assign({},c,{label:n[0],enk:n,q:"You didn't "+n[1]+" today, right?",title:"days without "+n[3]}):c};
const isX=()=>!CFG[store.mode];
const MS=[1,3,7,14,30,60,90,180,365];
const ML={shot:40,pohar:500,kicsi:250,nagy:500,adag:0};
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parse=s=>new Date(s+"T12:00:00");
const todayS=()=>iso(new Date());
const addD=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>Math.round((parse(a)-parse(b))/864e5);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const monthStart=()=>todayS().slice(0,8)+"01";
const fl=v=>(Math.round(v*10)/10).toString().replace(".",",");
let REDUCED=matchMedia("(prefers-reduced-motion: reduce)").matches;
let toastT,saveT,flashDate=null;
function toast(msg){const t=$("toast");t.innerHTML="<b>✓</b>"+esc(msg);t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),2200)}
function countTo(el,n){
  const from=parseInt(el.dataset.v||"0",10);el.dataset.v=n;
  if(REDUCED||from===n){el.textContent=n;return}
  const t0=performance.now(),dur=Math.min(900,300+Math.abs(n-from)*40);
  el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop");
  const step=now=>{const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=Math.round(from+(n-from)*e);if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
const mlOf=e=>e&&e.items&&e.items.length?e.items.reduce((a,i)=>a+i.ml*i.q,0):(e&&e.unit&&e.qty?e.qty*unitMl(e.unit):0);

let ckey=null,csalt=null,encP=Promise.resolve(),LOCKED=false,ENC=null;
const KEY="nodrink-v3";
const mkT=()=>({start:todayS(),days:{},profile:{goal:0,cost:0}});
let store={v:3,mode:"alc",name:"",theme:"auto",pin:"",t:{alc:mkT(),ene:mkT()},custName:"",tpls:[],xn:0},data;
try{
  const g=localStorage.getItem(KEY),o=localStorage.getItem("napok-v2");
  if(g){const j=JSON.parse(g);if(j&&j.enc){ENC=j;LOCKED=true}else store=j}
  else if(o){const d=JSON.parse(o);store.name=(d.profile&&d.profile.name)||"";d.profile={goal:(d.profile&&d.profile.goal)||0,cost:0};store.t.alc=d}
}catch(e){}
function norm(){
  store.t=Object.assign({alc:mkT(),ene:mkT()},store.t);
  if(store.t.cus){const c=store.t.cus;if(Object.keys(c.days).length||store.custName){c.kind="own";c.name=store.custName||"Saját";store.t.x1=c;store.xn=Math.max(store.xn||0,1)}delete store.t.cus;if(store.mode==="cus")store.mode=store.t.x1?"x1":"alc"}
  store.tpls=store.tpls||[];store.xn=store.xn||0;
  for(const k in store.t){const T=store.t[k];T.profile=Object.assign({goal:0,cost:0,limD:0,limQ:0,alts:(CFG[k]||xCfg(T)).alts.slice()},T.profile||{});T.lib=T.lib||[];T.events=T.events||[];T.home=T.home||["streak"];T.hsize=T.hsize||{};T.chk=T.chk||{};T.units=T.units||[];T.counters=T.counters||[];if(!CFG[k]&&!T.kind)T.kind="own"}
  store.mode=store.t[store.mode]?store.mode:"alc";data=store.t[store.mode];
}
norm();
function persist(){
  if(LOCKED)return;
  if(ckey){encP=encP.then(async()=>{try{localStorage.setItem(KEY,JSON.stringify(await encStr(JSON.stringify(store))))}catch(e){}});return}
  try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}
}
persist();snapNow();
function soberDays(){let n=0;for(let d=firstDay();d<=todayS();d=addD(d,1))if(!(data.days[d]&&data.days[d].s==="i"))n++;return n}
const firstDay=()=>{const ks=Object.keys(data.days).sort();return ks.length&&ks[0]<data.start?ks[0]:data.start};
const lastDrink=()=>{const ks=Object.keys(data.days).filter(k=>data.days[k].s==="i"&&!data.days[k].joker).sort();return ks.length?ks[ks.length-1]:null};
function streak(){const ld=lastDrink(),t=todayS();return ld?diff(t,ld):diff(t,data.start)+1}
function streaks(){
  const out=[];let cur=0;
  for(let d=firstDay();d<=todayS();d=addD(d,1)){
    if(data.days[d]&&data.days[d].s==="i"&&!data.days[d].joker){if(cur)out.push(cur);cur=0}else cur++;
  }
  if(cur)out.push(cur);
  return out;
}

/* Űrlap mezők */
function fillForm(){
  const c=C();REASONS=c.reasons;
  $("unit").innerHTML='<option value="">Válassz…</option>'+Object.entries(c.units).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).concat(data.units.map(u=>`<option value="${u.id}">${esc(u.n)} (${u.ml} ml)</option>`)).join("");
  $("why").innerHTML='<option value="">Válassz okot…</option>'+REASONS.map(r=>`<option>${r}</option>`).join("")+'<option value="__o">Egyéb – saját beírása</option>';
  $("whatl").innerHTML=c.drinks.map(d=>`<option value="${d}">`).join("");
}
fillForm();
$("why").onchange=()=>$("whyo").classList.toggle("hidden",$("why").value!=="__o");
function setWhy(v){
  if(!v){$("why").value="";$("whyo").value=""}
  else if(REASONS.includes(v)){$("why").value=v;$("whyo").value=""}
  else{$("why").value="__o";$("whyo").value=v}
  $("whyo").classList.toggle("hidden",$("why").value!=="__o");
}
const getWhy=()=>$("why").value==="__o"?$("whyo").value.trim():$("why").value;

/* Naptár */
let view={y:new Date().getFullYear(),m:new Date().getMonth()};
let sel=null,mode=null,selDays=[],multi=false;
const EDIT_DAYS=60;
const editable=d=>d>=addD(todayS(),-EDIT_DAYS)&&d<=todayS();

function renderCal(anim){
  $("mname").textContent=view.y+". "+MN[view.m];
  const first=new Date(view.y,view.m,1),n=new Date(view.y,view.m+1,0).getDate();
  const WS=store.ws===0?0:1,off=(first.getDay()+7-WS)%7,t=todayS();
  let h=(WS?WD:[WD[6]].concat(WD.slice(0,6))).map(w=>`<div class="h">${w}</div>`).join("")+"<div></div>".repeat(off);
  for(let i=1;i<=n;i++){
    const d=view.y+"-"+pad(view.m+1)+"-"+pad(i),e=data.days[d];
    let c="";
    if(e)c=e.s==="i"?"bad":"ok";
    else if(d<=t&&d>=data.start)c="todo";
    if(d===t)c+=" today";
    if(selDays.includes(d))c+=" sel";
    if(d===flashDate)c+=" flash";
    h+=`<button class="${c}" style="--i:${i}" data-d="${d}" ${d>t?"disabled":""}>${i}</button>`;
  }
  $("cal").classList.toggle("anim",!!anim);
  $("cal").innerHTML=h;flashDate=null;
  const ny=new Date();
  $("next").disabled=view.y===ny.getFullYear()&&view.m===ny.getMonth();
}
function openPanel(d){
  if(selDays.length<2)selDays=[d];sel=d;const e=selDays.length>1?{}:(data.days[d]||{});
  mode=e.s||null;
  $("panel").classList.remove("hidden");
  $("ptitle").textContent=selDays.length>1?selDays.length+" nap kijelölve":d+" ("+WDL[parse(d).getDay()]+")";
  const ed=selDays.every(editable);
  $("what").value=e.what||"";
  $("unit").value=e.unit||"";
  $("qty").value=e.qty?String(e.qty).replace(".",","):"";
  $("note").value=e.note||"";$("crave").value=typeof e.crave==="number"?String(e.crave):"";curItems=(e.items||[]).map(i=>Object.assign({},i));$("dcost").value=e.cost&&!(curItems.length&&e.cost===itemSum(curItems))?String(e.cost):"";$("mood").value=typeof e.mood==="number"?String(e.mood):"";$("refl").value=e.refl||"";$("ctp").value=e.tp||"";$("cpl").value=e.pl||"";$("cco").value=e.co||"";$("joker").checked=!!e.joker;renderItems();
  setWhy(e.why||"");
  ["what","unit","qty","why","whyo","note","crave","dcost","lib","lqty","lpay","ladd","mood","refl","ctp","cpl","cco","joker","bn","bi","clear"].forEach(k=>$(k).disabled=!ed);
  if(!ed)$("ptitle").textContent+=" – csak megtekintés";
  if(e.s==="i"&&!e.unit&&e.amount)$("ptitle").textContent+=" · korábbi mennyiség: "+e.amount;
  syncSeg();renderCal();
}
function syncSeg(){
  $("bn").className=mode==="n"?"on n":"";
  $("bi").className=mode==="i"?"on i":"";
  $("dfields").classList.toggle("hidden",mode!=="i");
}
$("cal").onclick=e=>{
  const d=e.target.dataset&&e.target.dataset.d;if(!d)return;
  if(multi){
    const i=selDays.indexOf(d);
    if(i>=0)selDays.splice(i,1);else if(editable(d))selDays.push(d);else{toast("Ez a nap már nem szerkeszthető");return}
    if(!selDays.length){sel=null;$("panel").classList.add("hidden");renderCal();return}
    openPanel(selDays[selDays.length-1]);
  }else{selDays=[d];openPanel(d)}
};
$("multiB").onclick=()=>{
  multi=!multi;$("multiB").classList.toggle("on",multi);$("multiB").textContent=multi?"Több nap: BE":"Több nap kijelölése";
  $("selClr").classList.toggle("hidden",!multi);$("qsel").classList.toggle("hidden",!multi);
  if(!multi&&selDays.length>1){selDays=selDays.slice(-1);openPanel(selDays[0])}
};
$("selClr").onclick=()=>{selDays=[];sel=null;$("panel").classList.add("hidden");renderCal()};
$("prev").onclick=()=>{view.m--;if(view.m<0){view.m=11;view.y--}renderCal(true)};
$("next").onclick=()=>{view.m++;if(view.m>11){view.m=0;view.y++}renderCal(true)};
$("bn").onclick=()=>{mode="n";syncSeg();autoSave(true)};
$("bi").onclick=()=>{mode="i";syncSeg();autoSave(true)};
function collect(){
  const e={};
  if(mode)e.s=mode;
  if(mode==="i"){
    let ic=0;
    if(curItems.length){e.items=curItems.map(i=>Object.assign({},i));e.what=[...new Set(curItems.map(i=>i.n))].join(", ");ic=itemSum(curItems)}
    else{
      const q=parseFloat($("qty").value.replace(",","."));
      if($("what").value.trim())e.what=$("what").value.trim();
      if($("unit").value)e.unit=$("unit").value;
      if(q>0&&q<=1000)e.qty=q;
    }
    const w=getWhy();if(w)e.why=w;
    if($("ctp").value)e.tp=$("ctp").value;if($("cpl").value)e.pl=$("cpl").value;if($("cco").value)e.co=$("cco").value;
    if($("joker").checked)e.joker=true;
    const cst=parseInt($("dcost").value.replace(/\D/g,""),10);
    if(cst>0)e.cost=cst;else if(ic)e.cost=ic;
  }
  if($("crave").value!=="")e.crave=parseInt($("crave").value,10);
  if($("mood").value!=="")e.mood=parseInt($("mood").value,10);
  if($("refl").value.trim())e.refl=$("refl").value.trim();
  if($("note").value.trim())e.note=$("note").value.trim();
  return e;
}
let autoT;
function autoSave(now){
  clearTimeout(autoT);
  const run=()=>{
    if(!selDays.length||!selDays.every(editable))return;
    const e=collect(),multiSel=selDays.length>1;let n=0;
    if(e.joker){const mk=selDays[0].slice(0,7),other=Object.keys(data.days).some(d=>d!==selDays[0]&&d.slice(0,7)===mk&&data.days[d].joker);if(other||multiSel){delete e.joker;$("joker").checked=false;toast("Joker napot havonta csak egyszer, egy napra lehet használni")}}
    pushUndo();
    selDays.forEach(d=>{
      const base=data.days[d]||{};
      if(!multiSel){if(!e.s)return;data.days[d]=e}
      else{
        if(!e.s&&!base.s)return;
        const m=Object.assign({},base,e);
        if(m.s==="n")["items","what","unit","qty","why","cost","joker","tp","pl","co"].forEach(k=>delete m[k]);
        data.days[d]=m;
      }
      if(d<data.start)data.start=d;n++;
    });
    if(!n)return;
    persist();flashDate=sel;showUndo();renderAll();
    const t=new Date(),el=$("auto");el.textContent="Automatikusan mentve ✓ "+pad(t.getHours())+":"+pad(t.getMinutes());el.classList.add("ok");
  };
  if(now)run();else autoT=setTimeout(run,600);
}
$("panel").oninput=()=>autoSave(false);
$("panel").onchange=()=>autoSave(true);
$("clear").onclick=()=>{const L=selDays.filter(d=>data.days[d]);if(!L.length||!confirm(L.length+" nap adatainak törlése?"))return;uT=0;pushUndo();L.forEach(d=>delete data.days[d]);persist();showUndo();openPanel(sel);renderAll();toast("Törölve")};

/* Főszámláló */
function renderTop(){
  const s=streak(),ld=lastDrink(),t=todayS(),te=data.days[t],g=data.profile.goal;
  $("h1").textContent=(store.name?store.name+" – ":"")+C().title;
  countTo($("big"),s);
  $("big").classList.toggle("zero",s===0);$("hero").classList.toggle("zero",s===0);
  $("sub").textContent="nap";$("since").textContent=s===0?W.today(C()):(ld?"Utolsó "+C().last+": "+ld:"Szép munka!");
  const tg=g||MS.find(m=>m>s)||MS[MS.length-1];$("rf").style.strokeDashoffset=540.35*(1-Math.min(1,s/tg));$("goal").innerHTML=`<div class="mute">${g?"Cél":"Következő jelvény"}: ${Math.min(s,tg)} / ${tg} nap</div>`;
  let miss=0;
  for(let d=monthStart()>data.start?monthStart():data.start;d<t;d=addD(d,1))if(!data.days[d])miss++;
  const w=$("warn");
  if(!te||miss){
    w.classList.remove("hidden");
    w.innerHTML=(!te?"A mai nap még nincs kitöltve. ":"")+(miss?`Az idei hónapban ${miss} korábbi nap nincs kitöltve (szaggatott keret a naptárban).`:"");
  }else w.classList.add("hidden");
  if(data.profile.cost)$("goal").innerHTML+=`<div class="mute">Megspórolt: ${(soberDays()*data.profile.cost).toLocaleString("hu-HU")} Ft</div>`;
  renderWeek();renderChips();renderRisk();renderLimit();renderWeekCard();renderEvtBanner();renderSg();renderBk();renderRefl();renderEvents();renderChal();renderChk();chalCheck();celebrate();
}

/* Statisztika */
function renderStats(){
  const p=$("period").value,t=todayS();
  let from=firstDay();
  if(p==="30"){const f=addD(t,-29);if(f>from)from=f}
  if(p==="month"&&monthStart()>from)from=monthStart();
  let total=0,drank=0,conf=0,unconf=0,ml=0,cnt={},maxMl=0,withQty=0;
  const wd=[0,0,0,0,0,0,0],what={},why={},crI=[0,0],crN=[0,0],moI=[0,0],moN=[0,0];
  for(let d=from;d<=t;d=addD(d,1)){
    total++;const e=data.days[d];
    if(e&&typeof e.crave==="number"){const q=e.s==="i"?crI:crN;q[0]+=e.crave;q[1]++}
    if(e&&typeof e.mood==="number"){const q=e.s==="i"?moI:moN;q[0]+=e.mood;q[1]++}
    if(e&&e.s==="i"){
      drank++;wd[(parse(d).getDay()+6)%7]++;
      const a=(e.what||"").toLowerCase(),b=(e.why||"").toLowerCase();
      if(e.items&&e.items.length)e.items.forEach(i=>{const k=i.n.toLowerCase();what[k]=(what[k]||0)+1});else if(a)what[a]=(what[a]||0)+1;
      if(b)why[b]=(why[b]||0)+1;
      const m=mlOf(e);
      if(m||e.unit==="adag"){ml+=m;withQty++;if(m>maxMl)maxMl=m;if(e.unit)cnt[e.unit]=(cnt[e.unit]||0)+e.qty}
    }else if(e)conf++;else unconf++;
  }
  const sobr=total-drank,pct=total?Math.round(sobr/total*100):0;
  const ss=streaks(),avg=ss.length?(ss.reduce((a,b)=>a+b,0)/ss.length).toFixed(1).replace(".",","):"0";
  const bars=o=>{
    const arr=Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,6);
    if(!arr.length)return '<p class="mute">Nincs adat.</p>';
    const m=Math.max(...arr.map(x=>x[1]));
    return arr.map(([k,v])=>`<div class="bar"><span title="${esc(k)}">${esc(k)}</span><div style="width:${v/m*55}%"></div><em>${v}</em></div>`).join("");
  };
  const wm=Math.max(...wd,1);
  const wdBars=WD.map((n,i)=>`<div class="bar"><span>${n}</span><div style="width:${wd[i]/wm*55}%"></div><em>${wd[i]}</em></div>`).join("");
  const months={};
  for(let d=firstDay();d<=t;d=addD(d,1)){
    const k=d.slice(0,7);months[k]=months[k]||{n:0,i:0,ml:0};
    months[k].n++;const e=data.days[d];if(e&&e.s==="i"){months[k].i++;months[k].ml+=mlOf(e)}
  }
  const mrows=Object.keys(months).sort().reverse().map(k=>{const m=months[k];return `<tr><td>${k}</td><td>${m.i}</td><td>${m.n-m.i}</td><td>${Math.round((m.n-m.i)/m.n*100)}%</td><td>${fl(m.ml/1000)} l</td></tr>`}).join("");
  const cost=data.profile.cost||0,av=q=>q[1]?fl(q[0]/q[1]):"–",best=Math.max(0,...ss);
  const wk=[],mon=addD(t,-((parse(t).getDay()+6)%7));
  for(let i=11;i>=0;i--){const ws=addD(mon,-7*i);let c=0,n=0;for(let k=0;k<7;k++){const d=addD(ws,k);if(d>t||d<firstDay())continue;n++;if(!(data.days[d]&&data.days[d].s==="i"))c++}wk.push([ws,c,n])}
  const chart=`<svg viewBox="0 0 300 110" width="100%" role="img" aria-label="Heti ivásmentes napok">`+wk.map((w,i)=>{const h=w[2]?w[1]/7*80:0;return `<rect class="cb" style="animation-delay:${i*40}ms" x="${i*25+4}" y="${90-h}" width="17" height="${Math.max(h,2)}" rx="4" fill="var(--ok)"/><text x="${i*25+12.5}" y="104" font-size="8" text-anchor="middle" fill="var(--mute)">${w[0].slice(5)}</text>`}).join("")+`</svg>`;
  const cur=t.slice(0,7),pk=addD(cur+"-01",-1).slice(0,7);let rk=pk;
  if(cmpMode==="drink"){const ks=[...new Set(Object.keys(data.days).filter(d=>data.days[d].s==="i").map(d=>d.slice(0,7)))].filter(k=>k<cur).sort();rk=ks.length?ks[ks.length-1]:null}
  const A=monthStat(cur),B=rk?monthStat(rk):null,dif=B?B.sp-A.sp:0;
  let allSp=0;for(const d in data.days)allSp+=data.days[d].cost||0;
  const cmpH=`<h2 style="margin-top:14px">Költés-összehasonlítás</h2>
  <select id="cmp"><option value="prev" ${cmpMode==="prev"?"selected":""}>Előző hónaphoz képest</option><option value="drink" ${cmpMode==="drink"?"selected":""}>Utolsó ivós hónaphoz képest</option></select>
  ${B&&B.n?`<div class="grid" style="margin-top:10px"><div><b>${ft(A.sp)}</b><span>${cur} (eddig)</span></div><div><b>${ft(B.sp)}</b><span>${rk}</span></div><div><b style="color:${dif>=0?"var(--ok)":"var(--bad)"}">${dif<0?"-":""}${ft(Math.abs(dif))}</b><span>${dif>=0?"megspórolt":"többletköltés"}${B.sp?" ("+Math.round(Math.abs(dif)/B.sp*100)+"%)":""}</span></div></div>`:'<p class="mute">Még nincs korábbi ivós hónap az összehasonlításhoz.</p>'}
  <p class="mute">A költés a napokhoz megadott összegekből számolódik. Összes rögzített költés: ${ft(allSp)}</p>`;
  const L=libStats(from,t),isA=store.mode==="alc";
  const rowsN=Object.entries(L.byN).sort((a,b)=>b[1].sp-a[1].sp||b[1].q-a[1].q).slice(0,8).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${fl(v.q)}</td><td>${ft(v.sp)}</td></tr>`).join("");
  const rowsT=Object.entries(L.byT).sort((a,b)=>b[1].q-a[1].q).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${fl(v.q)}</td><td>${fl(v.ml/1000)} l</td><td>${ft(v.sp)}</td></tr>`).join("");
  const avoidK=L.dd?L.kc/L.dd*sobr:0,avoidX=L.dd?(isA?L.g:L.caf)/L.dd*sobr:0;
  const libH=L.dd?`<h2 style="margin-top:14px">Italok szerint</h2><table><tr><th>Ital</th><th>Adag</th><th>Költés</th></tr>${rowsN}</table>
  <h2 style="margin-top:14px">Típusok szerint</h2><table><tr><th>Típus</th><th>Adag</th><th>Mennyiség</th><th>Költés</th></tr>${rowsT}</table>
  <p class="mute">Ingyen kapott (meghívott) adag: ${fl(L.free)} · fizetett adag: ${fl(Object.values(L.byT).reduce((a,v)=>a+v.q,0)-L.free)}</p>
  <h2 style="margin-top:14px">Egészség (becslés)</h2>
  <div class="grid"><div><b>${isA?fl(L.g)+" g":Math.round(L.caf)+" mg"}</b><span>${isA?"elfogyasztott alkohol":"koffein"}</span></div><div><b>${Math.round(L.kc)}</b><span>kcal (becsült)</span></div><div><b>${fl(avoidX)} ${isA?"g":"mg"}</b><span>elkerült ${isA?"alkohol":"koffein"}</span></div><div><b>${Math.round(avoidK)}</b><span>elkerült kcal</span></div></div>
  <p class="mute">Tájékoztató becslés a felvitt italok adataiból (tiszta alkohol: ml × % × 0,789; 7 kcal/g). Nem orvosi adat. Csak az Italok fülről kiválasztott tételeket számolja.</p>`:`<h2 style="margin-top:14px">Részletes statisztika</h2><p class="mute">Vidd fel az italaidat az Italok fülön, és rögzítéskor válaszd ki őket, hogy ital, típus és egészségi becslések is megjelenjenek.</p>`;
  const weekCard=`<h2 style="margin-top:14px">Heti összefoglaló</h2>`+weekHTML()+'<button class="main" id="shareW" style="margin-top:8px">Heti kártya megosztása</button>';
  let pn=0,pa=0,ps=0;for(let d=addD(t,-29);d<=t;d=addD(d,1)){if(d<firstDay())continue;pn++;const e=data.days[d];if(e&&e.s==="i"){pa+=adag(e);ps+=e.cost||0}}
  const oq=data.profile.oldQ||0,oc=data.profile.oldC||0,k365=pn?365/pn:0;
  const projH=(oq||oc)?`<h2 style="margin-top:14px">Egy évre vetítve</h2><div class="grid"><div><b>${fl(oq*52)}</b><span>adag a régi szokással</span></div><div><b>${fl(pa*k365)}</b><span>adag a mostani ütemben</span></div><div><b>${fl(oq*52-pa*k365)}</b><span>különbség (adag)</span></div><div><b>${ft(oc*52)}</b><span>költés a régi szokással</span></div><div><b>${ft(ps*k365)}</b><span>költés a mostani ütemben</span></div><div><b>${ft(oc*52-ps*k365)}</b><span>különbség (Ft / év)</span></div></div><p class="mute">Az utolsó 30 nap alapján, évre vetítve. Becslés.</p>`:"";
  const sNow=streak(),fs=C().facts||[];
  const tlH=`<h2 style="margin-top:14px">Mi történhet a testeddel?</h2>`+fs.map(([d,tx])=>`<div class="entry" style="opacity:${sNow>=d?1:.5}"><div><b>${d} nap${sNow>=d?" ✓":" (még "+(d-sNow)+")"}</b><small>${esc(tx)}</small></div></div>`).join("")+`<p class="mute">Általános tájékoztatás, nem orvosi tanács.${store.mode==="alc"?" Ha korábban nagy mennyiséget, naponta ittál, az abbahagyás elvonási tüneteket okozhat, ami veszélyes lehet: ilyenkor egyeztess orvossal.":""}</p>`;
  if(store.lite){
    $("stats").innerHTML=`<div class="grid" style="margin-top:12px"><div><b>${streak()}</b><span>jelenlegi széria</span></div><div><b>${Math.max(0,...ss)}</b><span>legjobb széria</span></div><div><b>${pct}%</b><span>ivásmentes arány</span></div><div><b>${sobr}</b><span>ivásmentes nap</span></div><div><b>${drank}</b><span>ivós nap</span></div><div><b>${A.sp?ft(A.sp):"–"}</b><span>költés e hónapban</span></div></div><p class="mute">Időszak: ${({30:"utolsó 30 nap",month:"ez a hónap",all:"teljes időszak"})[p]}</p><h2 style="margin-top:14px">Heti ivásmentes napok</h2>${chart}`;
    $("stats").innerHTML=tx($("stats").innerHTML);
    return;
  }
  $("stats").innerHTML=`
  <div class="grid" style="margin-top:12px">
    <div><b>${streak()}</b><span>jelenlegi széria</span></div>
    <div><b>${Math.max(0,...ss)}</b><span>leghosszabb széria</span></div>
    <div><b>${avg}</b><span>átlagos széria</span></div>
    <div><b>${sobr}</b><span>ivásmentes nap</span></div>
    <div><b>${drank}</b><span>ivós nap</span></div>
    <div><b>${pct}%</b><span>ivásmentes arány</span></div>
  </div>
  <p class="mute">${total} nap az időszakban: ${conf} megerősítve ivásmentesnek, ${unconf} nincs kitöltve (ezek a számolásban ivásmentesnek számítanak).</p>
  <h2 style="margin-top:14px">Mennyiség</h2>
  <div class="grid">
    <div><b>${fl(ml/1000)} l</b><span>összes ital</span></div>
    ${Object.entries(C().units).concat(data.units.map(u=>[u.id,[u.n]])).map(([k,v])=>`<div><b>${fl(cnt[k]||0)}</b><span>${v[0].toLowerCase()}</span></div>`).join("")}
    <div><b>${withQty?fl(ml/withQty/1000):"0"} l</b><span>átlag ivós napon</span></div>
    <div><b>${fl(maxMl/1000)} l</b><span>legtöbb egy napon</span></div>
    ${cost?`<div><b>${(sobr*cost).toLocaleString("hu-HU")} Ft</b><span>megspórolt</span></div>`:""}
  </div>
  <h2>Késztetés (0–10)</h2>
  <div class="grid"><div><b>${av([crI[0]+crN[0],crI[1]+crN[1]])}</b><span>átlag</span></div><div><b>${av(crI)}</b><span>ivós napokon</span></div><div><b>${av(crN)}</b><span>ivásmentes napokon</span></div></div>
  <p class="mute">Átvészelt késztetések (SOS): ${data.sos||0}. Hangulat átlag (1–5): ivós napokon ${av(moI)}, ivásmentes napokon ${av(moN)}.</p>
  ${weekCard}
  ${cmpH}
  ${isX()?libH.split('<h2 style="margin-top:14px">Egészség (becslés)</h2>')[0]:libH}
  ${projH}
  <h2 style="margin-top:14px">Helyzet-elemzés</h2>${ctxHTML()}
  <h2 style="margin-top:14px">Check-in összefüggések</h2>${chkHTML()}
  <h2 style="margin-top:14px">Követések összevetése</h2>${crossHTML()}
  ${tlH}
  <h2 style="margin-top:14px">Heti ivásmentes napok</h2>${chart}
  <h2 style="margin-top:14px">Jelvények</h2><div class="badges">${MS.map(m=>`<div class="badge ${best>=m?"on":""}"><b>${m}</b><span>nap</span></div>`).join("")}</div>
  <h2 style="margin-top:14px">Ivós napok a hét napjain</h2>${wdBars}
  <h2 style="margin-top:14px">Leggyakoribb italok</h2>${bars(what)}
  <h2 style="margin-top:14px">Leggyakoribb okok</h2>${bars(why)}
  <h2 style="margin-top:14px">Hónapok</h2>
  <table><tr><th>Hónap</th><th>Ivós</th><th>Ivásmentes</th><th>Arány</th><th>Ital</th></tr>${mrows}</table>`;
  $("stats").innerHTML=tx($("stats").innerHTML);
}
$("period").onchange=renderStats;

/* Profil */
function renderProf(){
  $("name").value=store.name;$("theme").value=store.theme;$("ptrk").textContent="Profilom – "+C().label;$("cost").value=data.profile.cost||"";$("limD").value=String(data.profile.limD||0);$("limQ").value=data.profile.limQ||"";$("alts").value=(data.profile.alts||[]).join("\n");$("sgn").value=data.profile.sgN||"";$("sga").value=data.profile.sgA||"";$("oldQ").value=data.profile.oldQ||"";$("oldC").value=data.profile.oldC||"";$("plans").value=(data.profile.plans||[]).join("\n");renderSnaps();renderTrk();renderPsum();renderProfX();$("pinst").textContent=store.pin?"PIN be van állítva.":"Nincs PIN beállítva.";
  $("goalSel").value=String(data.profile.goal);
  const n=Object.keys(data.days).length;
  $("psum").textContent="Követés kezdete: "+firstDay()+" · rögzített napok: "+n;
}
let nameT;$("name").oninput=()=>{store.name=$("name").value.trim();persist();renderTop();clearTimeout(nameT);nameT=setTimeout(()=>toast("Név elmentve"),700)};
$("goalSel").onchange=()=>{data.profile.goal=parseInt($("goalSel").value,10);persist();renderTop();toast("Cél elmentve")};
$("wipe").onclick=()=>{
  if(confirm("Biztosan törlöd az összes adatot?")&&confirm("Ez nem vonható vissza. Törlöd?")){
    store.t[store.mode]=mkT();norm();persist();sel=null;$("panel").classList.add("hidden");renderAll();toast("Minden adat törölve");
  }
};
$("export").onclick=async()=>{store.lastExport=todayS();persist();const payload=ckey?JSON.stringify(await encStr(JSON.stringify(store))):JSON.stringify(store,null,1);const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([payload],{type:"application/json"}));a.download="napok-"+todayS()+(ckey?"-titkositott":"")+".json";a.click();renderTop();toast("Fájl elmentve")};
$("import").onclick=()=>$("file").click();
$("file").onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=async()=>{try{let j=JSON.parse(r.result);if(j.enc){const pw=prompt("Add meg a fájl jelszavát:");if(!pw)return;j=JSON.parse((await decWith(j,pw)).text)}if(j.t){store=j;norm();persist();setMode(store.mode,true);toast("Adatok betöltve")}else if(j.days&&j.start){store.t[store.mode]=j;norm();persist();setMode(store.mode,true);toast("Adatok betöltve")}else alert("Hibás fájl.")}catch(x){alert("Hibás fájl vagy jelszó.")}};
  r.readAsText(f);
};

/* Lapok + dock */
const TABS=["home","add","prof"],PAGES=["home","add","prof","stats"];
let curT="home";
function showTab(t){
  closeSheet();curT=t;const mt=TABS.includes(t)?t:"prof";
  PAGES.forEach(k=>$("p-"+k).classList.toggle("hidden",k!==t));
  document.querySelectorAll(".dock button").forEach(b=>b.classList.toggle("on",b.dataset.t===mt));
  $("ind").style.transform="translateX("+TABS.indexOf(mt)*100+"%)";
  const pg=$("p-"+t);pg.classList.remove("enter");void pg.offsetWidth;pg.classList.add("enter");
  if(t==="home")renderHome();
  if(t==="add"){renderCal(true);renderEvents();renderYear();renderLog();renderChal();renderChk();askToday()}
  if(t==="stats")renderStats();
  if(t==="prof"){renderProf();renderLib()}
  $("app").scrollTo(0,0);
}
document.querySelectorAll(".dock button").forEach(b=>b.onclick=()=>showTab(b.dataset.t));

/* HUD + költség segédek */
let cmpMode="prev";
const ft=v=>Math.round(v).toLocaleString("hu-HU")+" Ft";
function monthStat(k){let sp=0,n=0;for(const d in data.days){if(d.slice(0,7)===k&&data.days[d].s==="i"){n++;sp+=data.days[d].cost||0}}return{sp,n}}
function renderWeek(){
  const t=todayS();let h="";
  for(let i=6;i>=0;i--){const d=addD(t,-i),e=data.days[d],c=e?(e.s==="i"?"bad":"ok"):(d>=data.start?"todo":"");
    h+=`<button class="${c}${d===t?" today":""}" data-d="${d}"><small>${WD[(parse(d).getDay()+6)%7]}</small>${parseInt(d.slice(8),10)}</button>`}
  $("week").innerHTML=h;
}
$("week").onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset.d;view={y:+d.slice(0,4),m:+d.slice(5,7)-1};openPanel(d);$("panel").scrollIntoView({behavior:"smooth",block:"center"})};
function renderChips(){
  const t=todayS(),cur=t.slice(0,7),ms=monthStat(cur);let sd=0;
  for(let d=cur+"-01";d<=t;d=addD(d,1))if(!(data.days[d]&&data.days[d].s==="i"))sd++;
  $("chips").innerHTML=`<div><b>${Math.max(0,...streaks())}</b><span>legjobb széria</span></div><div><b>${sd}</b><span>ivásmentes e hónapban</span></div><div><b>${ms.sp?ft(ms.sp):ms.n}</b><span>${ms.sp?"költés e hónapban":"ivós nap e hónapban"}</span></div>`;
}
$("stats").onchange=e=>{if(e.target.id==="cmp"){cmpMode=e.target.value;renderStats()}};
["gesturestart","gesturechange","gestureend"].forEach(v=>document.addEventListener(v,e=>e.preventDefault()));

/* Heti összegzés, keret, kockázat */
const adag=e=>e.items&&e.items.length?e.items.reduce((a,i)=>a+i.q,0):(e.qty||1);
function weekSum(ws){let dd=0,n=0,sp=0,ad=0,cr=[0,0];for(let k=0;k<7;k++){const d=addD(ws,k);if(d>todayS())break;n++;const e=data.days[d];if(e&&e.s==="i"){dd++;sp+=e.cost||0;ad+=adag(e)}if(e&&typeof e.crave==="number"){cr[0]+=e.crave;cr[1]++}}return{n,dd,sober:n-dd,sp,ad,cr}}
const monOf=()=>{const t=todayS();return addD(t,-((parse(t).getDay()+7-(store.ws===0?0:1))%7))};
function weekHTML(){
  const mon=monOf(),A=weekSum(mon),B=weekSum(addD(mon,-7));
  const dl=(a,b,f=x=>x)=>{const d=a-b;return d===0?"=":(d>0?"+":"")+f(d)};
  return `<div class="grid"><div><b>${A.sober}</b><span>ivásmentes nap (${dl(A.sober,B.sober)})</span></div><div><b>${A.dd}</b><span>ivós nap (${dl(A.dd,B.dd)})</span></div><div><b>${fl(A.ad)}</b><span>adag (${dl(A.ad,B.ad,fl)})</span></div></div><p class="mute">Költés: ${ft(A.sp)} (${dl(A.sp,B.sp,ft)}) · Késztetés átlag: ${A.cr[1]?fl(A.cr[0]/A.cr[1]):"–"}. A zárójeles érték az előző hét teljes értékéhez képest van.</p>`;
}
function renderWeekCard(){const el=$("weekc"),dw=new Date().getDay();if(dw===0||dw===1){el.innerHTML="<h2>Heti összefoglaló</h2>"+weekHTML();el.classList.remove("hidden")}else el.classList.add("hidden")}
function renderLimit(){
  const pr=data.profile,el=$("lim");
  if(!pr.limD&&!pr.limQ){el.classList.add("hidden");return}
  const W=weekSum(monOf());
  const row=(l,v,m)=>`<div class="mute">${l}: ${fl(v)} / ${m}</div><div class="prog"><div style="width:${Math.min(100,v/m*100)}%;${v>m?"background:var(--bad)":""}"></div></div>`;
  el.innerHTML="<h2>Heti keret</h2>"+(pr.limD?row("Ivós napok",W.dd,pr.limD):"")+(pr.limQ?row("Adagok",W.ad,pr.limQ):"");
  el.classList.remove("hidden");
}
function renderRisk(){
  const w=[0,0,0,0,0,0,0],why={};let n=0;
  for(const d in data.days){const e=data.days[d];if(e.s!=="i")continue;n++;w[(parse(d).getDay()+6)%7]++;if(e.why){const k=e.why.toLowerCase();why[k]=(why[k]||0)+1}}
  const el=$("risk");
  if(n<3){el.classList.add("hidden");return}
  const mx=Math.max(...w),wi=w.indexOf(mx),top=Object.entries(why).sort((a,b)=>b[1]-a[1])[0];
  const nm=["hétfő","kedd","szerda","csütörtök","péntek","szombat","vasárnap"],isT=(parse(todayS()).getDay()+6)%7===wi;
  el.innerHTML=`<h2>Kiváltó helyzetek</h2><p style="margin:0">${isT?"<b>Ma van a legkockázatosabb napod</b> ("+nm[wi]+"). Készülj fel, az SOS gomb kéznél van.":"A legkockázatosabb napod a <b>"+nm[wi]+"</b> ("+mx+" alkalom)."}${top?" Leggyakoribb ok: <b>"+esc(top[0])+"</b> ("+top[1]+"×).":""}</p>`;
  el.classList.remove("hidden");
}
function libStats(from,t){
  const r={byN:{},byT:{},g:0,caf:0,kc:0,dd:0,free:0};
  for(let d=from;d<=t;d=addD(d,1)){const e=data.days[d];if(!e||e.s!=="i"||!e.items||!e.items.length)continue;r.dd++;
    e.items.forEach(i=>{const ml=i.ml*i.q,sp=(i.p||0)*i.q;if(i.f)r.free+=i.q;
      const N=r.byN[i.n]=r.byN[i.n]||{q:0,sp:0,ml:0};N.q+=i.q;N.sp+=sp;N.ml+=ml;
      const T=r.byT[i.t]=r.byT[i.t]||{q:0,sp:0,ml:0};T.q+=i.q;T.sp+=sp;T.ml+=ml;
      if(store.mode==="alc"){r.g+=ml*(i.a||0)/100*0.789;r.kc+=itemKcal(i)}else{r.caf+=(i.a||0)*i.q;r.kc+=itemKcal(i)}})}
  return r;
}

/* Italok tára + napi tételek */
let editId=null,curItems=[];
const itemSum=a=>a.reduce((x,i)=>x+(i.p||0)*i.q,0);
function fillLib(){renderChips2();renderDb();$("lib").innerHTML='<option value="">Válassz italt…</option>'+data.lib.map(i=>`<option value="${i.id}">${esc(i.n)} (${i.ml} ml${i.p?", "+ft(i.p):""})</option>`).join("")}
function renderItems(){
  const ed=sel&&editable(sel);
  $("items").innerHTML=curItems.map((i,k)=>`<div class="entry"><div>${fl(i.q)}× <b>${esc(i.n)}</b><small>${i.ml} ml · ${i.f?"ingyen (meghívtak)":ft((i.p||0)*i.q)} · ${Math.round(itemKcal(i))} kcal</small></div><button class="mini danger" data-k="${k}" ${ed?"":"disabled"}>×</button></div>`).join("")+(curItems.length?`<p class="mute">Összesen: ${ft(itemSum(curItems))} · ${Math.round(curItems.reduce((a,i)=>a+itemKcal(i),0))} kcal${store.mode==="alc"?" · "+fl(curItems.reduce((a,i)=>a+i.ml*i.q*(i.a||0)/100*0.789,0))+" g alkohol":""}</p>`:"");
}
$("items").onclick=e=>{const k=e.target.dataset&&e.target.dataset.k;if(k!==undefined){curItems.splice(+k,1);renderItems();autoSave(true)}};
$("ladd").onclick=()=>{
  const i=data.lib.find(x=>x.id===$("lib").value),q=parseFloat($("lqty").value.replace(",","."));
  if(!i){alert("Válassz italt a tárból. Újat az Italok fülön tudsz felvenni.");return}
  if(!(q>0)){alert("Add meg a darabszámot.");return}
  const fr=$("lpay").value==="free";curItems.push({n:i.n,t:i.t,ml:i.ml,p:fr?0:i.p,a:i.a,k:i.k,q,f:fr?1:0});renderItems();autoSave(true);
};
function renderLib(){renderUnits();
  const c=C();$("libh").textContent="Italok – "+c.label;
  $("lt").innerHTML=c.types.map(t=>`<option>${t}</option>`).join("");
  $("lal").textContent=store.mode==="alc"?"Alkoholtartalom (%)":store.mode==="ene"?"Koffein (mg / adag)":"Egyéb érték (nem kötelező)";
  $("la").placeholder=store.mode==="alc"?"pl. 4,5":"pl. 160";
  $("llist").innerHTML=data.lib.length?data.lib.map(i=>`<div class="entry"><div><b>${esc(i.n)}</b><small>${esc(i.t)} · ${i.ml} ml · ${ft(i.p||0)}${i.a?" · "+fl(i.a)+(store.mode==="alc"?" %":" mg"):""}${i.k!=null?" · "+fl(i.k)+" kcal/100 ml":""}</small></div><div><button class="mini" data-e="${i.id}">Szerk.</button> <button class="mini danger" data-x="${i.id}">×</button></div></div>`).join(""):'<p class="mute">Még nincs ital felvéve.</p>';
}
function libReset(){editId=null;["ln","lm","lp","la","lk"].forEach(k=>$(k).value="");$("lsave").textContent="Hozzáadás";$("lcancel").classList.add("hidden")}
$("lsave").onclick=()=>{
  const n=$("ln").value.trim(),ml=parseFloat($("lm").value.replace(",",".")),p=parseInt($("lp").value.replace(/\D/g,""),10)||0,a=parseFloat($("la").value.replace(",","."))||0;
  if(!n||(!isX()&&!(ml>0))){alert("Add meg a nevet és a mennyiséget (ml).");return}
  const kk=parseFloat($("lk").value.replace(",","."));
  const o={id:editId||Date.now().toString(36),n,t:$("lt").value,ml:ml||0,p,a,k:kk>=0?kk:undefined};
  if(editId){const k=data.lib.findIndex(x=>x.id===editId);if(k>=0)data.lib[k]=o}else data.lib.push(o);
  libReset();persist();renderLib();fillLib();toast("Ital elmentve");
};
$("lcancel").onclick=libReset;
$("llist").onclick=e=>{
  const x=e.target.dataset&&e.target.dataset.x,ed=e.target.dataset&&e.target.dataset.e;
  if(x&&confirm("Törlöd ezt az italt a tárból? A korábbi bejegyzések megmaradnak.")){data.lib=data.lib.filter(i=>i.id!==x);persist();renderLib();fillLib();toast("Ital törölve")}
  if(ed){const i=data.lib.find(v=>v.id===ed);if(!i)return;editId=ed;$("ln").value=i.n;if(![...$("lt").options].some(o=>o.value===i.t))$("lt").add(new Option(i.t));$("lt").value=i.t;$("lm").value=String(i.ml);$("lp").value=i.p||"";$("la").value=i.a?String(i.a).replace(".",","):"";$("lk").value=i.k!=null?String(i.k):"";$("lsave").textContent="Mentés";$("lcancel").classList.remove("hidden");$("ln").scrollIntoView({behavior:"smooth",block:"center"})}
};
$("limD").onchange=()=>{data.profile.limD=parseInt($("limD").value,10)||0;persist();renderTop();toast("Keret elmentve")};
$("limQ").onchange=()=>{data.profile.limQ=parseInt($("limQ").value.replace(/\D/g,""),10)||0;persist();renderTop();renderProf();toast("Keret elmentve")};
$("alts").onchange=()=>{data.profile.alts=$("alts").value.split("\n").map(x=>x.trim()).filter(Boolean);persist();toast("Lista elmentve")};

/* SOS */
let sosT,sosB2,sosL=600;
function sosOpen(){
  $("plans2").innerHTML=(data.profile.plans||[]).length?'<p class="mute" style="margin:8px 0 4px">Ha–akkor tervek:</p>'+data.profile.plans.map(a=>`<p class="mute" style="margin:3px 0">• ${esc(a)}</p>`).join(""):"";
  $("alts2").innerHTML=(data.profile.alts||[]).map(a=>`<span class="chip">${esc(a)}</span>`).join("")||'<span class="mute">Adj meg ötleteket a Profilban.</span>';
  sosL=600;$("stm").textContent="10:00";
  const ph=["Belégzés","Tartsd bent","Kilégzés"];let pi=0;$("bt").textContent=ph[0];
  clearInterval(sosT);clearInterval(sosB2);
  sosB2=setInterval(()=>{pi=(pi+1)%3;$("bt").textContent=ph[pi]},4000);
  sosT=setInterval(()=>{sosL--;$("stm").textContent=pad(Math.floor(sosL/60))+":"+pad(sosL%60);if(sosL<=0){clearInterval(sosT);toast("Letelt a 10 perc, szép munka!")}},1000);
  $("sos").classList.remove("hidden");
}
function sosClose(){clearInterval(sosT);clearInterval(sosB2);$("sos").classList.add("hidden")}
$("sosB").onclick=sosOpen;$("sosX").onclick=sosClose;
$("sosDone").onclick=()=>{data.sos=(data.sos||0)+1;persist();sosClose();confetti();toast("Átvészelted! Összesen: "+data.sos);if(!$("p-stats").classList.contains("hidden"))renderStats()};

/* Alkalmak, cél, reflexió, mentések, megosztás */
const MODES=["alc","ene","cus"];


$("ep").onchange=()=>$("emw").classList.toggle("hidden",$("ep").value!=="max");
$("esave").onclick=()=>{
  const d=$("ed").value,n=$("en").value.trim(),isM=$("ep").value==="max",mx=isM?(parseInt($("em").value.replace(/\D/g,""),10)||0):0;
  if(!d||!n){alert("Add meg a dátumot és az esemény nevét.");return}
  if(isM&&!(mx>0)){alert("Add meg a maximális adagot.");return}
  data.events.push({id:Date.now().toString(36),d,n,max:mx});persist();$("en").value=$("em").value="";renderEvents();renderTop();toast("Alkalom elmentve");
};
function evRes(ev){if(ev.d>todayS())return"";const e=data.days[ev.d];if(!e)return" · nincs kitöltve";return (e.s==="i"?adag(e):0)<=ev.max?" · ✓ teljesítve":" · ✗ nem sikerült"}
function renderEvents(){
  $("ed").min=todayS();
  const L=data.events.slice().sort((a,b)=>b.d.localeCompare(a.d)).slice(0,8);
  $("elist").innerHTML=L.map(ev=>`<div class="entry"><div><b>${ev.d}</b> · ${esc(ev.n)}<small>Tervem: ${ev.max?"legfeljebb "+ev.max+" adag":W.pr(C()).toLowerCase()}${evRes(ev)}</small></div><button class="mini danger" data-x="${ev.id}">×</button></div>`).join("");
}
$("elist").onclick=e=>{const x=e.target.dataset&&e.target.dataset.x;if(x&&confirm("Törlöd az alkalmat?")){data.events=data.events.filter(v=>v.id!==x);persist();renderEvents();renderTop()}};
function renderEvtBanner(){
  const el=$("evt"),t=todayS(),y=addD(t,1),L=data.events.filter(e=>e.d===t||e.d===y);
  if(!L.length){el.classList.add("hidden");return}
  el.innerHTML="<h2>Közelgő alkalom</h2>"+L.map(e=>`<p style="margin:0 0 6px"><b>${e.d===t?"Ma":"Holnap"}:</b> ${esc(e.n)} · tervem: ${e.max?"legfeljebb "+e.max+" adag":W.pr(C()).toLowerCase()}</p>`).join("");
  el.classList.remove("hidden");
}
function renderSg(){
  const el=$("sg"),pr=data.profile;
  if(!pr.sgA){el.classList.add("hidden");return}
  const hd=`<h2>Megtakarítási cél${pr.sgN?": "+esc(pr.sgN):""}</h2>`;
  if(!pr.cost)el.innerHTML=hd+'<p class="mute" style="margin:0">Add meg a Profilban az átlagos napi költésedet, hogy számolni tudjam a megspórolt összeget.</p>';
  else{const sv=soberDays()*pr.cost,pc=Math.min(100,sv/pr.sgA*100);el.innerHTML=hd+`<div class="mute">${ft(sv)} / ${ft(pr.sgA)} (${Math.floor(pc)}%)</div><div class="prog"><div style="width:${pc}%"></div></div>${sv>=pr.sgA?"<b>Elérted a célt!</b>":""}`}
  el.classList.remove("hidden");
}
function renderRefl(){
  const el=$("reflc"),ks=Object.keys(data.days).filter(k=>data.days[k].refl||typeof data.days[k].mood==="number").sort().reverse().slice(0,10);
  if(!ks.length){el.innerHTML="<h2>Esti reflexiók</h2><p class=\"mute\">Még nincs bejegyzés. A napi szerkesztőben írhatsz reflexiót.</p>";el.classList.remove("hidden");return}
  el.innerHTML="<h2>Esti reflexiók</h2>"+ks.map(k=>{const e=data.days[k];return `<div class="entry"><div><b>${k}</b>${typeof e.mood==="number"?" · hangulat "+e.mood+"/5":""}<small>${esc(e.refl||"")}</small></div></div>`}).join("");
  el.classList.remove("hidden");
}
function renderBk(){
  const el=$("bk");let n=0;for(const k in store.t)n+=Object.keys(store.t[k].days).length;
  const le=store.lastExport,old=le?diff(todayS(),le):0;
  if((le&&old>=7)||(!le&&n>=3)){
    el.innerHTML=`<h2>Mentés fájlba</h2><p style="margin:0 0 8px">${le?"Utoljára "+old+" napja mentettél fájlba.":"Még nem mentettél fájlba."} A böngészőből az adatok elveszhetnek, ezért érdemes most menteni.</p><button class="main" id="bkB">Mentés most</button>`;
    el.classList.remove("hidden");
  }else el.classList.add("hidden");
}
$("bk").onclick=e=>{if(e.target.id==="bkB")$("export").onclick()};
function snaps(){try{return JSON.parse(localStorage.getItem("nodrink-snaps")||"[]")}catch(e){return[]}}
function snapNow(){
  if(LOCKED)return;
  const a=snaps(),t=todayS();if(a.length&&a[a.length-1].d===t)return;
  const add=x=>{a.push({d:t,s:x});while(a.length>7)a.shift();try{localStorage.setItem("nodrink-snaps",JSON.stringify(a))}catch(e){}};
  if(ckey)encStr(JSON.stringify(store)).then(add);else add(JSON.stringify(store));
}
function renderSnaps(){
  const a=snaps();
  $("snaps").innerHTML=a.length?a.map((v,i)=>`<div class="entry"><div><b>${v.d}</b><small>${Math.round((typeof v.s==="string"?v.s.length:JSON.stringify(v.s).length)/1024)} KB</small></div><button class="mini" data-r="${i}">Visszaállítás</button></div>`).reverse().join(""):'<p class="mute">Még nincs másolat.</p>';
}
$("snaps").onclick=async e=>{
  const r=e.target.dataset&&e.target.dataset.r;if(r===undefined)return;
  const v=snaps()[+r];if(!v||!confirm(v.d+" másolatának visszaállítása? A jelenlegi adatok felülíródnak."))return;
  try{
    const txt=typeof v.s==="string"?v.s:dec8(new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:b64Buf(v.s.i)},ckey,b64Buf(v.s.c))));
    store=JSON.parse(txt);norm();persist();setMode(store.mode,true);renderProf();toast("Visszaállítva: "+v.d);
  }catch(x){alert("A másolat nem olvasható.")}
};
[["sgn","sgN",0],["sga","sgA",1],["oldQ","oldQ",1],["oldC","oldC",1]].forEach(([id,k,n])=>$(id).onchange=()=>{data.profile[k]=n?(parseInt($(id).value.replace(/\D/g,""),10)||0):$(id).value.trim();persist();renderTop();toast("Elmentve")});
$("plans").onchange=()=>{data.profile.plans=$("plans").value.split("\n").map(x=>x.trim()).filter(Boolean);persist();toast("Tervek elmentve")};
$("icsB").onclick=()=>{
  const tm=($("icsT").value||"20:00").split(":"),d=todayS().replace(/-/g,"");
  const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//NoDrink//HU","BEGIN:VEVENT","UID:nodrink-"+Date.now()+"@nodrink","DTSTAMP:"+d+"T000000Z","DTSTART:"+d+"T"+pad(+tm[0])+pad(+tm[1])+"00","DURATION:PT10M","RRULE:FREQ=DAILY","SUMMARY:NoDrink – töltsd ki a mai napot","DESCRIPTION:Nyisd meg a NoDrink appot, és rögzítsd a mai napot.","URL:"+location.href,"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:NoDrink","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"];
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([L.join("\r\n")],{type:"text/calendar"}));a.download="nodrink-emlekezteto.ics";a.click();toast("Emlékeztető letöltve");
};
$("stats").onclick=e=>{if(e.target.id==="shareW")shareWeek()};
async function shareWeek(){
  const mon=monOf(),A=weekSum(mon),sv=streak();
  const txt="NoDrink – heti összefoglaló ("+C().label+")\nIvásmentes napok: "+A.sober+"/"+A.n+"\nSzéria: "+sv+" nap\nAdag: "+fl(A.ad)+" · Költés: "+ft(A.sp);
  const c=document.createElement("canvas");c.width=720;c.height=720;const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,720,720);g.addColorStop(0,"#1f5a45");g.addColorStop(1,"#5fbf97");x.fillStyle=g;x.fillRect(0,0,720,720);
  x.fillStyle="#fff";x.textAlign="center";
  x.font="bold 44px Georgia,serif";x.fillText("NoDrink",360,90);
  x.font="28px Georgia,serif";x.fillText("Heti összefoglaló – "+C().label,360,140);
  x.font="bold 220px Georgia,serif";x.fillText(String(sv),360,400);
  x.font="34px Georgia,serif";x.fillText("nap egymás után",360,452);
  x.font="30px Georgia,serif";x.fillText("Ivásmentes napok: "+A.sober+" / "+A.n,360,545);
  x.fillText("Adag: "+fl(A.ad)+"  ·  Költés: "+ft(A.sp),360,595);
  x.font="22px Georgia,serif";x.globalAlpha=.8;x.fillText(mon+" hete",360,665);
  c.toBlob(async b=>{
    const f=new File([b],"nodrink-hetikartya.png",{type:"image/png"});
    try{
      if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:txt});return}
      if(navigator.share){await navigator.share({text:txt});return}
    }catch(er){if(er&&er.name==="AbortError")return}
    const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=f.name;a.click();toast("Kártya letöltve");
  });
}

/* Egyszerű (light) nézet */
function applyLite(){
  document.body.classList.toggle("lite",!!store.lite);
  $("liteB").textContent=store.lite?"Teljes nézet":"Egyszerű nézet";
}
$("liteB").onclick=()=>{store.lite=!store.lite;persist();applyLite();showTab(curT);renderAll();toast(store.lite?"Egyszerű nézet bekapcsolva":"Teljes nézet bekapcsolva")};




/* Főoldal: testreszabható widgetek */
const stg=id=>{const e=$(id);return e&&!e.classList.contains("hidden")?e.innerHTML:null};
const stgCard=(id,t,em)=>{const h=stg(id);return `<div class="card wd">${h!==null?h:`<h2>${t}</h2><p class="mute">${em}</p>`}</div>`};
const tileW=(n,l)=>`<div class="card wd tile"><b>${n}</b><span>${l}</span></div>`;
const cardW=(t,b)=>`<div class="card wd"><h2>${t}</h2>${b}</div>`;
function monthDays(){const t=todayS();let sd=0,dd=0;for(let d=t.slice(0,8)+"01";d<=t;d=addD(d,1)){if(data.days[d]&&data.days[d].s==="i")dd++;else sd++}return{sd,dd}}
function weeklyChartHTML(){
  const t=todayS(),mon=monOf(),wk=[];
  for(let i=11;i>=0;i--){const ws=addD(mon,-7*i);let c=0,n=0;for(let k=0;k<7;k++){const d=addD(ws,k);if(d>t||d<firstDay())continue;n++;if(!(data.days[d]&&data.days[d].s==="i"))c++}wk.push([ws,c,n])}
  return `<svg viewBox="0 0 300 110" width="100%" role="img" aria-label="Heti ivásmentes napok">`+wk.map((w,i)=>{const h=w[2]?w[1]/7*80:0;return `<rect class="cb" style="animation-delay:${i*40}ms" x="${i*25+4}" y="${90-h}" width="17" height="${Math.max(h,2)}" rx="4" fill="var(--ok)"/><text x="${i*25+12.5}" y="104" font-size="8" text-anchor="middle" fill="var(--mute)">${w[0].slice(5)}</text>`}).join("")+`</svg>`;
}
const WID={
  streak:{t:"Ivásmentes napok (széria)"},
  week:{t:"Utolsó 7 nap",html:()=>`<div class="week wd">${$("week").innerHTML}</div>`},
  best:{t:"Legjobb széria",html:()=>tileW(Math.max(0,...streaks()),"nap – legjobb széria")},
  soberM:{t:"Ivásmentes napok e hónapban",html:()=>tileW(monthDays().sd,"ivásmentes nap e hónapban")},
  drinkM:{t:"Ivós napok e hónapban",html:()=>tileW(monthDays().dd,"ivós nap e hónapban")},
  pct:{t:"Ivásmentes arány (30 nap)",html:()=>{let n=0,k=0;for(let d=addD(todayS(),-29);d<=todayS();d=addD(d,1)){if(d<firstDay())continue;n++;if(data.days[d]&&data.days[d].s==="i")k++}return tileW((n?Math.round((n-k)/n*100):0)+"%","ivásmentes arány az elmúlt 30 napban")}},
  spendM:{t:"Költés e hónapban",html:()=>tileW(ft(monthStat(todayS().slice(0,7)).sp),"költés e hónapban")},
  saved:{t:"Megspórolt pénz",html:()=>data.profile.cost?tileW(ft(soberDays()*data.profile.cost),"megspórolt (becslés)"):cardW("Megspórolt pénz",'<p class="mute">Add meg az átlagos napi költést a Profilban.</p>')},
  chips:{t:"Gyorsmutatók",html:()=>`<div class="grid wd">${$("chips").innerHTML}</div>`},
  chart:{t:"Heti grafikon",html:()=>cardW("Heti ivásmentes napok",weeklyChartHTML())},
  weekSum:{t:"Heti összefoglaló",html:()=>cardW("Heti összefoglaló",weekHTML())},
  badges:{t:"Jelvények",html:()=>{const b=Math.max(0,...streaks());return cardW("Jelvények",`<div class="badges">${MS.map(m=>`<div class="badge ${b>=m?"on":""}"><b>${m}</b><span>nap</span></div>`).join("")}</div>`)}},
  lim:{t:"Heti keret",html:()=>stgCard("lim","Heti keret","Állíts be keretet a Profilban.")},
  risk:{t:"Kiváltó helyzetek",html:()=>stgCard("risk","Kiváltó helyzetek","Néhány rögzített ivás után jelenik meg.")},
  evt:{t:"Közelgő alkalmak",html:()=>stgCard("evt","Közelgő alkalmak","Nincs mára vagy holnapra tervezett alkalom.")},
  sg:{t:"Megtakarítási cél",html:()=>stgCard("sg","Megtakarítási cél","Állíts be célt a Profilban.")},
  craving:{t:"Késztetés átlag",html:()=>{let a=0,n=0;for(const d in data.days){const c=data.days[d].crave;if(typeof c==="number"){a+=c;n++}}return tileW(n?fl(a/n):"–","átlagos késztetés (0–10)")}},
  timeline:{t:"Mi történhet a testeddel?",html:()=>{const s0=streak(),f=C().facts||[],lt=[...f].reverse().find(x=>x[0]<=s0),nx=f.find(x=>x[0]>s0);return cardW("Mi történhet a testeddel?",(lt?`<p style="margin:0 0 8px"><b>${lt[0]} nap ✓</b><br>${esc(lt[1])}</p>`:"")+(nx?`<p class="mute" style="margin:0">Következő: ${nx[0]} nap (még ${nx[0]-s0}). ${esc(nx[1])}</p>`:"")+'<p class="mute">Általános tájékoztatás, nem orvosi tanács.</p>')}},
  today:{t:"Mai nap (gyors rögzítés)",html:()=>{const e=data.days[todayS()],c=C();return cardW("Mai nap",`<p class="mute" style="margin:0 0 10px">${!e?"Ma még nincs kitöltve":(e.s==="i"?"Ma rögzítetted: "+W.yes(c).toLowerCase():"Ma: "+W.no(c).toLowerCase()+" ✓")}</p><div class="row" style="margin-top:0"><button class="main" data-qno="1" style="flex:1">${W.no(c)}</button><button data-qyes="1" style="flex:1">${W.yes(c)}</button></div>`)}},
  all:{t:"Minden követés (szériák)",html:()=>cardW("Minden követés",`<div class="grid">${Object.keys(store.t).map(k=>`<div><b>${streakFor(store.t[k])}</b><span>${esc(trkLabel(k))}</span></div>`).join("")}</div>`)},
  cross:{t:"Követések összevetése",html:()=>cardW("Követések összevetése",crossHTML())},
  ctx:{t:"Helyzet-elemzés",html:()=>cardW("Helyzet-elemzés",ctxHTML())},
  chal:{t:"Kihívás",html:()=>cardW("Kihívás",chalHTML())},
  chk:{t:"Napi check-in",html:()=>{const k=data.chk[todayS()];return cardW("Napi check-in",k?`<p style="margin:0">${k.sl?"Alvás: "+k.sl+" óra<br>":""}${k.m1?"Hangulat reggel: "+k.m1+"/5<br>":""}${k.m2?"Hangulat este: "+k.m2+"/5<br>":""}${k.kept?"Terv betartva: "+({igen:"igen",reszben:"részben",nem:"nem"})[k.kept]:""}</p>`:'<p class="mute" style="margin:0">Ma még nincs check-in. Töltsd ki a Felvitel oldalon.</p>')}},
  heat:{t:"Havi hőtérkép",html:()=>{const t=todayS(),ym=t.slice(0,7),f=new Date(+ym.slice(0,4),+ym.slice(5,7)-1,1),n=new Date(f.getFullYear(),f.getMonth()+1,0).getDate(),off=(f.getDay()+6)%7;let h='<div class="mh">'+"<i></i>".repeat(off);for(let i=1;i<=n;i++){const d=ym+"-"+pad(i),e=data.days[d];h+=`<span class="${e?(e.s==="i"?"bad":"ok"):(d>t?"fut":"")}">${i}</span>`}return cardW("Havi hőtérkép",h+"</div>")}},
  cnt:{t:"Saját számlálók",html:()=>cardW("Saját számlálók",data.counters.length?data.counters.map(c=>`<div class="entry"><div>${esc(c.n)}</div><b>${Math.max(0,diff(todayS(),c.d))} nap</b></div>`).join(""):'<p class="mute" style="margin:0">Adj meg számlálót a Profilban.</p>')},
  sos:{t:"SOS gomb",html:()=>'<button class="sosb wd" data-sos="1">SOS – kívánásom van</button>'}
};
function renderHome(){
  data.home=(data.home||["streak"]).filter(id=>WID[id]);
  renderTop();
  $("stage").appendChild($("hero"));
  const hw=$("hw");hw.innerHTML="";
  data.home.forEach(id=>{if(id==="streak")hw.appendChild($("hero"));else hw.insertAdjacentHTML("beforeend",`<div class="wcell${data.hsize[id]==="s"?" s":""}">${tx(WID[id].html())}</div>`)});
  if(!data.home.length)hw.innerHTML='<div class="card wd" style="grid-column:span 2"><p class="mute" style="margin:0">Nincs megjelenített elem. A Testreszabás gombbal adhatsz hozzá statisztikákat.</p></div>';
  renderHEdit();
}
$("hw").onclick=e=>{
  const d=e.target.dataset||{};
  if(d.sos)sosOpen();chalAct(d);
  if(d.qno){const t=todayS();if(data.days[t]&&data.days[t].s==="i"&&!confirm("Ma már rögzítettél. Felülírod?"))return;uT=0;pushUndo();data.days[t]={s:"n"};persist();showUndo();flashDate=t;renderAll();toast("Rögzítve: "+W.no(C()).toLowerCase())}
  if(d.qyes){const t=todayS();uT=0;pushUndo();data.days[t]=Object.assign({},data.days[t]||{},{s:"i"});persist();showTab("add");const n=new Date();view={y:n.getFullYear(),m:n.getMonth()};selDays=[t];openPanel(t);$("panel").scrollIntoView({behavior:"smooth"})}
};
let hed=false;
$("hedB").onclick=()=>{hed=!hed;$("hedB").textContent=hed?"Kész":"Testreszabás";renderHEdit()};
const TPLS=[{n:"Minimál",ids:["streak"],sz:{}},{n:"Kiegyensúlyozott",ids:["streak","today","week","best","pct","chart"],sz:{best:"s",pct:"s"}},{n:"Részletes",ids:["streak","today","chips","week","weekSum","chart","risk","lim","sg","badges","timeline"],sz:{}}];
function renderHEdit(){
  const el=$("hedit");
  if(!hed){el.classList.add("hidden");return}
  const cur=data.home,all=TPLS.concat(store.tpls||[]);
  el.innerHTML='<h2>Főoldal testreszabása</h2><h2 style="font-size:15px;margin-top:6px">Sablonok</h2><div>'+all.map((t,i)=>`<span class="chip" data-tp="${i}" style="cursor:pointer">${esc(t.n)}${i>=TPLS.length?` <b data-tpx="${i-TPLS.length}">×</b>`:""}</span>`).join("")+'<span class="chip" data-tps="1" style="cursor:pointer;background:var(--okbg)">+ Jelenlegi mentése</span></div>'
  +'<h2 style="font-size:15px;margin-top:12px">Elemek</h2><p class="mute" style="margin:0 0 4px">Húzd a ≡ jelet, vagy használd a nyilakat.</p>'
  +(cur.length?cur.map((id,i)=>`<div class="entry" data-row="${i}"><div><span class="grip" data-g="${i}">≡</span> ${esc(WID[id].t)}</div><div>${id==="streak"?"":`<button class="mini" data-sz="${id}">${data.hsize[id]==="s"?"Kicsi":"Nagy"}</button> `}<button class="mini" data-up="${i}" ${i?"":"disabled"}>↑</button> <button class="mini" data-dn="${i}" ${i<cur.length-1?"":"disabled"}>↓</button> <button class="mini danger" data-rm="${i}">×</button></div></div>`).join(""):'<p class="mute">Nincs elem.</p>')
  +'<h2 style="font-size:15px;margin-top:12px">Hozzáadható</h2>'+Object.keys(WID).filter(k=>!cur.includes(k)).map(k=>`<div class="entry"><div>${esc(WID[k].t)}</div><button class="mini" data-add="${k}">+ Hozzáad</button></div>`).join("");
  el.classList.remove("hidden");
}
$("hedit").onclick=e=>{
  const d=e.target.dataset;if(!d)return;const a=data.home;
  if(d.tpx!==undefined){store.tpls.splice(+d.tpx,1);persist();renderHEdit();return}
  if(d.tp!==undefined){const t=TPLS.concat(store.tpls)[+d.tp];data.home=t.ids.filter(k=>WID[k]);data.hsize=Object.assign({},t.sz||{});toast("Sablon alkalmazva: "+t.n)}
  else if(d.tps){const n=prompt("Mi legyen a sablon neve?");if(!n||!n.trim())return;store.tpls.push({n:n.trim().slice(0,24),ids:a.slice(),sz:Object.assign({},data.hsize)});toast("Sablon elmentve")}
  else if(d.sz){data.hsize[d.sz]=data.hsize[d.sz]==="s"?"l":"s"}
  else if(d.up!==undefined){const i=+d.up;[a[i-1],a[i]]=[a[i],a[i-1]]}
  else if(d.dn!==undefined){const i=+d.dn;[a[i+1],a[i]]=[a[i],a[i+1]]}
  else if(d.rm!==undefined)a.splice(+d.rm,1);
  else if(d.add)a.push(d.add);
  else return;
  persist();renderHome();
};
let dragI=null;
$("hedit").addEventListener("pointerdown",e=>{const g=e.target.dataset&&e.target.dataset.g;if(g===undefined)return;dragI=+g;e.preventDefault()});
document.addEventListener("pointermove",e=>{
  if(dragI===null)return;
  const r=document.elementFromPoint(e.clientX,e.clientY),row=r&&r.closest&&r.closest("[data-row]");if(!row)return;
  const j=+row.dataset.row;
  if(j!==dragI){const a=data.home,[x]=a.splice(dragI,1);a.splice(j,0,x);dragI=j;renderHEdit()}
});
document.addEventListener("pointerup",()=>{if(dragI!==null){dragI=null;persist();renderHome()}});

$("statsBack").onclick=()=>showTab("prof");

/* Visszavonás, évnézet, keresés, gyorsválasztók */
let undoSt=[],uT=0,undoTT;
function pushUndo(){if(Date.now()-uT<4000)return;uT=Date.now();undoSt.push(JSON.stringify({m:store.mode,d:data.days,s:data.start}));if(undoSt.length>20)undoSt.shift()}
function showUndo(){$("undoT").classList.add("show");clearTimeout(undoTT);undoTT=setTimeout(()=>$("undoT").classList.remove("show"),6000)}
$("undoB").onclick=()=>{
  const v=undoSt.pop();if(!v)return;const o=JSON.parse(v);
  if(o.m!==store.mode)setMode(o.m,true);
  data.days=o.d;data.start=o.s;persist();uT=0;$("undoT").classList.remove("show");
  if(sel)openPanel(sel);renderAll();toast("Visszavonva");
};
$("qsel").onclick=e=>{
  const q=e.target.dataset&&e.target.dataset.q;if(!q)return;
  const t=todayS(),L=[];
  for(let d=monthStart();d<=t;d=addD(d,1)){const dw=parse(d).getDay();
    if((q==="3"&&diff(t,d)<3)||(q==="wk"&&d>=monOf())||(q==="we"&&(dw===0||dw===6))||q==="mo")L.push(d)}
  if(!L.length){toast("Nincs ilyen nap");return}
  selDays=L;openPanel(L[L.length-1]);
};
let oy=new Date().getFullYear();
function renderYear(){
  $("oyl").textContent=oy;
  let h="";
  for(let m=0;m<12;m++){
    const n=new Date(oy,m+1,0).getDate();
    h+=`<div class="yr"><span>${MN[m].slice(0,3)}</span><div class="yc">`;
    for(let d=1;d<=31;d++){
      if(d>n){h+='<i></i>';continue}
      const k=oy+"-"+pad(m+1)+"-"+pad(d),e=data.days[k];
      h+=`<button class="ycell ${e?(e.s==="i"?"bad":"ok"):""}" data-d="${k}" aria-label="${k}"></button>`;
    }
    h+="</div></div>";
  }
  $("oyh").innerHTML=h;
}
$("oyp").onclick=()=>{oy--;renderYear()};
$("oyn").onclick=()=>{oy++;renderYear()};
$("oyh").onclick=e=>{const d=e.target.dataset&&e.target.dataset.d;if(!d)return;view={y:+d.slice(0,4),m:+d.slice(5,7)-1};selDays=[d];openPanel(d);$("cal").scrollIntoView({behavior:"smooth",block:"center"})};
function renderLog(){
  const q=($("lq").value||"").trim().toLowerCase(),f=$("lf").value,c=C();
  const L=Object.keys(data.days).sort().reverse().filter(d=>{
    const e=data.days[d];if(f&&e.s!==f)return false;
    if(!q)return true;
    return [e.what,e.why,e.refl,e.note].concat((e.items||[]).map(i=>i.n)).join(" ").toLowerCase().includes(q);
  }).slice(0,30);
  $("lres").innerHTML=L.length?L.map(d=>{const e=data.days[d];return `<div class="entry" data-d="${d}" style="cursor:pointer"><div><b>${d}</b> · ${e.s==="i"?W.yes(c):W.no(c)}<small>${esc([e.what,e.why,e.refl].filter(Boolean).join(" · "))}</small></div></div>`}).join(""):'<p class="mute">Nincs találat.</p>';
}
$("lq").oninput=renderLog;$("lf").onchange=renderLog;
$("lres").onclick=e=>{const r=e.target.closest&&e.target.closest("[data-d]");if(!r)return;const d=r.dataset.d;view={y:+d.slice(0,4),m:+d.slice(5,7)-1};selDays=[d];openPanel(d);$("cal").scrollIntoView({behavior:"smooth",block:"center"})};

/* Követések kezelése, profil összegzés */
function renderTrk(){
  $("kind").innerHTML='<option value="">Válassz…</option>'+Object.entries(KINDS).map(([k,v])=>`<option value="${k}">${k==="own"?"Saját név megadása…":esc(v.name)}</option>`).join("");
  $("trklist").innerHTML=Object.keys(store.t).map(k=>{const base=!!CFG[k];return `<div class="entry"><div><b>${esc(trkLabel(k))}</b><small>${base?"alap követés":"saját követés"}</small></div>${base?"":`<div><button class="mini" data-rn="${k}">Átnevez</button> <button class="mini danger" data-rm="${k}">×</button></div>`}</div>`}).join("");
}
$("kind").onchange=()=>$("kname").classList.toggle("hidden",$("kind").value!=="own");
$("kadd").onclick=()=>{
  if(Object.keys(store.t).filter(k=>!CFG[k]).length>=10){alert("Legfeljebb 10 további követés vehető fel.");return}
  const kd=$("kind").value;if(!kd){alert("Válassz egy követést a listából.");return}
  const nm=$("kname").value.trim();if(kd==="own"&&!nm){alert("Add meg a követés nevét.");return}
  const key="x"+(++store.xn),T=mkT();T.kind=kd;if(kd==="own")T.name=nm;store.t[key]=T;
  norm();persist();$("kname").value="";$("kind").value="";$("kname").classList.add("hidden");
  setMode(key);renderTrk();toast("Követés hozzáadva");
};
$("trklist").onclick=e=>{
  const d=e.target.dataset||{};
  if(d.rm&&confirm("Törlöd ezt a követést és minden adatát? Előtte érdemes fájlba menteni.")){
    delete store.t[d.rm];const was=store.mode===d.rm;norm();persist();setMode(was?"alc":store.mode,true);renderTrk();toast("Követés törölve");
  }
  if(d.rn){const T=store.t[d.rn],n=prompt("Új név:",xCfg(T).label);if(n&&n.trim()){T.name=n.trim().slice(0,24);persist();renderMsw();renderTrk();applyWording();renderAll()}}
};
function renderPsum(){
  const c=C();let n=0;for(const k in store.t)n+=Object.keys(store.t[k].days).length;
  $("psum2").innerHTML=`<h2>${store.name?esc(store.name):"Üdv!"}</h2><div class="grid"><div><b>${streak()}</b><span>nap – ${esc(c.label)}</span></div><div><b>${n}</b><span>rögzített nap</span></div><div><b>${Object.keys(store.t).length}</b><span>követés</span></div></div>`;
}

/* Helyzet, check-in, kihívás, összevetés */
const topK=o=>Object.entries(o).sort((a,b)=>b[1]-a[1])[0];
function ctxHTML(){
  const tp={},pl={},co={};
  for(const d in data.days){const e=data.days[d];if(e.s!=="i")continue;[[tp,e.tp],[pl,e.pl],[co,e.co]].forEach(([o,v])=>{if(v)o[v]=(o[v]||0)+1})}
  const t=topK(tp),p=topK(pl),q=topK(co);
  if(!t&&!p&&!q)return'<p class="mute">Rögzítéskor add meg a napszakot, helyet és társaságot, és itt megjelenik az elemzés.</p>';
  return `<p style="margin:0 0 6px">${t?`Napszak: <b>${t[0]}</b> (${t[1]}×)<br>`:""}${p?`Hely: <b>${p[0]}</b> (${p[1]}×)<br>`:""}${q?`Társaság: <b>${q[0]}</b> (${q[1]}×)`:""}</p>`+(t&&p?`<p class="mute" style="margin:0">Leggyakoribb kombináció: ${t[0]} · ${p[0]}${q?" · "+q[0]:""}.</p>`:"");
}
function streakFor(T){const ks=Object.keys(T.days).filter(k=>T.days[k].s==="i"&&!T.days[k].joker).sort(),t=todayS();return ks.length?diff(t,ks[ks.length-1]):diff(t,T.start)+1}
function crossHTML(){
  const A=new Set(Object.keys(data.days).filter(d=>data.days[d].s==="i"));
  if(A.size<3)return'<p class="mute">Legalább 3 rögzített alkalom után jelenik meg.</p>';
  let h="";
  for(const k in store.t){
    if(k===store.mode)continue;
    const T=store.t[k],B=new Set(Object.keys(T.days).filter(d=>T.days[d].s==="i"));
    if(B.size<3)continue;
    let both=0;A.forEach(d=>{if(B.has(d))both++});
    h+=`<p style="margin:0 0 6px">${esc(trkLabel(store.mode))} napokon <b>${esc(trkLabel(k))}</b>: ${Math.round(both/A.size*100)}% (általában: ${Math.round(B.size/(Object.keys(T.days).length||1)*100)}%)</p>`;
  }
  return h||'<p class="mute">Még nincs elég adat a többi követésből.</p>';
}
function chkHTML(){
  const a=[0,0],b=[0,0],kp=[0,0];let n=0;
  for(const d in data.chk){const k=data.chk[d],e=data.days[d];n++;if(k.sl&&e){const q=e.s==="i"?a:b;q[0]+=+k.sl;q[1]++}if(k.pl==="0"&&e){kp[1]++;if(e.s!=="i")kp[0]++}}
  if(!n)return'<p class="mute">A check-in kitöltése után itt jelennek meg az összefüggések.</p>';
  const av=q=>q[1]?fl(q[0]/q[1]):"–";
  return `<div class="grid"><div><b>${av(a)}</b><span>alvás (óra): ivós napokon</span></div><div><b>${av(b)}</b><span>alvás (óra): ivásmentes napokon</span></div><div><b>${kp[1]?Math.round(kp[0]/kp[1]*100)+"%":"–"}</b><span>a „nem” terv betartása</span></div></div>`;
}
let chkTab=new Date().getHours()<15?"am":"pm";
function renderChk(){
  const c=data.chk[todayS()]||{},cc=C();
  const opt=(a,sel)=>a.map(([v,l])=>`<option value="${v}" ${String(sel)===v?"selected":""}>${l}</option>`).join("");
  const mood=[["","–"],["1","1 – nagyon rossz"],["2","2 – rossz"],["3","3 – közepes"],["4","4 – jó"],["5","5 – nagyon jó"]];
  const am=`<label>Hány órát aludtál?</label><select data-f="sl">${opt([["","–"]].concat([4,5,6,7,8,9,10].map(x=>[String(x),x+(x===10?"+":"")+" óra"])),c.sl||"")}</select><label>Hangulat reggel</label><select data-f="m1">${opt(mood,c.m1||"")}</select><label>Mai terv</label><select data-f="pl">${opt([["","–"],["0",W.pr(cc)],["max","Legfeljebb pár adag"],["?","Még nem tudom"]],c.pl||"")}</select>`;
  const pm=`<label>Betartottad a tervet?</label><select data-f="kept">${opt([["","–"],["igen","Igen"],["reszben","Részben"],["nem","Nem"]],c.kept||"")}</select><label>Hangulat este</label><select data-f="m2">${opt(mood,c.m2||"")}</select><label>Mi ment jól ma?</label><input data-f="gd" value="${esc(c.gd||"")}" autocomplete="off">`;
  $("chkc").innerHTML=`<h2>Napi check-in</h2><div class="seg"><button data-t="am" class="${chkTab==="am"?"on n":""}">Reggel</button><button data-t="pm" class="${chkTab==="pm"?"on n":""}">Este</button></div>${chkTab==="am"?am:pm}`;
}
$("chkc").onclick=e=>{const t=e.target.dataset&&e.target.dataset.t;if(t){chkTab=t;renderChk()}};
$("chkc").onchange=e=>{const f=e.target.dataset&&e.target.dataset.f;if(!f)return;const t=todayS();data.chk[t]=data.chk[t]||{};data.chk[t][f]=e.target.value;persist();toast("Check-in mentve")};
const TASKS=["Igyál ma legalább 2 liter vizet","Sétálj 20 percet","Írj le 3 dolgot, amiért hálás vagy","Aludj el éjfél előtt","Főzz magadnak valami egészségeset","Beszélgess valakivel 10 percet","Csinálj 10 perc nyújtást","Takaríts ki egy fiókot","Hallgass végig egy új zenét","Menj ki a friss levegőre 15 percre","Írj egy üzenetet egy barátodnak","Készíts tervet a holnapi napra","Vegyél egy hosszú zuhanyt","Olvass 15 percet","Csinálj 20 guggolást","Próbálj ki egy új teát","Fényképezz le valami szépet","Szervezz egy programot a hétvégére","Légzőgyakorlat: 5 perc","Mondj nemet valamire, ami nem tesz jót","Hívj fel valakit, akire számíthatsz"];
function chalInfo(){
  const c=data.chal;if(!c)return null;
  const t=todayS();let ok=0,fail=null;
  for(let i=0;i<c.len;i++){const d=addD(c.start,i);if(d>t)break;const e=data.days[d];if(e&&e.s==="i"&&!e.joker){fail=d;break}ok++}
  const di=diff(t,c.start);
  return{c,ok,fail,day:Math.min(c.len,di+1),done:!fail&&ok>=c.len,task:TASKS[(di+(c.seed||0))%TASKS.length],tdone:!!(c.done&&c.done[t])};
}
function chalHTML(){
  const i=chalInfo(),st=`<div class="row" style="margin-top:8px"><button data-cl="7">7 nap</button><button data-cl="30">30 nap</button><button data-cl="100">100 nap</button></div>`;
  if(!i)return'<p class="mute" style="margin:0 0 4px">Válassz egy kihívást: minden napra kapsz egy apró feladatot.</p>'+st;
  if(i.fail)return`<p style="margin:0">A kihívás megszakadt ezen a napon: ${i.fail}. Indíthatsz újat.</p>`+st;
  if(i.done)return`<p style="margin:0"><b>Teljesítetted a ${i.c.len} napos kihívást!</b></p>`+st;
  return`<div class="mute">${i.day}. nap / ${i.c.len}</div><div class="prog"><div style="width:${i.day/i.c.len*100}%"></div></div><p style="margin:0 0 8px"><b>Mai feladat:</b> ${esc(i.task)}</p><div class="row" style="margin-top:0"><button class="${i.tdone?"main":""}" data-cd="1" style="flex:1">${i.tdone?"Kész ✓":"Megcsináltam"}</button><button class="danger" data-cx="1">Megszakítom</button></div>`;
}
function renderChal(){$("chalc").innerHTML="<h2>Kihívás</h2>"+chalHTML()}
function chalAct(d){
  const t=todayS();
  if(d.cl){data.chal={len:+d.cl,start:t,seed:Math.floor(Math.random()*TASKS.length),done:{}};persist();renderAll();toast("Kihívás elindult")}
  else if(d.cd&&data.chal){data.chal.done=data.chal.done||{};data.chal.done[t]=!data.chal.done[t];persist();renderAll()}
  else if(d.cx&&confirm("Megszakítod a kihívást?")){data.chal=null;persist();renderAll()}
}
$("chalc").onclick=e=>chalAct(e.target.dataset||{});
function chalCheck(){const i=chalInfo();if(i&&i.done&&!data.chal.fin){data.chal.fin=true;persist();confetti();toast("Kihívás teljesítve!")}}

/* Beépített adatbázis (becsült átlagárak, betétdíjjal) */
function itemKcal(i){return i.k!=null?i.ml*i.q*i.k/100:(store.mode==="alc"?i.ml*i.q*(i.a||0)/100*0.789*7:i.ml*i.q*0.45)}
function dbItem(r,mlx,q){const ml=mlx>0?mlx:r[2],f=ml/r[2],A=store.mode==="alc";return{n:r[0],t:r[1],ml,p:Math.round(r[5]*f),a:A?r[3]:Math.round(r[3]*ml/100),k:r[4],q,f:0}}
function renderDb(){
  const dbx=store.mode==="alc"?DBA:store.mode==="ene"?DBE:[];
  $("dbd").classList.toggle("hidden",!dbx.length);
  if(!dbx.length)return;
  const q=($("dbq").value||"").trim().toLowerCase(),A=store.mode==="alc";
  $("dbl").innerHTML=dbx.map((r,i)=>[r,i]).filter(([r])=>!q||r[0].toLowerCase().includes(q)).slice(0,12).map(([r,i])=>`<div class="entry"><div><b>${esc(r[0])}</b><small>${r[2]} ml · ${A?fl(r[3])+" %":fl(r[3]*r[2]/100)+" mg koffein"} · ${fl(r[2]*r[4]/100)} kcal · ~${ft(r[5])}${r[6]?" (benne "+r[6]+" Ft betét)":""}</small></div><div><button class="mini" data-dba="${i}">+ Hozzáad</button> <button class="mini" data-dbt="${i}">Tárba</button></div></div>`).join("")||'<p class="mute">Nincs találat.</p>';
}
$("dbq").oninput=renderDb;
$("dbl").onclick=e=>{
  const d=e.target.dataset||{},dbx=store.mode==="alc"?DBA:DBE;
  if(d.dba!==undefined){
    if(!sel||!editable(sel)){toast("Előbb válassz szerkeszthető napot");return}
    const q=parseFloat($("lqty").value.replace(",","."));if(!(q>0)){alert("Add meg a darabszámot.");return}
    const it=dbItem(dbx[+d.dba],parseFloat($("dbm").value.replace(",",".")),q);
    if($("lpay").value==="free"){it.p=0;it.f=1}
    curItems.push(it);renderItems();autoSave(true);
  }
  if(d.dbt!==undefined){const it=dbItem(dbx[+d.dbt],0,1);data.lib.push({id:Date.now().toString(36),n:it.n,t:it.t,ml:it.ml,p:it.p,a:it.a,k:it.k});persist();fillLib();renderLib();toast("Ital elmentve a tárba")}
};

/* Egyéni mértékegység, gyors tételek, számlálók, szín */
const unitMl=u=>ML[u]!==undefined?ML[u]:((data.units.find(x=>x.id===u)||{}).ml||0);
function renderUnits(){$("ulist").innerHTML=data.units.map((u,i)=>`<div class="entry"><div><b>${esc(u.n)}</b><small>${u.ml} ml</small></div><button class="mini danger" data-x="${i}">×</button></div>`).join("")}
$("uadd").onclick=()=>{const n=$("un").value.trim(),ml=parseFloat($("um").value.replace(",","."));if(!n||!(ml>0)){alert("Add meg a nevet és az ml értéket.");return}data.units.push({id:"u"+Date.now().toString(36),n,ml});persist();$("un").value=$("um").value="";fillForm();renderUnits();toast("Mértékegység hozzáadva")};
$("ulist").onclick=e=>{const x=e.target.dataset&&e.target.dataset.x;if(x!==undefined&&confirm("Törlöd a mértékegységet? A régi bejegyzések mennyisége megmarad, de a literszám nem számolódik.")){data.units.splice(+x,1);persist();fillForm();renderUnits()}};
function renderChips2(){$("chips2").innerHTML=data.lib.slice(0,8).map(i=>`<span class="chip" data-a1="${i.id}" style="cursor:pointer">＋ ${esc(i.n)}</span>`).join("")}
$("chips2").onclick=e=>{const i=data.lib.find(x=>x.id===(e.target.dataset&&e.target.dataset.a1));if(!i)return;const fr=$("lpay").value==="free";curItems.push({n:i.n,t:i.t,ml:i.ml,p:fr?0:i.p,a:i.a,k:i.k,q:1,f:fr?1:0});renderItems();autoSave(true)};
function renderCnt(){$("cnl").innerHTML=data.counters.map((c,i)=>`<div class="entry"><div><b>${esc(c.n)}</b><small>${c.d}</small></div><button class="mini danger" data-x="${i}">×</button></div>`).join("")}
$("cnadd").onclick=()=>{const n=$("cnn").value.trim(),d=$("cnd").value;if(!n||!d){alert("Add meg a feliratot és a dátumot.");return}data.counters.push({n,d});persist();$("cnn").value="";renderCnt();toast("Számláló hozzáadva")};
$("cnl").onclick=e=>{const x=e.target.dataset&&e.target.dataset.x;if(x!==undefined){data.counters.splice(+x,1);persist();renderCnt()}};
$("tcol").onchange=()=>{data.color=$("tcol").value||undefined;persist();document.body.dataset.m=palOf(store.mode);toast("Szín elmentve")};

/* Megjelenés, nyelv, titkosítás beállítások */
function applyA11y(){REDUCED=!!store.rm||matchMedia("(prefers-reduced-motion: reduce)").matches;$("app").style.zoom=store.fs||1;document.body.classList.toggle("hc",!!store.hc);document.body.classList.toggle("rm",!!store.rm)}
function renderProfX(){
  $("introT").checked=store.intro!==false;$("skelT").checked=store.skel!==false;$("lang").value=store.lang||"hu";$("fsz").value=String(store.fs||1);$("hc").checked=!!store.hc;$("rmo").checked=!!store.rm;
  $("tcol").value=data.color||"";renderCnt();
  $("est").textContent=ckey?"A titkosítás be van kapcsolva.":"A titkosítás ki van kapcsolva.";$("eOff").classList.toggle("hidden",!ckey);
}
$("fsz").onchange=()=>{store.fs=parseFloat($("fsz").value)||1;persist();applyA11y()};
$("hc").onchange=()=>{store.hc=$("hc").checked;persist();applyA11y()};
$("rmo").onchange=()=>{store.rm=$("rmo").checked;persist();applyA11y()};
$("lang").onchange=()=>{store.lang=$("lang").value;persist();setMode(store.mode,true);renderProf();applyLang()};
function applyLang(){document.documentElement.lang=E()?"en":"hu";trAll()}
$("eOn").onclick=async()=>{
  const pw=$("epw").value;
  if(pw.length<6){alert("A jelszó legalább 6 karakter legyen.");return}
  if(!(window.crypto&&crypto.subtle)){alert("Ez a böngésző nem támogatja a titkosítást.");return}
  if(!confirm("Bekapcsolod a titkosítást? Elfelejtett jelszóval az adatok nem állíthatók vissza."))return;
  csalt=crypto.getRandomValues(new Uint8Array(16));ckey=await deriveKey(pw,csalt);
  try{localStorage.removeItem("nodrink-snaps")}catch(e){}
  persist();await encP;snapNow();$("epw").value="";renderProf();toast("Titkosítás bekapcsolva");
};
$("eOff").onclick=()=>{
  if(!ckey||!confirm("Kikapcsolod a titkosítást? Az adatok újra titkosítatlanul tárolódnak."))return;
  ckey=null;csalt=null;try{localStorage.removeItem("nodrink-snaps")}catch(e){}persist();snapNow();renderProf();toast("Titkosítás kikapcsolva");
};
$("dgo").onclick=async()=>{
  try{const r=await decWith(ENC,$("dpw").value);store=JSON.parse(r.text);ckey=r.key;csalt=r.salt;LOCKED=false;ENC=null;norm();persist();snapNow();$("dec").classList.add("hidden");$("dpw").value="";$("derr").textContent="";boot();skelFlash(600)}
  catch(e){$("derr").textContent="Hibás jelszó."}
};
$("dpw").onkeydown=e=>{if(e.key==="Enter")$("dgo").onclick()};

/* Riport */
function dl(text,type,name){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click()}
function rptRows(){
  const v=$("rper").value,t=todayS();let a=firstDay(),b=t;
  if(v==="m0")a=monthStart();else if(v==="m1"){b=addD(monthStart(),-1);a=b.slice(0,8)+"01"}else if(v==="d90")a=addD(t,-89);
  if(a<firstDay())a=firstDay();
  const R=[];for(let d=a;d<=b;d=addD(d,1))R.push({d,e:data.days[d]||{}});
  return R;
}
const rptDet=e=>e.items&&e.items.length?e.items.map(i=>fl(i.q)+"× "+i.n).join(", "):(e.what?e.what+(e.qty?" ("+fl(e.qty)+" "+(e.unit||"")+")":""):"");
$("rCsv").onclick=()=>{
  const c=C(),q=v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"';
  const H=["Dátum","Állapot","Tétel","Költség (Ft)","Ok","Késztetés","Hangulat","Napszak","Hely","Társaság","Joker","Reflexió","Megjegyzés"];
  const L=[H.map(q).join(";")].concat(rptRows().map(({d,e})=>[d,e.s?(e.s==="i"?W.yes(c):W.no(c)):"nincs adat",rptDet(e),e.cost||"",e.why||"",typeof e.crave==="number"?e.crave:"",typeof e.mood==="number"?e.mood:"",e.tp||"",e.pl||"",e.co||"",e.joker?"igen":"",e.refl||"",e.note||""].map(q).join(";")));
  dl("\ufeff"+L.join("\r\n"),"text/csv;charset=utf-8","nodrink-riport-"+todayS()+".csv");toast("CSV letöltve");
};
$("rPdf").onclick=()=>{
  const c=C(),R=rptRows();let dd=0,sp=0;R.forEach(({e})=>{if(e.s==="i"){dd++;sp+=e.cost||0}});
  const rows=R.map(({d,e})=>`<tr><td>${d}</td><td>${e.s?(e.s==="i"?esc(W.yes(c)):esc(W.no(c))):"–"}</td><td>${esc(rptDet(e))}</td><td>${e.cost?ft(e.cost):""}</td><td>${esc(e.why||"")}</td></tr>`).join("");
  const html=`<html><head><meta charset="utf-8"><title>NoDrink riport</title><style>body{font:12px Georgia,serif;margin:20px;color:#111}h1{font-size:20px;margin:0 0 4px}table{border-collapse:collapse;width:100%;margin-top:12px}td,th{border:1px solid #bbb;padding:4px 6px;text-align:left}th{background:#eee}</style></head><body><h1>NoDrink riport – ${esc(c.label)}</h1><p>Időszak: ${R.length?R[0].d+" – "+R[R.length-1].d:"–"} · Napok: ${R.length} · Amikor volt: ${dd} · Amikor nem volt: ${R.length-dd} · Költés: ${ft(sp)} · Széria: ${streak()} nap</p><table><tr><th>Dátum</th><th>Állapot</th><th>Tétel</th><th>Költség</th><th>Ok</th></tr>${rows}</table></body></html>`;
  const f=document.createElement("iframe");f.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0";document.body.appendChild(f);
  const w=f.contentWindow;w.document.open();w.document.write(html);w.document.close();
  setTimeout(()=>{w.focus();w.print();setTimeout(()=>f.remove(),3000)},300);
};

/* Átvitel kóddal */
const bufB64=u=>{let b="";u.forEach(x=>b+=String.fromCharCode(x));return btoa(b)};
const b64Buf=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const enc8=x=>new TextEncoder().encode(x),dec8=b=>new TextDecoder().decode(b);
async function deriveKey(pw,salt){const km=await crypto.subtle.importKey("raw",enc8(pw),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:200000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
async function encWith(str,key,salt){const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,enc8(str)));return{enc:1,s:bufB64(salt),i:bufB64(iv),c:bufB64(ct)}}
const encStr=str=>encWith(str,ckey,csalt);
async function decWith(o,pw){const salt=b64Buf(o.s),key=await deriveKey(pw,salt),pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64Buf(o.i)},key,b64Buf(o.c));return{text:dec8(pt),key,salt}}
$("xMk").onclick=async()=>{
  const j=JSON.stringify(store);let code=null;
  if(ckey)code="NDE1:"+bufB64(enc8(JSON.stringify(await encStr(j))));
  try{if(!code&&typeof CompressionStream!=="undefined"){const r=new Response(new Blob([j]).stream().pipeThrough(new CompressionStream("gzip")));code="NDZ1:"+bufB64(new Uint8Array(await r.arrayBuffer()))}}catch(e){}
  if(!code)code="NDP1:"+bufB64(new TextEncoder().encode(j));
  $("xfer").value=code;toast("Kód elkészült");
};
$("xCopy").onclick=async()=>{const v=$("xfer").value;if(!v){alert("Előbb készíts kódot.");return}try{await navigator.clipboard.writeText(v);toast("Kód a vágólapon")}catch(e){$("xfer").select();alert("Másold ki a kódot kézzel.")}};
$("xIn").onclick=async()=>{
  const v=($("xfer").value||"").trim();if(!v){alert("Illeszd be a kódot.");return}
  try{
    let j;
    if(v.startsWith("NDZ1:")){const r=new Response(new Blob([b64Buf(v.slice(5))]).stream().pipeThrough(new DecompressionStream("gzip")));j=await r.text()}
    else if(v.startsWith("NDE1:")){const o=JSON.parse(dec8(b64Buf(v.slice(5))));const pw=prompt("Add meg a kód jelszavát:");if(!pw)return;j=(await decWith(o,pw)).text}
    else if(v.startsWith("NDP1:"))j=new TextDecoder().decode(b64Buf(v.slice(5)));
    else throw 0;
    const o=JSON.parse(j);if(!o.t)throw 0;
    if(!confirm("A kód adatai felülírják a jelenlegi adataidat. Folytatod?"))return;
    store=o;norm();persist();setMode(store.mode,true);renderProf();toast("Adatok betöltve a kódból");
  }catch(e){alert("A kód nem olvasható vagy sérült.")}
};

/* Első indítás */
let onbS=0,onbV={};
function onbShow(){onbS=0;onbV={kind:"alc",own:"",name:"",goal:0,cost:0};onbR();$("onb").classList.remove("hidden")}
function onbR(){
  const sk='<p style="margin:10px 0 0;text-align:center"><button class="mini" data-skip="1">Kihagyom</button></p>';
  let h;
  if(onbS===0)h=`<h2>Üdv a NoDrinkben!</h2><p class="mute">Mit szeretnél követni? Később bármikor adhatsz hozzá továbbiakat.</p><select id="ob1"><option value="alc">Alkohol</option><option value="ene">Energiaital</option>${Object.entries(KINDS).map(([k,v])=>`<option value="${k}">${k==="own"?"Saját név…":esc(v.name)}</option>`).join("")}</select><input id="ob1n" class="hidden" placeholder="A követés neve" style="margin-top:8px" autocomplete="off"><div class="row"><button class="main" data-n="1" style="flex:1">Tovább</button></div>`;
  else if(onbS===1)h=`<h2>Mi legyen a célod?</h2><label for="ob2n">Hogy szólítsunk? (nem kötelező)</label><input id="ob2n" autocomplete="off"><label for="ob2g">Cél (egymás utáni napok)</label><select id="ob2g"><option value="0">Még nincs cél</option><option value="7">7 nap</option><option value="14">14 nap</option><option value="30">30 nap</option><option value="90">90 nap</option></select><div class="row"><button class="main" data-n="1" style="flex:1">Tovább</button></div>`;
  else h=`<h2>Átlagos napi költés</h2><p class="mute">Mennyibe kerül egy napnyi, amikor fogyasztasz? Ebből számolja az app a megspórolt pénzt. Üresen hagyhatod.</p><input id="ob3" inputmode="numeric" placeholder="pl. 2500 Ft" autocomplete="off"><div class="row"><button class="main" data-n="1" style="flex:1">Kész</button></div>`;
  $("onbc").innerHTML=h+sk;
}
$("onbc").onchange=e=>{if(e.target.id==="ob1")$("ob1n").classList.toggle("hidden",e.target.value!=="own")};
$("onbc").onclick=e=>{
  const d=e.target.dataset||{};
  if(d.skip){store.onb=true;persist();$("onb").classList.add("hidden");return}
  if(!d.n)return;
  if(onbS===0){onbV.kind=$("ob1").value;onbV.own=$("ob1n").value.trim();if(onbV.kind==="own"&&!onbV.own){alert("Add meg a követés nevét.");return}}
  if(onbS===1){onbV.name=$("ob2n").value.trim();onbV.goal=parseInt($("ob2g").value,10)||0}
  if(onbS===2){onbV.cost=parseInt(($("ob3").value||"").replace(/\D/g,""),10)||0;onbDone();return}
  onbS++;onbR();
};
function onbDone(){
  store.onb=true;if(onbV.name)store.name=onbV.name;
  let key=onbV.kind;
  if(!CFG[key]){key="x"+(++store.xn);const T=mkT();T.kind=onbV.kind;if(onbV.kind==="own")T.name=onbV.own||"Saját";store.t[key]=T}
  norm();store.t[key].profile.goal=onbV.goal;store.t[key].profile.cost=onbV.cost;persist();
  $("onb").classList.add("hidden");setMode(key);showTab("home");toast("Kész, jó használatot!");
}

/* Menü, felugró oldalak (sheet), intro és skeleton */
const MG=[
 {g:"Profil és követések",i:[{p:"prof",t:"Profil és célok",d:"Név, cél, napi költés, keretek"},{k:["trkc"],t:"Követések kezelése",d:"Alkohol, energiaital és új szokások"}]},
 {g:"Testreszabás",i:[{a:"homeEdit",t:"Kezdőlap elrendezése",d:"Kártyák ki-be, sorrend, méret"},{k:["cApp"],t:"Megjelenés és nyelv",d:"Téma, betűméret, nyelv, animációk"},{k:["cLib","cMy"],t:"Italok és saját tételek",d:"Italkönyvtár és beépített adatbázis"},{a:"dbp",t:"Árak és adatbázis",d:"Saját árak, új tételek"},{k:["cUni"],t:"Mértékegységek",d:"pl. korsó = 500 ml"},{k:["cLook"],t:"Szín és számlálók",d:"Követés színe, saját számlálók"},{a:"rew",t:"Jutalmak",d:"Megspórolt pénzből"}]},
 {g:"Tervezés és napló",i:[{k:["chkc"],t:"Napi check-in",d:"Reggeli és esti kérdések",ad:1,f:()=>renderChk()},{k:["chalc"],t:"Kihívás",d:"Napi feladatok",ad:1,f:()=>renderChal()},{k:["planc"],t:"Alkalmak (tervezés)",d:"Közelgő nehéz helyzetek",ad:1,f:()=>renderEvents()},{k:["reflc"],t:"Esti reflexiók",d:"Visszatekintés",ad:1,f:()=>renderRefl()}]},
 {g:"Elemzés",i:[{p:"stats",t:"Részletes statisztika",d:"Időszakok, összevetés"},{a:"trend",t:"Trendek",d:"Havi és éves grafikonok"},{k:["yrc"],t:"Év áttekintése",d:"Az egész év napokra bontva",ad:1,f:()=>renderYear()},{k:["srcc"],t:"Napló keresése",d:"Keresés a bejegyzésekben",ad:1,f:()=>renderLog()}]},
 {g:"Adatok és biztonság",i:[{a:"cloud",t:"Fiók és felhőmentés",d:"Belépés, automatikus mentés, törlés"},{k:["snapc"],t:"Biztonsági mentések",d:"Automatikus pillanatképek"},{k:["cDat"],t:"Adatok, riport, átvitel",d:"Export, import, nyomtatható riport"},{k:["cSec"],t:"Biztonság és titkosítás",d:"PIN-kód, jelszavas titkosítás"}]},
 {g:"Információ",i:[{a:"intro",t:"Bemutató újra",d:"Az app rövid bemutatása"},{a:"about",t:"Verzió és hibajelentés",d:"Frissítés, formátumok, diagnosztika"},{a:"terms",t:"Felhasználási feltételek",d:"Adatkezelés, felelősség"}]}
];
const ALLM=MG.flatMap(g=>g.i);
let shCards=[];
const mrow=(m,i)=>`<button class="mrow" data-i="${i}"><span><b>${m.t}</b><small>${m.d||""}</small></span><span>›</span></button>`;
const mgrp=(g,all)=>`<section class="mgrp"><h3>${g.g}</h3>${g.i.map(m=>mrow(m,all.indexOf(m))).join("")}</section>`;
function renderMenus(){
  $("pmenu").innerHTML='<button class="mrow big" data-open="1"><span><b>Teljes menü</b><small>Testreszabás, adatok, mentés, fiók, súgó</small></span><span>›</span></button>';
  $("amenu").innerHTML="<h2>Továbbiak</h2>"+MG[2].i.map(m=>mrow(m,ALLM.indexOf(m))).join("");
  $("dmenu").innerHTML=MG.map(g=>mgrp(g,ALLM)).join("");
}
function openSheet(m){
  closeSheet();
  if(m.f)m.f();else{renderProf();renderLib();renderTrk()}
  $("shT").textContent=m.t;shCards=m.k.slice();
  m.k.forEach(id=>{const c=$(id);if(c.parentNode!==$("shB"))c._home=c.parentNode;$("shB").appendChild(c);if(c.tagName==="DETAILS")c.open=true});
  $("sheet").classList.remove("hidden");$("sheet").scrollTop=0;
}
function closeSheet(){
  shCards.forEach(id=>{const c=$(id);if(c._home)c._home.appendChild(c)});shCards=[];
  $("sheet").classList.add("hidden");
}
function closeDrawer(){$("drawer").classList.add("hidden")}
function menuGo(i){
  const m=ALLM[i];closeDrawer();
  if(m.p){showTab(m.p);return}
  if(m.a==="intro"){playIntro();return}
  if(m.a&&TOOLS[m.a]){TOOLS[m.a]();return}
  if(m.ad&&curT!=="add")showTab("add");
  openSheet(m);
}
function openMenu(k){if(["cSet","cLim","cAlt"].includes(k)){closeDrawer();showTab("prof");return}const m=ALLM.find(x=>x.k&&x.k.includes(k));if(m){closeDrawer();openSheet(m)}}
const openDrawer=()=>{renderMenus();$("drawer").classList.remove("hidden");$("dmenu").scrollTop=0};
const menuClick=e=>{const t=e.target.closest&&e.target.closest("button");if(!t)return;if(t.dataset.open)openDrawer();else if(t.dataset.i!==undefined)menuGo(+t.dataset.i)};
$("pmenu").onclick=menuClick;$("amenu").onclick=menuClick;$("dmenu").onclick=menuClick;
$("menuB").onclick=openDrawer;
$("dX").onclick=closeDrawer;
$("drawer").onclick=e=>{if(e.target===$("drawer"))closeDrawer()};
$("shBack").onclick=()=>closeSheet();
$("sheet").onclick=e=>{if(e.target===$("sheet"))closeSheet()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeSheet();closeDrawer()}});

const introOn=()=>store.intro!==false,skelOn=()=>store.skel!==false;
function hideLayer(el){el.classList.add("out");setTimeout(()=>el.classList.add("hidden"),450)}
function skelFlash(ms){if(!skelOn())return;const k=$("skel");k.classList.remove("hidden","out");setTimeout(()=>hideLayer(k),ms)}
function playIntro(){const sp=$("splash");sp.classList.remove("hidden","out");sp.style.display="none";void sp.offsetWidth;sp.style.display="";setTimeout(()=>hideLayer(sp),REDUCED?400:1500)}
function runLaunch(){
  const io=introOn(),so=skelOn()&&!LOCKED,sp=$("splash"),sk=$("skel");
  if(!io)sp.classList.add("hidden");
  if(so)sk.classList.remove("hidden");
  const t1=io?(REDUCED?300:1500):0;
  setTimeout(()=>{if(io)hideLayer(sp)},t1);
  setTimeout(()=>{if(so)hideLayer(sk)},t1+(REDUCED?200:700));
}
$("splash").onclick=()=>hideLayer($("splash"));
$("introT").onchange=()=>{store.intro=$("introT").checked;persist()};
$("skelT").onchange=()=>{store.skel=$("skelT").checked;persist()};

/* Társ-váltó */
const palOf=m=>{const c=store.t[m]&&store.t[m].color;if(c)return c;return m==="alc"||m==="ene"?m:"p"+(1+(parseInt(m.slice(1),10)||1)%4)};
const trkLabel=k=>{const n=E()&&kenOf(k);return n?n[0]:(CFG[k]?CFG[k].label:xCfg(store.t[k]).label)};
function renderMsw(){
  $("msw").innerHTML=Object.keys(store.t).map(k=>`<button data-m="${k}" class="${k===store.mode?"on":""}">${esc(trkLabel(k))}</button>`).join("")+(Object.keys(store.t).length<12?'<button data-m="+" aria-label="Új követés">＋</button>':"");
}
$("msw").onclick=e=>{const m=e.target.dataset&&e.target.dataset.m;if(!m)return;if(m==="+"){openMenu("trkc");return}if(m!==store.mode)setMode(m)};
function applyWording(){
  const c=C();
  $("bn").textContent=W.no(c);$("bi").textContent=W.yes(c);$("askNo").textContent=W.no(c);$("askYes").textContent=W.yes(c);$("askq").textContent=c.q;
  $("ep").innerHTML=`<option value="0">${W.pr(c)}</option><option value="max">Legfeljebb…</option>`;
}
function tx(h){
  if(store.mode==="alc"||E())return h;
  const c=C(),a=c.act,u=c.useN;
  return h.replace(/Ivásmentes/g,cap(a)+" nélküli").replace(/ivásmentes/g,a+" nélküli").replace(/Ivós/g,cap(u)).replace(/ivós/g,u).replace(/nem iszom/g,W.pr(c).toLowerCase());
}
function setMode(m,silent){
  if(!store.t[m])m="alc";
  store.mode=m;data=store.t[m];document.body.dataset.m=palOf(m);persist();
  renderMsw();applyWording();
  $("ask").classList.add("hidden");
  fillForm();fillLib();sel=null;selDays=[];$("panel").classList.add("hidden");
  const n=new Date();view={y:n.getFullYear(),m:n.getMonth()};
  celebrate(true);renderAll();
  const pg=$("p-home");pg.classList.remove("enter");void pg.offsetWidth;pg.classList.add("enter");
  if(curT==="add")askToday();
  trAll();
}


/* Mérföldkövek + konfetti */
function celebrate(silent){
  const sv=streak(),ms=MS.filter(m=>m<=sv),first=!data.celebrated;
  const nw=ms.filter(m=>!(data.celebrated||[]).includes(m));
  data.celebrated=ms;persist();
  if(!silent&&!first&&nw.length){confetti();toast("Mérföldkő: "+nw[nw.length-1]+" nap!")}
}
function confetti(){
  if(REDUCED)return;
  const c=document.createElement("canvas");c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20";
  c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);
  const x=c.getContext("2d"),cols=["#5fbf97","#ff9a5c","#ef5a3c","#6fb0f0","#f7d154","#fff"];
  const P=Array.from({length:110},()=>({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+3,c:cols[Math.random()*6|0],a:Math.random()*6}));
  let f=0;(function tick(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.a+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-f/110);x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()});if(++f<110)requestAnimationFrame(tick);else c.remove()})();
}

/* Téma, költség, PIN */
const applyTheme=()=>store.theme==="auto"?document.documentElement.removeAttribute("data-theme"):document.documentElement.setAttribute("data-theme",store.theme);
$("theme").onchange=()=>{store.theme=$("theme").value;persist();applyTheme();toast("Téma elmentve")};
$("cost").onchange=()=>{data.profile.cost=parseInt($("cost").value.replace(/\D/g,""),10)||0;persist();renderTop();renderProf();toast("Költség elmentve")};
async function hp(v){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("nd:"+v));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){return"x"+v}}
$("pinSet").onclick=async()=>{const v=$("pin").value;if(!/^\d{4}$/.test(v)){alert("A PIN pontosan 4 számjegy legyen.");return}store.pin=await hp(v);persist();$("pin").value="";renderProf();toast("PIN beállítva")};
$("pinDel").onclick=()=>{if(store.pin&&confirm("Törlöd a PIN-kódot?")){store.pin="";persist();renderProf();toast("PIN törölve")}};
let ent="";
const dots=()=>document.querySelectorAll("#dots i").forEach((d,i)=>d.classList.toggle("f",i<ent.length));
$("keys").innerHTML=[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map(k=>k===""?"<span></span>":`<button data-k="${k}">${k}</button>`).join("");
function lockUp(){if(!store.pin)return;ent="";dots();$("lock").classList.remove("hidden")}
$("keys").onclick=async e=>{
  const k=e.target.dataset&&e.target.dataset.k;if(k===undefined)return;
  if(k==="⌫")ent=ent.slice(0,-1);else if(ent.length<4)ent+=k;
  dots();
  if(ent.length===4){
    if(await hp(ent)===store.pin){$("lock").classList.add("hidden");ent="";dots()}
    else{const d=$("dots");d.classList.remove("shake");void d.offsetWidth;d.classList.add("shake");ent="";setTimeout(dots,300)}
  }
};

/* Napi kérdés */
function askToday(){
  const t=todayS();
  if(data.days[t])return;
  $("askd").textContent=fd(t)+" ("+WDL[new Date().getDay()]+")";
  $("ask").classList.remove("hidden");
}
$("askNo").onclick=()=>{uT=0;pushUndo();data.days[todayS()]={s:"n"};persist();showUndo();$("ask").classList.add("hidden");flashDate=todayS();renderAll();toast("Rögzítve: "+W.no(C()).toLowerCase())};
$("askYes").onclick=()=>{$("ask").classList.add("hidden");const n=new Date();view={y:n.getFullYear(),m:n.getMonth()};selDays=[todayS()];openPanel(todayS());mode="i";syncSeg();autoSave(true);$("panel").scrollIntoView({behavior:"smooth"})};
$("askX").onclick=()=>$("ask").classList.add("hidden");

function renderAll(){renderTop();renderCal();if(curT==="home")renderHome();if(curT==="add"){renderYear();renderLog()}if(curT==="stats")renderStats();if(curT==="prof"){renderProf();renderLib()}}
function trStr(t){
  if(typeof t!=="string")return t;
  if(!E())return wordStr(t);
  const k=t.trim();if(!k)return t;
  let o=EN[k];
  if(o===undefined)for(const q of ENR){if(q[0].test(k)){o=k.replace(q[0],q[1]);break}}
  if(o===undefined)return t;
  if(store.mode!=="alc")o=o.replace(/Sober/g,"Clear").replace(/sober/g,"clear").replace(/Drinking/g,"Use").replace(/drinking/g,"use");
  return t.replace(k,o);
}
const WQ={ene:"Melyik energiaitalt ittad?",cigi:"Mit szívtál?",vape:"Mit vapeoltál?",nasi:"Mit nasiztál?",kave:"Milyen kávét ittál?",udito:"Milyen üdítőt ittál?",gyors:"Mit ettél?",szeren:"Milyen szerencsejátékot játszottál?",social:"Melyik appot használtad?",game:"Melyik játékkal játszottál?",vasar:"Mit vásároltál?",own:"Mit?"};
function wordStr(t){
  if(store.mode==="alc"||E())return t;
  const c=C(),a=c.act,u=c.useN,key=CFG[store.mode]?store.mode:((store.t[store.mode]||{}).kind||"own");
  let o=t.replace(/Ivásmentes/g,cap(a)+" nélküli").replace(/ivásmentes/g,a+" nélküli").replace(/Ivós/g,cap(u)).replace(/ivós/g,u).replace(/Mit ittál\?/g,WQ[key]||"Mit?").replace(/nem iszom/g,W.pr(c).toLowerCase());
  if(!c.drink)o=o.replace(/az italaidat/g,"a tételeidet").replace(/Az italaid/g,"A tételeid").replace(/italaid/g,"tételeid").replace(/Italok/g,"Tételek").replace(/italok/g,"tételek").replace(/\bItal\b/g,"Tétel").replace(/\bital\b/g,"tétel").replace(/Mennyiség \(ml\)/g,"Mennyiség (nem kötelező)");
  return o;
}
const trOrig=new WeakMap();
function trNode(n){
  if(n.nodeType===3){const v=n.nodeValue,t=trStr(v);if(t!==v){trOrig.set(n,{o:v,t});n.nodeValue=t}}
  else if(n.nodeType===1&&n.tagName!=="SCRIPT"&&n.tagName!=="STYLE"){
    ["placeholder","aria-label","title"].forEach(a=>{const v=n.getAttribute(a);if(v){const t=trStr(v);if(t!==v){const m=trOrig.get(n)||{};m[a]={o:v,t};trOrig.set(n,m);n.setAttribute(a,t)}}});
    n.childNodes.forEach(trNode);
  }
}
function untrNode(n){
  const m=trOrig.get(n);
  if(n.nodeType===3){if(m&&n.nodeValue===m.t)n.nodeValue=m.o}
  else if(n.nodeType===1){
    if(m)for(const a in m)if(n.getAttribute(a)===m[a].t)n.setAttribute(a,m[a].o);
    n.childNodes.forEach(untrNode);
  }
}
function trAll(){untrNode(document.body);if(E()||store.mode!=="alc")trNode(document.body)}
let trBusy=false;
if(typeof MutationObserver!=="undefined")new MutationObserver(ms=>{
  if((!E()&&store.mode==="alc")||trBusy)return;trBusy=true;
  try{ms.forEach(m=>{m.addedNodes.forEach(trNode);if(m.type==="characterData")trNode(m.target)})}finally{trBusy=false}
}).observe(document.body,{childList:true,subtree:true,characterData:true});
{const a0=window.alert.bind(window),c0=window.confirm.bind(window),p0=window.prompt.bind(window);window.alert=m=>a0(trStr(m));window.confirm=m=>c0(trStr(m));window.prompt=(m,d)=>p0(trStr(m),d)}

/* ===== Verzió, frissítés, hibajelentés, gyorsgombok ===== */
const APP_VER="1.3.0";
let SWREG=null;
function showUpd(){if($("updB"))return;const b=document.createElement("button");b.id="updB";b.textContent="Új verzió érhető el – Frissítés";b.style.cssText="position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:60;padding:14px;border:0;border-radius:var(--r-md);background:var(--ok);color:#fff;font:600 15px system-ui;box-shadow:0 4px 16px rgba(0,0,0,.25)";b.onclick=doUpdate;document.body.appendChild(b)}
async function doUpdate(){try{if(SWREG&&SWREG.waiting)SWREG.waiting.postMessage({type:"SKIP_WAITING"});if(window.caches)for(const k of await caches.keys())await caches.delete(k);if(SWREG)await SWREG.unregister()}catch(e){}location.reload()}
function diagInfo(){return{app:"NoDrink",version:APP_VER,time:new Date().toISOString(),ua:navigator.userAgent,screen:screen.width+"x"+screen.height+"@"+devicePixelRatio,standalone:matchMedia("(display-mode: standalone)").matches||navigator.standalone===true,online:navigator.onLine,sw:!!(SWREG&&SWREG.active),swWaiting:!!(SWREG&&SWREG.waiting),lang:store.lang||"hu",theme:store.theme,mode:store.mode,pinSet:!!store.pin,encrypted:!!ckey,reducedMotion:REDUCED,trackers:Object.keys(store.t).length,editWindowDays:EDIT_DAYS,errors:ERRS.slice(-10)}}
const ERRS=[];addEventListener("error",e=>ERRS.push(String(e.message).slice(0,160)+" @"+(e.lineno||"")));addEventListener("unhandledrejection",e=>ERRS.push("promise: "+String(e.reason).slice(0,160)));
function openAbout(){let o=$("aboutO");if(o)o.remove();o=document.createElement("div");o.id="aboutO";o.className="ov";
o.innerHTML='<div class="card" style="text-align:center;max-width:420px"><button class="xb" aria-label="Bezárás">×</button><h2>NoDrink</h2><p class="mute">Verzió: <b>'+APP_VER+'</b></p><div class="row"><button class="main" id="abUpd">Frissítés keresése / újratöltés</button></div><div class="row"><button id="abDiag">Hibajelentés mentése (adatok nélkül)</button></div><div class="row"><label>Hét kezdőnapja <select id="abWs"><option value="1">hétfő</option><option value="0">vasárnap</option></select></label></div><p class="mute" style="font-size:12px">A jelentés csak verziót, böngészőt és beállításokat tartalmaz – naplóbejegyzést, nevet, összeget nem.</p></div>';
document.body.appendChild(o);o.querySelector(".xb").onclick=()=>o.remove();
o.querySelector("#abUpd").onclick=async()=>{try{if(SWREG)await SWREG.update()}catch(e){}if(SWREG&&SWREG.waiting)doUpdate();else{toast("Nincs újabb verzió");o.remove()}};
const ws=o.querySelector("#abWs");ws.value=store.ws===0?"0":"1";ws.onchange=()=>{store.ws=+ws.value;persist();renderAll();toast("Mentve")};
o.querySelector("#abDiag").onclick=()=>{dl(JSON.stringify(diagInfo(),null,2),"application/json","nodrink-diagnosztika.json");toast("Diagnosztika elmentve")}}
function quickAction(){const a=new URLSearchParams(location.search).get("a");if(!a)return;history.replaceState(null,"",location.pathname);
if(a==="sos")sosOpen();else if(a==="nodrink"){if(!data.days[todayS()])$("askNo").onclick();else toast("Mára már van bejegyzés")}}

/* ===== Magyar formátumok, trendek, jutalmak, adatbázis ===== */
const MAB=["jan.","febr.","márc.","ápr.","máj.","jún.","júl.","aug.","szept.","okt.","nov.","dec."];
const fd=s=>{const d=parse(s);return d.getFullYear()+". "+MAB[d.getMonth()]+" "+d.getDate()+"."};
function ovBox(html,id){let o=$(id);if(o)o.remove();o=document.createElement("div");o.id=id;o.className="ov";o.innerHTML='<div class="card" style="max-width:440px;max-height:88vh;overflow:auto"><button class="xb" aria-label="Bezárás">×</button>'+html+'</div>';document.body.appendChild(o);o.querySelector(".xb").onclick=()=>o.remove();return o}
/* Trendek */
let trK="streak",trY=false;
function trSeries(){const t=todayS(),sr={};let c=0;for(let d=firstDay();d<=t;d=addD(d,1)){const e=data.days[d];c=e&&e.s==="i"&&!e.joker?0:c+1;sr[d]=c}
const val=ds=>{if(trK==="streak"){for(let i=ds.length-1;i>=0;i--)if(sr[ds[i]]!==undefined)return sr[ds[i]];return null}
let s=0,n=0;ds.forEach(d=>{const e=data.days[d];if(!e)return;if(trK==="spend"){s+=e.cost||0;n++}else if(typeof e.crave==="number"){s+=e.crave;n++}});return trK==="spend"?s:(n?s/n:null)};
const P=[];if(!trY){for(let i=29;i>=0;i--){const d=addD(t,-i);P.push([+d.slice(8),val([d])])}}
else for(let i=11;i>=0;i--){const x=new Date();x.setDate(1);x.setMonth(x.getMonth()-i);const y=x.getFullYear(),m=x.getMonth(),ds=[];for(let d=y+"-"+pad(m+1)+"-01";d.slice(0,7)===y+"-"+pad(m+1)&&d<=t;d=addD(d,1))ds.push(d);P.push([MAB[m].replace(".",""),val(ds)])}
return P}
function trDraw(){const o=$("trO");if(!o)return;const P=trSeries(),vs=P.map(p=>p[1]).filter(v=>v!==null),mx=Math.max(1,...vs),W=320,H=150,px=i=>20+i*(W-30)/(P.length-1),py=v=>H-18-(v/mx)*(H-34);
let pts=[],seg="";P.forEach((p,i)=>{if(p[1]===null){if(seg)pts.push(seg);seg="";return}seg+=px(i)+","+py(p[1])+" "});if(seg)pts.push(seg);
const lab=P.map((p,i)=>i%(trY?2:5)===0?`<text x="${px(i)}" y="${H-3}" font-size="9" text-anchor="middle" fill="var(--mute)">${p[0]}</text>`:"").join("");
o.querySelector("#trS").innerHTML=`<svg viewBox="0 0 ${W} ${H}" style="width:100%"><line x1="20" y1="${H-18}" x2="${W-10}" y2="${H-18}" stroke="var(--line)"/><text x="2" y="14" font-size="9" fill="var(--mute)">${fl(mx)}</text>${pts.map(s=>`<polyline points="${s}" fill="none" stroke="var(--ok)" stroke-width="2.5" stroke-linejoin="round"/>`).join("")}${lab}</svg>`+(vs.length?"":'<p class="mute">Még nincs elég adat ehhez.</p>');
o.querySelectorAll("[data-k]").forEach(b=>b.style.opacity=b.dataset.k===trK?1:.5);o.querySelectorAll("[data-y]").forEach(b=>b.style.opacity=(b.dataset.y==="1")===trY?1:.5)}
function openTrend(){const o=ovBox('<h2>Trendek</h2><div class="row"><button data-k="streak">Széria</button><button data-k="spend">Költés</button><button data-k="crave">Késztetés</button></div><div class="row"><button data-y="0">Hónap (30 nap)</button><button data-y="1">Év (12 hónap)</button></div><div id="trS"></div>',"trO");
o.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{trK=b.dataset.k;trDraw()});o.querySelectorAll("[data-y]").forEach(b=>b.onclick=()=>{trY=b.dataset.y==="1";trDraw()});trDraw()}
/* Jutalmak */
const rwList=()=>data.rewards||(data.rewards=[]);
function rwCheck(){const s=soberDays()*(data.profile.cost||0);let ch=false;rwList().forEach(r=>{if(!r.hit&&r.a>0&&s>=r.a){r.hit=true;ch=true;toast("Jutalom elérve: "+r.n);confetti()}});if(ch)persist()}
{const _rt=renderTop;renderTop=function(){_rt.apply(this,arguments);rwCheck()}}
function openRew(){const o=ovBox('<h2>Jutalmak</h2><div id="rwL"></div><div class="row"><input id="rwN" placeholder="Jutalom (pl. mozi)"><input id="rwA" inputmode="numeric" placeholder="Ft"></div><div class="row"><button class="main" id="rwAdd">Hozzáadás</button></div>',"rwO");
const draw=()=>{const s=soberDays()*(data.profile.cost||0);o.querySelector("#rwL").innerHTML=data.profile.cost?"":'<p class="mute">Add meg a napi költést a Profilban, hogy számolhassak.</p>';o.querySelector("#rwL").innerHTML+=rwList().map((r,i)=>{const p=Math.min(100,s/r.a*100);return `<div class="entry"><div><b>${esc(r.n)}</b><small>${ft(Math.min(s,r.a))} / ${ft(r.a)}${r.hit?" ✓ elérted":""}</small><div class="prog"><div style="width:${p}%"></div></div></div><button data-d="${i}">×</button></div>`}).join("");o.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{rwList().splice(+b.dataset.d,1);persist();draw()})};
o.querySelector("#rwAdd").onclick=()=>{const n=$("rwN").value.trim(),a=parseInt($("rwA").value.replace(/\D/g,""),10)||0;if(!n||a<=0){toast("Add meg a nevet és az összeget");return}rwList().push({n,a,hit:soberDays()*(data.profile.cost||0)>=a});persist();$("rwN").value=$("rwA").value="";draw()};draw()}
/* Árak és adatbázis */
const dbOf=m=>m==="alc"?DBA:m==="ene"?DBE:null;
function applyDbo(){["alc","ene"].forEach(m=>{const db=dbOf(m);((store.dbx||{})[m]||[]).forEach(r=>{if(!db.some(x=>x[0]===r[0]))db.push(r.slice())});db.forEach(r=>{const p=(store.dbo||{})[m+"|"+r[0]];if(p!=null)r[5]=p})})}
function openDbp(){const m=store.mode,db=dbOf(m);if(!db){toast("Ehhez a követéshez nincs adatbázis");return}
const o=ovBox('<h2>Árak és adatbázis</h2><input id="dpQ" placeholder="Keresés…"><div id="dpL"></div><h2 style="font-size:15px">Új tétel</h2><div class="row"><input id="dnN" placeholder="Név"><input id="dnM" inputmode="decimal" placeholder="ml"></div><div class="row"><input id="dnS" inputmode="decimal" placeholder="'+(m==="alc"?"Alkohol %":"Koffein mg/100 ml")+'"><input id="dnK" inputmode="decimal" placeholder="kcal/100 ml"><input id="dnP" inputmode="numeric" placeholder="Ár Ft"></div><div class="row"><button class="main" id="dnAdd">Hozzáadás</button></div>',"dpO");
const draw=()=>{const q=$("dpQ").value.trim().toLowerCase();o.querySelector("#dpL").innerHTML=db.map((r,i)=>[r,i]).filter(([r])=>!q||r[0].toLowerCase().includes(q)).slice(0,15).map(([r,i])=>`<div class="entry"><div><b>${esc(r[0])}</b><small>${r[2]} ml${(store.dbo||{})[m+"|"+r[0]]!=null?" · saját ár":""}</small></div><span><input data-i="${i}" inputmode="numeric" value="${r[5]}" style="width:80px"> Ft</span></div>`).join("");
o.querySelectorAll("[data-i]").forEach(inp=>inp.onchange=()=>{const r=db[+inp.dataset.i],p=parseInt(inp.value.replace(/\D/g,""),10);if(isNaN(p))return;r[5]=p;(store.dbo=store.dbo||{})[m+"|"+r[0]]=p;persist();renderDb();toast("Ár elmentve")})};
$("dpQ").oninput=draw;
const nv=x=>parseFloat(String($(x).value).replace(",","."))||0;
o.querySelector("#dnAdd").onclick=()=>{const n=$("dnN").value.trim(),ml=nv("dnM");if(!n||ml<=0){toast("Név és ml szükséges");return}const r=[n,"egyéb",ml,nv("dnS"),nv("dnK"),Math.round(nv("dnP")),0];db.push(r);((store.dbx=store.dbx||{})[m]=store.dbx[m]||[]).push(r.slice());persist();["dnN","dnM","dnS","dnK","dnP"].forEach(k=>$(k).value="");draw();renderDb();toast("Tétel hozzáadva")};draw()}
const TOOLS={about:openAbout,trend:openTrend,rew:openRew,dbp:openDbp,homeEdit:()=>{showTab("home");if(!hed)$("hedB").click()}};

/* ===== Napi költés kalkulátor ===== */
function lastActiveWeekCost(){const w0=monOf(),wk=s=>{let t=0;for(let i=0;i<7;i++){const d=addD(s,i);if(d>todayS())break;const e=data.days[d];if(e&&e.s==="i")t+=e.cost||0}return t};
for(let k=1;k<=104;k++){const t=wk(addD(w0,-7*k));if(t>0)return Math.round(t/7)}const t=wk(w0);return t>0?Math.round(t/7):0}
function autoCostApply(){if(!data.profile.autoCost)return;const c=lastActiveWeekCost();if(c>0&&c!==data.profile.cost){data.profile.cost=c;persist()}}
function setCost(c,msg){data.profile.cost=c;$("cost").value=c;persist();renderTop();renderProf();toast(msg+ft(c))}
$("costCalc").onclick=()=>{const c=lastActiveWeekCost();if(!c){toast("Nincs elég költés-adat egy hétből");return}setCost(c,"Napi költés: ")};
$("weekCalc").onclick=()=>{const w=parseInt($("weekAmt").value.replace(/\D/g,""),10)||0;if(w<=0){toast("Add meg a heti összeget");return}setCost(Math.round(w/7),"Napi költés: ")};
$("autoCost").onchange=()=>{data.profile.autoCost=$("autoCost").checked;autoCostApply();persist();renderTop();renderProf()};
{const _rt2=renderTop;renderTop=function(){autoCostApply();_rt2.apply(this,arguments)};const _rp=renderProf;renderProf=function(){_rp.apply(this,arguments);$("autoCost").checked=!!data.profile.autoCost;$("cost").disabled=!!data.profile.autoCost}}
function boot(){
applyDbo();renderMenus();applyTheme();applyLite();applyA11y();applyLang();
setMode(store.mode,true);
showTab("home");
lockUp();
setTimeout(quickAction,300);
if(!store.onb){let any=false;for(const k in store.t)if(Object.keys(store.t[k].days).length)any=true;if(any){store.onb=true;persist()}else onbShow()}
}
if(LOCKED)$("dec").classList.remove("hidden");else boot();
runLaunch();
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(r=>{SWREG=r;if(r.waiting&&navigator.serviceWorker.controller)showUpd();r.addEventListener("updatefound",()=>{const w=r.installing;if(w)w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)showUpd()})})}).catch(()=>{}));
let hid=0;document.addEventListener("visibilitychange",()=>{if(document.hidden)hid=Date.now();else{renderAll();if(store.pin&&Date.now()-hid>60000)lockUp()}});

/* NoDrink – Firebase felhőmentés, felhasználási feltételek, inaktivitási értesítés */
const TERMS_V=1;
const TERMS_HTML=`<h2>Felhasználási feltételek (v${TERMS_V})</h2>
<p><b>1. A szolgáltatás.</b> A NoDrink szokáskövető alkalmazás, nem orvosi eszköz, és nem helyettesíti a szakember segítségét. Sürgős esetben hívd a 112-t.</p>
<p><b>2. Helyi adatok.</b> Alapesetben minden adatod csak a készüléken van. A felhőmentés kizárólag opcionális, és csak az elfogadásod után kapcsol be.</p>
<p><b>3. Mit mentünk a felhőbe?</b> Kizárólag a nyers naplóadatokat: a napi bejegyzéseket (ivás/nem ivás, tételek, költség, ok, késztetés, hangulat, jegyzet), a követés kezdőnapját, a célt és a napi költést – tömörítve. Nem mentjük a nevedet, PIN-kódodat, jelszavadat, e-mail-címedet vagy telefonszámodat, a megjelenési beállításokat és a kezdőlap-elrendezést. A fiókod névtelen azonosító.</p>
<p><b>4. Adatkezelés, jogalap.</b> A naplóadatok egészségre vonatkozó adatnak minősülhetnek, ezért a mentés kizárólag a kifejezett hozzájárulásodon alapul (GDPR 6. cikk (1) a) és 9. cikk (2) a)). A tárolást a Google Firebase végzi. Adatkezelő és kapcsolat: [IDE KERÜL A NÉV ÉS AZ E-MAIL-CÍM].</p>
<p><b>5. Automatikus mentés.</b> Bekapcsolt felhőmentésnél az app a változtatásaid után magától ment. Ha a helyi titkosítást bekapcsolod, a felhőmentés szünetel, mert a felhőben az adat nem lenne titkosítva.</p>
<p><b>6. Inaktivitás és törlés.</b> Ha 30 napig nem nyitod meg az appot, értesítést küldünk: „Itt vagy még?". Ha az értesítés után 3 napon belül nem nyitod meg az appot, a felhőben tárolt adataidat és a névtelen fiókodat töröljük. Ha az értesítés nem kézbesíthető (nem engedélyezted, vagy az eszközöd nem támogatja), a törlés ugyanígy a 33. inaktív napon történik meg. A készüléken lévő adataid nem törlődnek.</p>
<p><b>7. Jogaid.</b> A felhőmentést bármikor kikapcsolhatod, a felhőadataidat a „Felhő és mentés" menüpontban egy gombbal törölheted, a hozzájárulásodat visszavonhatod. Az adatokat visszaállíthatod ugyanarra az eszközre.</p>
<p><b>8. Korlátok.</b> A névtelen fiók egy telepítéshez kötődik: ha törlöd az app adatait vagy újratelepíted, a korábbi felhőmentés nem érhető el, és az inaktivitás után törlődik. Hibáért és adatvesztésért felelősséget nem vállalunk.</p>
<p><b>9. Módosítás.</b> A feltételek módosításakor újra el kell fogadnod őket a felhőmentés folytatásához.</p>`;
const cfgOk=()=>window.FIREBASE_CONFIG&&!/YOUR_/.test(FIREBASE_CONFIG.apiKey||"YOUR_");
const termsOk=()=>store.terms&&store.terms.v===TERMS_V;
const cloudOn=()=>!!(store.cloud&&store.cloud.on&&termsOk()&&!ckey&&!LOCKED&&cfgOk());
const CL={};
const loadJs=l=>l.reduce((p,u)=>p.then(()=>new Promise((a,b)=>{const s=document.createElement("script");s.src=u;s.onload=a;s.onerror=b;document.head.appendChild(s)})),Promise.resolve());
function fbInit(){if(CL.p)return CL.p;CL.p=(async()=>{if(!cfgOk())throw new Error("Firebase nincs beállítva");const B="https://www.gstatic.com/firebasejs/10.12.2/firebase-";await loadJs([B+"app-compat.js",B+"auth-compat.js",B+"firestore-compat.js",B+"messaging-compat.js"]);firebase.initializeApp(FIREBASE_CONFIG);const a=firebase.auth();let u=await new Promise(r=>{const f=a.onAuthStateChanged(x=>{f();r(x)})});if(!u)u=(await a.signInAnonymously()).user;CL.uid=u.uid;CL.ref=firebase.firestore().collection("users").doc(u.uid)})();CL.p.catch(()=>{CL.p=null});return CL.p}
async function pack(o){const j=JSON.stringify(o);if(!window.CompressionStream)return{d:j,z:0};const s=new Blob([j]).stream().pipeThrough(new CompressionStream("gzip"));return{d:bufB64(new Uint8Array(await new Response(s).arrayBuffer())),z:1}}
async function unpack(x){if(!x.z)return JSON.parse(x.d);const s=new Blob([b64Buf(x.d)]).stream().pipeThrough(new DecompressionStream("gzip"));return JSON.parse(await new Response(s).text())}
function rawData(){const o={};for(const k in store.t){const T=store.t[k];o[k]={days:T.days,start:T.start,g:T.profile.goal||0,c:T.profile.cost||0}}return o}
const TS=()=>firebase.firestore.FieldValue.serverTimestamp();
async function cloudSave(){try{await fbInit();const p=await pack(rawData());await CL.ref.set({d:p.d,z:p.z,v:APP_VER,tv:TERMS_V,upd:TS(),last:TS(),ping:null},{merge:true});store.cloud.at=Date.now();cloudSt()}catch(e){ERRS.push("cloud: "+e.message);cloudSt(e.message)}}
let cqT;function cloudQueue(){if(!cloudOn())return;clearTimeout(cqT);cqT=setTimeout(cloudSave,4000)}
async function cloudTouch(){if(!cloudOn()||!navigator.onLine)return;try{await fbInit();await CL.ref.set({last:TS(),ping:null},{merge:true})}catch(e){}}
{const _p=persist;persist=function(){_p.apply(this,arguments);cloudQueue()}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)cloudTouch()});
async function enablePush(){try{if(!("Notification" in window)){toast("Ez az eszköz nem támogatja az értesítést");return}await fbInit();if(await Notification.requestPermission()!=="granted"){toast("Az értesítés nincs engedélyezve");return}const reg=SWREG||await navigator.serviceWorker.ready;const tok=await firebase.messaging().getToken({vapidKey:FIREBASE_VAPID,serviceWorkerRegistration:reg});await CL.ref.set({tok},{merge:true});toast("Értesítések bekapcsolva")}catch(e){ERRS.push("push: "+e.message);toast("Az értesítés nem kapcsolható be")}}
async function cloudRestore(){try{await fbInit();const s=await CL.ref.get();if(!s.exists){toast("Nincs felhőmentés");return}if(!confirm("A felhőmentés felülírja az eszközön lévő naplót. Folytatod?"))return;const o=await unpack(s.data());for(const k in o){const T=store.t[k];if(!T)continue;T.days=o[k].days||{};T.start=o[k].start||T.start;T.profile.goal=o[k].g||0;T.profile.cost=o[k].c||0}persist();renderAll();toast("Visszaállítva")}catch(e){toast("A visszaállítás nem sikerült")}}
async function cloudDelete(){if(!confirm("Biztosan törlöd az összes felhőben tárolt adatodat? A készüléken lévő adatok megmaradnak."))return;try{await fbInit();await CL.ref.delete();try{await firebase.auth().currentUser.delete()}catch(e){}CL.p=null;store.cloud={on:false};persist();cloudSt();toast("Felhőadatok törölve")}catch(e){toast("A törlés nem sikerült")}}
function openTerms(after){const o=ovBox(TERMS_HTML+(termsOk()?'<p class="mute">Elfogadva.</p>':'<div class="row"><button class="main" id="tAcc">Elfogadom</button></div>'),"tmO");const b=o.querySelector("#tAcc");if(b)b.onclick=()=>{store.terms={v:TERMS_V,t:Date.now()};persist();o.remove();toast("Feltételek elfogadva");if(after)after()}}
function cloudSt(err){const e=$("clSt");if(!e)return;e.textContent=err?"Hiba: "+err:(cloudOn()?"Bekapcsolva"+(store.cloud.at?" · utolsó mentés: "+new Date(store.cloud.at).toLocaleString("hu-HU"):""):"Kikapcsolva")}
function openCloud(){const o=ovBox('<h2>Felhő és mentés</h2><p class="mute" id="clSt"></p>'+(cfgOk()?"":'<p class="mute">A Firebase még nincs beállítva (firebase-config.js).</p>')+(ckey?'<p class="mute">Helyi titkosítás mellett a felhőmentés szünetel.</p>':"")+'<div class="row"><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="clOn"> Automatikus felhőmentés</label></div><div class="row"><button id="clPush">Értesítések engedélyezése („Itt vagy még?")</button></div><div class="row"><button id="clNow">Mentés most</button><button id="clRes">Visszaállítás</button></div><div class="row"><button id="clDel">Felhőadatok törlése</button></div><div class="row"><button id="clTerms">Felhasználási feltételek</button></div>',"clO");
const on=o.querySelector("#clOn");on.checked=!!(store.cloud&&store.cloud.on);
on.onchange=()=>{const set=()=>{store.cloud=Object.assign(store.cloud||{},{on:on.checked});persist();cloudSt();if(on.checked)cloudSave()};if(on.checked&&!termsOk()){on.checked=false;openTerms(()=>{on.checked=true;set()});return}set()};
o.querySelector("#clPush").onclick=()=>termsOk()?enablePush():openTerms(enablePush);
o.querySelector("#clNow").onclick=()=>cloudOn()?cloudSave():toast("Előbb kapcsold be a felhőmentést");
o.querySelector("#clRes").onclick=()=>termsOk()?cloudRestore():toast("Előbb fogadd el a feltételeket");
o.querySelector("#clDel").onclick=cloudDelete;o.querySelector("#clTerms").onclick=()=>openTerms();cloudSt()}
TOOLS.cloud=openCloud;TOOLS.terms=()=>openTerms();
MENU.push({a:"cloud",t:"Felhő és mentés"},{a:"terms",t:"Felhasználási feltételek"});renderMenus();
cloudTouch();

/* Darsi — adhkar après chaque prière (2026-11-29), du matin et du soir (2026-11-30).
   Heures calculées dans le téléphone (Ligue islamique mondiale : Fajr 18°, Isha 17°, Asr shafi'ite),
   à partir de la position de la Qibla. Elles servent seulement à proposer les adhkar, pas à annoncer la prière.
   - Pastille qui pulse sur l'Accueil et Découvrir, de l'heure de la prière jusqu'à 1 h 30 après.
   - Notification facultative environ 20 min après chaque prière (7 jours programmés, refaits à chaque ouverture). */
'use strict';
const PR_TXT={
 fr:{pr_pastille:"Adhkar après {p}",pr_corps:"Quelques minutes pour les adhkar après la prière.",pr_rappel:"Adhkar après chaque prière, matin et soir",pr_rappelT:"Une notification environ 20 minutes après chaque prière, et une pour les adhkar du matin et du soir. Heures calculées selon ta position, à titre indicatif.",pr_matin:"Adhkar du matin",pr_soir:"Adhkar du soir",pr_matinC:"Le moment des adhkar du matin.",pr_soirC:"Le moment des adhkar du soir."},
 en:{pr_pastille:"Adhkar after {p}",pr_corps:"A few minutes for the adhkar after the prayer.",pr_rappel:"Adhkar after each prayer, morning and evening",pr_rappelT:"A notification about 20 minutes after each prayer, plus one for the morning and evening adhkar. Times are calculated from your location, as a guide.",pr_matin:"Morning adhkar",pr_soir:"Evening adhkar",pr_matinC:"Time for the morning adhkar.",pr_soirC:"Time for the evening adhkar."},
 ar:{pr_pastille:"أذكار بعد {p}",pr_corps:"دقائق قليلة لأذكار ما بعد الصلاة.",pr_rappel:"الأذكار بعد كل صلاة، صباحًا ومساءً",pr_rappelT:"إشعار بعد كل صلاة بنحو 20 دقيقة، وإشعار لأذكار الصباح والمساء. الأوقات محسوبة حسب موقعك، للاستئناس.",pr_matin:"أذكار الصباح",pr_soir:"أذكار المساء",pr_matinC:"حان وقت أذكار الصباح.",pr_soirC:"حان وقت أذكار المساء."},
 id:{pr_pastille:"Zikir setelah {p}",pr_corps:"Beberapa menit untuk zikir setelah salat.",pr_rappel:"Zikir setelah salat, pagi dan petang",pr_rappelT:"Notifikasi sekitar 20 menit setelah setiap salat, serta untuk zikir pagi dan petang. Waktu dihitung dari lokasimu, sebagai panduan.",pr_matin:"Zikir pagi",pr_soir:"Zikir petang",pr_matinC:"Waktunya zikir pagi.",pr_soirC:"Waktunya zikir petang."},
 tr:{pr_pastille:"{p} sonrası zikirler",pr_corps:"Namazdan sonraki zikirler için birkaç dakika.",pr_rappel:"Namaz sonrası, sabah ve akşam zikirleri",pr_rappelT:"Her namazdan yaklaşık 20 dakika sonra bir bildirim, ayrıca sabah ve akşam zikirleri için birer bildirim. Vakitler konumuna göre yaklaşık olarak hesaplanır.",pr_matin:"Sabah zikirleri",pr_soir:"Akşam zikirleri",pr_matinC:"Sabah zikirlerinin vakti.",pr_soirC:"Akşam zikirlerinin vakti."},
 de:{pr_pastille:"Adhkar nach {p}",pr_corps:"Ein paar Minuten für die Adhkar nach dem Gebet.",pr_rappel:"Adhkar nach jedem Gebet, morgens und abends",pr_rappelT:"Eine Benachrichtigung etwa 20 Minuten nach jedem Gebet, dazu je eine für die Morgen- und Abend-Adhkar. Die Zeiten werden aus deinem Standort berechnet, als Orientierung.",pr_matin:"Morgen-Adhkar",pr_soir:"Abend-Adhkar",pr_matinC:"Zeit für die Morgen-Adhkar.",pr_soirC:"Zeit für die Abend-Adhkar."},
 nl:{pr_pastille:"Adhkar na {p}",pr_corps:"Een paar minuten voor de adhkar na het gebed.",pr_rappel:"Adhkar na elk gebed, 's ochtends en 's avonds",pr_rappelT:"Een melding ongeveer 20 minuten na elk gebed, en een voor de ochtend- en avond-adhkar. Tijden berekend op basis van je locatie, ter indicatie.",pr_matin:"Ochtend-adhkar",pr_soir:"Avond-adhkar",pr_matinC:"Tijd voor de ochtend-adhkar.",pr_soirC:"Tijd voor de avond-adhkar."},
 es:{pr_pastille:"Adhkar después de {p}",pr_corps:"Unos minutos para los adhkar después de la oración.",pr_rappel:"Adhkar tras cada oración, mañana y tarde",pr_rappelT:"Una notificación unos 20 minutos después de cada oración, y otra para los adhkar de la mañana y de la tarde. Horas calculadas según tu ubicación, como orientación.",pr_matin:"Adhkar de la mañana",pr_soir:"Adhkar de la tarde",pr_matinC:"Es el momento de los adhkar de la mañana.",pr_soirC:"Es el momento de los adhkar de la tarde."},
 it:{pr_pastille:"Adhkar dopo {p}",pr_corps:"Qualche minuto per gli adhkar dopo la preghiera.",pr_rappel:"Adhkar dopo ogni preghiera, mattina e sera",pr_rappelT:"Una notifica circa 20 minuti dopo ogni preghiera, più una per gli adhkar del mattino e della sera. Orari calcolati in base alla tua posizione, a titolo indicativo.",pr_matin:"Adhkar del mattino",pr_soir:"Adhkar della sera",pr_matinC:"È il momento degli adhkar del mattino.",pr_soirC:"È il momento degli adhkar della sera."}
};
Object.keys(PR_TXT).forEach(l=>Object.assign(I18N[l],PR_TXT[l]));

/* ---------- Heures du jour ---------- */
function prHeures(jour,lat,lon){
  const r=Math.PI/180,sin=x=>Math.sin(x*r),cos=x=>Math.cos(x*r),tan=x=>Math.tan(x*r),fix=(a,b)=>(a%b+b)%b;
  const y=jour.getFullYear(),m=jour.getMonth(),d=jour.getDate(),tz=-new Date(y,m,d,12).getTimezoneOffset()/60;
  const D=Date.UTC(y,m,d,12)/864e5+2440587.5-lon/360-2451545;
  const g=fix(357.529+.98560028*D,360),q=fix(280.459+.98564736*D,360),L=fix(q+1.915*sin(g)+.02*sin(2*g),360),e=23.439-3.6e-7*D;
  const RA=fix(Math.atan2(cos(e)*sin(L),cos(L))/r/15,24),dec=Math.asin(sin(e)*sin(L))/r,eqt=fix(q/15-RA+12,24)-12;
  const midi=12+tz-lon/15-eqt,T=alt=>Math.acos((sin(alt)-sin(dec)*sin(lat))/(cos(dec)*cos(lat)))/r/15;
  const lever=midi-T(-.833),coucher=midi+T(-.833),nuit=24-(coucher-lever);
  let fajr=midi-T(-18),isha=midi+T(-17);
  if(isNaN(fajr)||lever-fajr>nuit*18/60)fajr=lever-nuit*18/60;   // hautes latitudes : part de la nuit
  if(isNaN(isha)||isha-coucher>nuit*17/60)isha=coucher+nuit*17/60;
  const asr=midi+T(Math.atan(1/(1+tan(Math.abs(lat-dec))))/r),h=x=>new Date(y,m,d,0,0,Math.round(x*3600));
  return {fajr:h(fajr),lever:h(lever),dhuhr:h(midi),asr:h(asr),maghrib:h(coucher),isha:h(isha)};
}
const PR_NOMS=['fajr','dhuhr','asr','maghrib','isha'];
// Matin : de Fajr à Dhuhr ; soir : d'Asr à Isha (2026-11-30). Les adhkar de la prière passent d'abord.
const prGroupe=m=>DHIKR.find(g=>g.m===m).l,prGroupeFini=m=>prGroupe(m).every(dhFini);
function prMaintenant(){const L=lieuQibla();if(!L)return null;const H=prHeures(new Date(),L.lat,L.lon),n=new Date();
  for(const p of PR_NOMS){const fin=Math.min(+H[p]+90*6e4,p==='fajr'?+H.lever:Infinity);
    if(n>=H[p]&&n<fin&&!dhFini(dhTrouve(p)))return p}
  if(n>=H.fajr&&n<H.dhuhr&&!prGroupeFini('matin'))return 'matin';
  if(n>=H.asr&&n<H.isha&&!prGroupeFini('soir'))return 'soir';
  return null}
const prTitre=p=>p==='matin'||p==='soir'?t('pr_'+p):t('pr_pastille',{p:t('dh_'+p)});
function prOuvrir(p){if(p==='matin'||p==='soir'){const d=prGroupe(p).find(x=>!dhFini(x))||prGroupe(p)[0];ouvrirCompteur(d.id)}else ouvrirCompteur(p)}

/* ---------- Pastille ---------- */
function prMaj(){
  const vue=['accueil','decouvrir'].find(e=>$('e-'+e).classList.contains('actif')),p=vue&&S.demarre?prMaintenant():null;let b=$('pr-pastille');
  document.body.classList.toggle('avec-pastille',!!p&&vue==='decouvrir');
  if(!p){if(b)b.remove();return}
  const logo=vue==='accueil'&&document.querySelector('#e-accueil .marque h1');   // Accueil : à côté du logo ; Découvrir : en haut de l'écran
  if(!b||(!!logo)!==b.classList.contains('dans')){if(b)b.remove();
    if(logo)logo.insertAdjacentHTML('afterend','<button class="pr-pastille dans" id="pr-pastille"></button>');
    else document.body.insertAdjacentHTML('beforeend','<button class="pr-pastille" id="pr-pastille"></button>');b=$('pr-pastille')}
  b.innerHTML=`<i></i>${ic('doua','sm')}<span>${prTitre(p)}</span>`;
  b.onclick=()=>{DH_RETOUR=vue==='decouvrir'?'retourFil()':"aller('accueil')";prOuvrir(p)};
}
const _prAller=aller;
aller=function(nom){_prAller(nom);prMaj()};
setInterval(prMaj,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)prMaj()});
prMaj();

/* ---------- Notifications ---------- */
const PR_ID=72000,PR_JOURS=7,PR_APRES=20,PR_MS=45;
function prListe(){const L=lieuQibla();if(!L)return [];const n=new Date(),out=[];
  for(let j=0;j<PR_JOURS;j++){const jour=new Date(n.getFullYear(),n.getMonth(),n.getDate()+j),H=prHeures(jour,L.lat,L.lon);
    PR_NOMS.forEach((p,k)=>{const at=new Date(+H[p]+PR_APRES*6e4);if(at<=n||(j===0&&dhFini(dhTrouve(p))))return;
      out.push({id:PR_ID+j*10+k,isExactNotification:false,title:t('pr_pastille',{p:t('dh_'+p)}),body:t('pr_corps'),schedule:{at,allowWhileIdle:true},extra:{pr:p}})});
    [['matin',H.fajr,5],['soir',H.asr,6]].forEach(([m,h,k])=>{const at=new Date(+h+PR_MS*6e4);if(at<=n||(j===0&&prGroupeFini(m)))return;   // après la notification de la prière
      out.push({id:PR_ID+j*10+k,isExactNotification:false,title:t('pr_'+m),body:t('pr_'+m+'C'),schedule:{at,allowWhileIdle:true},extra:{pr:m}})})}
  return out}
let PR_FILE=Promise.resolve();
function prProgrammer(){return PR_FILE=PR_FILE.then(async()=>{const P=rsPlugin();if(!P)return;
  try{await P.cancel({notifications:Array.from({length:PR_JOURS*10},(_,k)=>({id:PR_ID+k}))});
    if(S.rappelPr){const L=prListe();if(L.length)await P.schedule({notifications:L})}}catch(e){}})}
const prCase=()=>rsPlugin()?`<div class="carte"><div class="ligne-theme" role="switch" aria-checked="${!!S.rappelPr}" id="pr-rappel" onclick="prBasculer()"><div class="pastille">${ic('doua')}</div>
  <div class="milieu"><b>${t('pr_rappel')}</b><div class="petit">${t('pr_rappelT')}</div></div><span class="rs-inter${S.rappelPr?' oui':''}"><i></i></span></div></div>`:'';
async function prBasculer(){const P=rsPlugin();if(!P)return;
  if(!S.rappelPr){let p={};try{p=await P.requestPermissions()}catch(e){}if(p.display!=='granted'){toast(t('rs_refus'));return}}
  S.rappelPr=!S.rappelPr;sauver();prProgrammer();const z=$('pr-rappel');if(z)z.parentElement.outerHTML=prCase()}
const _prParam=ouvrirParametres;
ouvrirParametres=function(s){_prParam(s);const c=$('e-parametres').querySelector('.carte');if(c)c.insertAdjacentHTML('afterend',prCase())};
if(rsPlugin()){
  setTimeout(prProgrammer,4000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.rappelPr)prProgrammer()});
  rsPlugin().addListener('localNotificationActionPerformed',a=>{const p=a&&a.notification&&a.notification.extra&&a.notification.extra.pr;
    if(p&&S.demarre)setTimeout(()=>{DH_RETOUR="aller('accueil')";prOuvrir(p)},60)});
}

/* Darsi — section « Notifications » des Paramètres (2026-12-15, maquette MAQUETTES_WIDGETS/maquette_notifications_parametres.png).
   Regroupe : adhkar (prieres.js), quiz du jour en famille (nouveau, ici), rupture du jeûne (ramadan-soir.js).
   Rappel du quiz : chaque jour à l'heure choisie (20:00 par défaut), seulement si le quiz du groupe n'est pas encore joué ;
   pendant le Ramadan, 30 min après le Maghrib. Notifications locales, programmées 7 jours d'avance, sans serveur. */
'use strict';
const NQ_TXT={
 fr:{nt_titre:"Notifications",nt_adhkar:"Adhkar",nt_quiz:"Quiz en famille",nt_quizT:"à {h} si pas encore joué",nt_quizR:"Ramadan : après le Maghrib",nt_rupture:"Rupture du jeûne",nq_titre:"Le quiz du jour t'attend",nq_corps:"Ta famille a déjà commencé ? Quelques minutes suffisent."},
 en:{nt_titre:"Notifications",nt_adhkar:"Adhkar",nt_quiz:"Family quiz",nt_quizT:"at {h} if not played yet",nt_quizR:"Ramadan: after Maghrib",nt_rupture:"Breaking the fast",nq_titre:"Today's quiz is waiting",nq_corps:"Has your family started? A few minutes is all it takes."},
 ar:{nt_titre:"الإشعارات",nt_adhkar:"الأذكار",nt_quiz:"مسابقة العائلة",nt_quizT:"الساعة {h} إن لم تلعب بعد",nt_quizR:"رمضان: بعد المغرب",nt_rupture:"الإفطار",nq_titre:"مسابقة اليوم في انتظارك",nq_corps:"هل بدأت عائلتك؟ تكفي دقائق قليلة."},
 id:{nt_titre:"Notifikasi",nt_adhkar:"Zikir",nt_quiz:"Kuis keluarga",nt_quizT:"pukul {h} jika belum bermain",nt_quizR:"Ramadan: setelah Magrib",nt_rupture:"Berbuka puasa",nq_titre:"Kuis hari ini menunggumu",nq_corps:"Keluargamu sudah mulai? Cukup beberapa menit."},
 ms:{nt_titre:"Pemberitahuan",nt_adhkar:"Zikir",nt_quiz:"Kuiz keluarga",nt_quizT:"pada {h} jika belum bermain",nt_quizR:"Ramadan: selepas Maghrib",nt_rupture:"Berbuka puasa",nq_titre:"Kuiz hari ini menantimu",nq_corps:"Keluargamu sudah mula? Beberapa minit sahaja."},
 tr:{nt_titre:"Bildirimler",nt_adhkar:"Zikirler",nt_quiz:"Aile yarışması",nt_quizT:"henüz oynamadıysan saat {h}",nt_quizR:"Ramazan: akşam namazından sonra",nt_rupture:"İftar",nq_titre:"Günün yarışması seni bekliyor",nq_corps:"Ailen başladı mı? Birkaç dakika yeter."},
 de:{nt_titre:"Benachrichtigungen",nt_adhkar:"Adhkar",nt_quiz:"Familienquiz",nt_quizT:"um {h}, falls noch nicht gespielt",nt_quizR:"Ramadan: nach Maghrib",nt_rupture:"Fastenbrechen",nq_titre:"Das Quiz des Tages wartet",nq_corps:"Hat deine Familie schon angefangen? Ein paar Minuten genügen."},
 nl:{nt_titre:"Meldingen",nt_adhkar:"Adhkar",nt_quiz:"Familiequiz",nt_quizT:"om {h} als je nog niet hebt gespeeld",nt_quizR:"Ramadan: na Maghrib",nt_rupture:"Iftar",nq_titre:"De quiz van vandaag wacht op je",nq_corps:"Is je familie al begonnen? Een paar minuten is genoeg."},
 es:{nt_titre:"Notificaciones",nt_adhkar:"Adhkar",nt_quiz:"Quiz en familia",nt_quizT:"a las {h} si aún no has jugado",nt_quizR:"Ramadán: después del Magrib",nt_rupture:"Ruptura del ayuno",nq_titre:"El quiz del día te espera",nq_corps:"¿Tu familia ya empezó? Bastan unos minutos."},
 it:{nt_titre:"Notifiche",nt_adhkar:"Adhkar",nt_quiz:"Quiz in famiglia",nt_quizT:"alle {h} se non hai ancora giocato",nt_quizR:"Ramadan: dopo il Maghrib",nt_rupture:"Rottura del digiuno",nq_titre:"Il quiz del giorno ti aspetta",nq_corps:"La tua famiglia ha già iniziato? Bastano pochi minuti."},
 ur:{nt_titre:"اطلاعات",nt_adhkar:"اذکار",nt_quiz:"خاندانی کوئز",nt_quizT:"{h} بجے اگر ابھی نہیں کھیلا",nt_quizR:"رمضان: مغرب کے بعد",nt_rupture:"افطار",nq_titre:"آج کا کوئز آپ کا منتظر ہے",nq_corps:"کیا آپ کے گھر والوں نے شروع کر دیا؟ چند منٹ کافی ہیں۔"},
 bn:{nt_titre:"বিজ্ঞপ্তি",nt_adhkar:"যিকির",nt_quiz:"পারিবারিক কুইজ",nt_quizT:"{h}-এ, যদি এখনও না খেলে থাকো",nt_quizR:"রমজান: মাগরিবের পরে",nt_rupture:"ইফতার",nq_titre:"আজকের কুইজ তোমার অপেক্ষায়",nq_corps:"তোমার পরিবার কি শুরু করেছে? কয়েক মিনিটই যথেষ্ট।"},
 fa:{nt_titre:"اعلان‌ها",nt_adhkar:"اذکار",nt_quiz:"مسابقهٔ خانوادگی",nt_quizT:"ساعت {h} اگر هنوز بازی نکرده‌ای",nt_quizR:"رمضان: بعد از مغرب",nt_rupture:"افطار",nq_titre:"مسابقهٔ امروز منتظر توست",nq_corps:"خانواده‌ات شروع کرده؟ چند دقیقه کافی است."},
 ru:{nt_titre:"Уведомления",nt_adhkar:"Азкары",nt_quiz:"Семейная викторина",nt_quizT:"в {h}, если ещё не играл",nt_quizR:"Рамадан: после магриба",nt_rupture:"Разговение",nq_titre:"Викторина дня ждёт тебя",nq_corps:"Твоя семья уже начала? Хватит нескольких минут."},
 ha:{nt_titre:"Sanarwa",nt_adhkar:"Azkar",nt_quiz:"Gasar iyali",nt_quizT:"da {h} idan ba ka yi ba tukuna",nt_quizR:"Ramadan: bayan Magriba",nt_rupture:"Buɗe baki",nq_titre:"Gasar yau tana jiranka",nq_corps:"Iyalinka sun fara? Mintuna kaɗan sun isa."},
 sw:{nt_titre:"Arifa",nt_adhkar:"Adhkar",nt_quiz:"Chemsha bongo ya familia",nt_quizT:"saa {h} kama bado hujacheza",nt_quizR:"Ramadhani: baada ya Magharibi",nt_rupture:"Kufuturu",nq_titre:"Chemsha bongo ya leo inakusubiri",nq_corps:"Familia yako imeshaanza? Dakika chache zinatosha."}
};
Object.keys(NQ_TXT).forEach(l=>{if(I18N[l])Object.assign(I18N[l],NQ_TXT[l])});

const NQ_ID=73000,NQ_JOURS=7,NQ_APRES_MAGHRIB=30;
const nqHeure=()=>/^\d\d:\d\d$/.test(S.rappelQzH||'')?S.rappelQzH:'20:00';
function nqRamadan(d){const c=dateCle(d);return RAMADANS.some(R=>{const j=Math.round((new Date(c+'T12:00:00')-new Date(R.debut+'T12:00:00'))/864e5);return j>=0&&j<ramDuree(R)})}
/** Heure du rappel pour un jour donné : 30 min après le Maghrib pendant le Ramadan (si la position est connue), sinon l'heure choisie. */
function nqQuand(jour){
  if(nqRamadan(jour)){const L=lieuQibla();if(L){const m=prHeures(jour,L.lat,L.lon).maghrib;if(m&&!isNaN(m))return new Date(m.getTime()+NQ_APRES_MAGHRIB*6e4)}}
  const [h,mi]=nqHeure().split(':').map(Number);return new Date(jour.getFullYear(),jour.getMonth(),jour.getDate(),h,mi);
}
function nqListe(){
  if(!S.gl||!S.rappelQz)return [];
  const n=new Date(),out=[];
  for(let j=0;j<NQ_JOURS;j++){
    const jour=new Date(n.getFullYear(),n.getMonth(),n.getDate()+j),at=nqQuand(jour);
    if(at<=n)continue;
    if(j===0&&S.gl.joue===dateCle(jour))continue;   // déjà joué aujourd'hui : pas de rappel
    out.push({id:NQ_ID+j,isExactNotification:false,title:t('nq_titre'),body:t('nq_corps'),schedule:{at,allowWhileIdle:true},extra:{lien:'famille'}});
  }
  return out;
}
let NQ_FILE=Promise.resolve();
function nqProgrammer(){return NQ_FILE=NQ_FILE.then(async()=>{const P=rsPlugin();if(!P)return;
  try{await P.cancel({notifications:Array.from({length:NQ_JOURS},(_,k)=>({id:NQ_ID+k}))});
    const L=nqListe();if(L.length)await P.schedule({notifications:L})}catch(e){}})}

// ---------- la carte des Paramètres ----------
const ntLigne=(id,icone,titre,on,extra='')=>`<div class="ligne-theme" role="switch" aria-checked="${!!on}" id="nt-${id}" onclick="ntBasculer('${id}',event)">
  <div class="pastille">${ic(icone)}</div><div class="milieu"><b>${titre}</b>${extra}</div><span class="rs-inter${on?' oui':''}"><i></i></span></div>`;
function ntCarte(){
  if(!rsPlugin())return '';
  const q=S.gl?ntLigne('qz','famille',t('nt_quiz'),S.rappelQz,S.rappelQz?`<div class="petit">${t('nt_quizT',{h:`<input type="time" class="nq-heure" value="${nqHeure()}" aria-label="${t('nt_quiz')}" onclick="event.stopPropagation()" onchange="nqChoisirHeure(this.value)">`})}${nqRamadan(new Date())?' · '+t('nt_quizR'):''}</div>`:''):'';
  return `<div class="carte" id="p-notifs"><h3 class="titre-carte">${t('nt_titre')}</h3>${ntLigne('pr','doua',t('nt_adhkar'),S.rappelPr)}${q}${ntLigne('rs','lune',t('nt_rupture'),S.rappelRam)}</div>`;
}
function ntRedessiner(){const z=$('p-notifs');if(z)z.outerHTML=ntCarte()}
async function ntBasculer(k,e){
  if(e&&e.target&&e.target.classList&&e.target.classList.contains('nq-heure'))return;
  if(k==='pr')await prBasculer();
  else if(k==='rs')await rsBasculer();
  else{const P=rsPlugin();if(!P)return;
    if(!S.rappelQz){let p={};try{p=await P.requestPermissions()}catch(x){}if(p.display!=='granted'){toast(t('rs_refus'));return}}
    S.rappelQz=!S.rappelQz;sauver();nqProgrammer()}
  vibrer(10);ntRedessiner();
}
function nqChoisirHeure(v){if(!/^\d\d:\d\d$/.test(v))return;S.rappelQzH=v;sauver();nqProgrammer()}

// Paramètres : la case « adhkar » de prieres.js est remplacée par la section Notifications (même place, sous le profil)
const _ntParam=ouvrirParametres;
ouvrirParametres=function(s){_ntParam(s);const v=$('pr-rappel');if(v)v.closest('.carte').remove();
  const c=$('e-parametres').querySelector('.carte');if(c)c.insertAdjacentHTML('afterend',ntCarte())};
// Après un quiz joué, un groupe rejoint ou quitté : rappels à jour (celui d'aujourd'hui part si le quiz est fait)
const _nqVoirFin=glVoirFin;glVoirFin=async function(){const r=await _nqVoirFin.apply(this,arguments);nqProgrammer();return r};
const _nqVoir=glVoir;glVoir=async function(){const r=await _nqVoir.apply(this,arguments);nqProgrammer();return r};
const _nqQuitter=glQuitter;glQuitter=function(){const r=_nqQuitter.apply(this,arguments);setTimeout(nqProgrammer,1500);return r};
if(rsPlugin())setTimeout(nqProgrammer,3500);   // à chaque ouverture : date, langue et Ramadan à jour
if(rsPlugin())rsPlugin().addListener('localNotificationActionPerformed',a=>{const l=a&&a.notification&&a.notification.extra&&a.notification.extra.lien;
  if(l==='famille'&&S.demarre)setTimeout(()=>ouvrirFamille(),300)});

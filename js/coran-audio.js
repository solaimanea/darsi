/* Darsi — écouter les versets du Coran (2026-11-30).
   Récitation de Mishary Alafasy, un fichier par verset, servi gratuitement par everyayah.com (CORS ouvert).
   Chaque verset écouté est gardé dans le téléphone (cache « coran-audio », hors du nettoyage du service worker) :
   la 2e écoute marche sans réseau. Rien n'est téléchargé tant qu'on n'appuie pas sur le bouton.
   Le bouton est ajouté là où un verset s'affiche : leçons (sources), invocations, dhikr, cartes de Découvrir. */
'use strict';
const CA_TXT={
 fr:{ca_ecouter:"Écouter",ca_pause:"Pause",ca_hors:"Connexion nécessaire pour la première écoute de ce verset.",ca_titre:"Récitation : Mishary Alafasy"},
 en:{ca_ecouter:"Listen",ca_pause:"Pause",ca_hors:"An internet connection is needed the first time you play this verse.",ca_titre:"Recitation: Mishary Alafasy"},
 ar:{ca_ecouter:"استمع",ca_pause:"إيقاف مؤقت",ca_hors:"يلزم الاتصال بالإنترنت عند أول استماع لهذه الآية.",ca_titre:"تلاوة: مشاري العفاسي"},
 id:{ca_ecouter:"Dengarkan",ca_pause:"Jeda",ca_hors:"Perlu koneksi internet saat pertama kali memutar ayat ini.",ca_titre:"Bacaan: Mishary Alafasy"},ms:{"ca_ecouter":"Dengar","ca_pause":"Jeda","ca_hors":"Sambungan internet diperlukan semasa kali pertama ayat ini dimainkan.","ca_titre":"Bacaan: Mishary Alafasy"},ur:{"ca_ecouter":"سنیں","ca_pause":"روکیں","ca_hors":"اس آیت کو پہلی بار سننے کے لیے انٹرنیٹ کنکشن درکار ہے۔","ca_titre":"تلاوت: مشاری العفاسی"},bn:{"ca_ecouter":"শুনুন","ca_pause":"বিরতি","ca_hors":"এই আয়াত প্রথমবার শুনতে ইন্টারনেট সংযোগ লাগবে।","ca_titre":"তিলাওয়াত: মিশারি আলাফাসি"},fa:{"ca_ecouter":"گوش دهید","ca_pause":"توقف","ca_hors":"برای نخستین پخش این آیه به اینترنت نیاز است.","ca_titre":"تلاوت: مشاری العفاسی"},ru:{"ca_ecouter":"Слушать","ca_pause":"Пауза","ca_hors":"Для первого прослушивания этого аята нужен интернет.","ca_titre":"Чтение: Мишари Алафаси"},ha:{"ca_ecouter":"Saurara","ca_pause":"Dakata","ca_hors":"Ana buƙatar intanet a karon farko da za a kunna wannan aya.","ca_titre":"Karatu: Mishary Alafasy"},sw:{"ca_ecouter":"Sikiliza","ca_pause":"Simamisha","ca_hors":"Unahitaji intaneti mara ya kwanza unapocheza aya hii.","ca_titre":"Kisomo: Mishary Alafasy"},
 tr:{ca_ecouter:"Dinle",ca_pause:"Duraklat",ca_hors:"Bu ayeti ilk kez dinlemek için internet bağlantısı gerekir.",ca_titre:"Tilavet: Mişari Alafasi"},
 de:{ca_ecouter:"Anhören",ca_pause:"Pause",ca_hors:"Beim ersten Abspielen dieses Verses ist eine Internetverbindung nötig.",ca_titre:"Rezitation: Mishary Alafasy"},
 nl:{ca_ecouter:"Luisteren",ca_pause:"Pauze",ca_hors:"De eerste keer dat je dit vers afspeelt is internet nodig.",ca_titre:"Recitatie: Mishary Alafasy"},
 es:{ca_ecouter:"Escuchar",ca_pause:"Pausa",ca_hors:"Se necesita conexión la primera vez que escuchas este versículo.",ca_titre:"Recitación: Mishary Alafasy"},
 it:{ca_ecouter:"Ascolta",ca_pause:"Pausa",ca_hors:"Serve una connessione la prima volta che ascolti questo versetto.",ca_titre:"Recitazione: Mishary Alafasy"}
};
Object.keys(CA_TXT).forEach(l=>Object.assign(I18N[l],CA_TXT[l]));

const CA={a:new Audio(),liste:null,i:0,url:null,jeton:0};CA.a.crossOrigin='anonymous';   // nécessaire pour le fondu Web Audio
const caPad=n=>String(n).padStart(3,'0');
// 2026-11-30 : fichiers de quran.com (même récitation Alafasy) : leurs minutages mot à mot font avancer la loupe
const caAdresse=c=>{const[s,v]=c.split(':');return `https://verses.quran.com/Alafasy/mp3/${caPad(s)}${caPad(v)}.mp3`};
// Clés « s:v » à lire ; la basmala (1:1) passe devant le 1er verset d'une sourate quand le texte l'affiche
function caCles(cles,basmala){return cles.flatMap((c,i)=>{const[s,v]=c.split(':').map(Number);
  return (v===1&&s!==1&&s!==9)||(i===0&&basmala)?['1:1',c]:[c]})}
async function caFichier(c){if(typeof caches==='undefined')throw 0;return caFichierCache(c)}
function caBouton(cles,basmala){if(!cles||!cles.length)return '';const L=caCles(cles,basmala).join(','),on=CA.liste===L&&!CA.a.paused;
  return `<button class="ca-btn${on?' joue':''}" data-ca="${L}" onclick="event.stopPropagation();caBasculer(this)" aria-label="${t(on?'ca_pause':'ca_ecouter')}" title="${esc(t('ca_titre'))}">${caIcone(on)}</button>`}
const caIcone=on=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="ic sm">${on?'<rect x="6.5" y="5" width="3.6" height="14" rx="1"/><rect x="13.9" y="5" width="3.6" height="14" rx="1"/>':'<path d="M7.5 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.4L8.7 4.5a.8.8 0 0 0-1.2.7z"/>'}</svg>`;
function caEtat(){const on=!CA.a.paused&&!!CA.liste;
  document.querySelectorAll('.ca-btn:not(.dv-mini)').forEach(b=>{const j=on&&b.dataset.ca===CA.liste;b.classList.toggle('joue',j);b.innerHTML=caIcone(j);b.setAttribute('aria-label',t(j?'ca_pause':'ca_ecouter'))})}
function caArreter(){CA.jeton++;caSuiviFin();CA.a.pause();CA.liste=null;if(CA.url&&CA.url.startsWith('blob:'))URL.revokeObjectURL(CA.url);CA.url=null;caEtat()}
// 2026-12-04 : lecture lancée TOUT DE SUITE dans l'appui (adresse directe). Avant, play() venait après fetch/cache :
// l'iPhone le refusait (hors du geste) → « connexion nécessaire ». Le cache se remplit en arrière-plan (écoute hors ligne).
function caGarder(c){if(typeof caches==='undefined')return;const u=caAdresse(c);
  caches.open('coran-audio').then(k=>k.match(u).then(r=>r||fetch(u).then(x=>{if(x.ok)return k.put(u,x)}))).catch(()=>{})}
function caJouer(i){const j=++CA.jeton,L=CA.liste.split(','),c=L[i];CA.i=i;
  if(CA.url&&CA.url.startsWith('blob:'))URL.revokeObjectURL(CA.url);CA.url=caAdresse(c);CA.a.src=CA.url;
  const p=CA.a.play();if(p)p.then(()=>{if(j!==CA.jeton)return;caGarder(c);if(L[i+1])caGarder(L[i+1])}).catch(e=>{if(j!==CA.jeton)return;
    if(e&&e.name==='AbortError')return;if(e&&e.name==='NotAllowedError'){caArreter();return}caHorsLigne(i,j)});
  caEtat()}
// Pas de réseau : on reprend le verset gardé dans le téléphone
async function caHorsLigne(i,j){try{const L=CA.liste.split(','),u=await caFichier(L[i]);if(j!==CA.jeton)return;
  if(!u.startsWith('blob:'))throw 0;CA.url=u;CA.a.src=u;await CA.a.play()}catch(e){if(j===CA.jeton){caArreter();toast(t('ca_hors'))}}}
CA.a.addEventListener('error',()=>{if(CA.liste&&CA.url&&!CA.url.startsWith('blob:'))caHorsLigne(CA.i,CA.jeton)});
async function caFichierCache(c){const u=caAdresse(c),k=await caches.open('coran-audio'),r=await k.match(u);if(!r)throw 0;return URL.createObjectURL(await r.blob())}
function caBasculer(b){const L=b.dataset.ca;
  if(CA.liste===L){if(CA.a.paused)CA.a.play().catch(()=>{});else CA.a.pause();return caEtat()}
  caArreter();CA.zone=b.closest('.fc-in,.dh-carte,#dh-corps,.invocation,.source,.carte');const g=caGain();if(g){if(CA.ctx.state!=='running')CA.ctx.resume().catch(()=>{});g.gain.setValueAtTime(1,CA.ctx.currentTime)}CA.liste=L;caSession();caSuiviPrep();caJouer(0)}
// Fondu (2026-11-30) : sur iPhone, audio.volume est ignoré → passage par Web Audio (gain), créé au premier appui
// 2026-12-02 : passé par Web Audio, le son est coupé par le mode silencieux de l'iPhone (catégorie « ambient ») → « playback » comme une vraie lecture
function caSession(){try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}}
function caGain(){if(CA.g!==undefined)return CA.g;CA.g=null;if(/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document)return null;   // 2026-12-04 : iPhone/iPad sans Web Audio (après une mise en veille le contexte restait « interrupted » → muet)   // vieil iOS : pas de Web Audio (sinon muet en silencieux), coupure sans fondu
  try{caSession();const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
  CA.ctx=new C();const s=CA.ctx.createMediaElementSource(CA.a);CA.g=CA.ctx.createGain();s.connect(CA.g).connect(CA.ctx.destination)}catch(e){CA.g=null}return CA.g}
function caFondu(ms=1100){if(!CA.liste||CA.a.paused){if(CA.liste)caArreter();return}const j=CA.jeton,g=CA.g;
  if(g){const n=CA.ctx.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(0,n+ms/1000)}
  else{const v0=CA.a.volume,t0=performance.now();(function pas(){if(j!==CA.jeton)return;const p=(performance.now()-t0)/ms;CA.a.volume=Math.max(0,v0*(1-p));if(p<1)requestAnimationFrame(pas)})()}
  setTimeout(()=>{if(j!==CA.jeton)return;caArreter();CA.a.volume=1;if(g)g.gain.setValueAtTime(1,CA.ctx.currentTime)},ms+40)}
CA.a.addEventListener('ended',()=>{const L=CA.liste&&CA.liste.split(',');if(L&&CA.i+1<L.length)caJouer(CA.i+1);else caArreter()});
CA.a.addEventListener('pause',caEtat);CA.a.addEventListener('play',caEtat);
// Changer d'écran arrête la lecture
document.addEventListener('DOMContentLoaded',()=>{const _caAller=aller;aller=function(){if(CA.liste)caArreter();return _caAller.apply(this,arguments)}});   // fichier chargé avant app.js
document.addEventListener('visibilitychange',()=>{if(document.hidden&&CA.liste)CA.a.pause()});

/* ---------- Loupe qui suit la récitation (2026-11-30) ----------
   Minutages mot à mot de l'API quran.com (récitation 7 = Alafasy), gardés dans le cache « coran-audio ».
   Si les mots affichés ne correspondent pas un pour un (texte coupé, basmala…), la loupe avance au prorata. */
async function caSeg(c){const u=`https://api.quran.com/api/v4/recitations/7/by_ayah/${c}?fields=segments`;
  try{let r;const k=typeof caches!=='undefined'?await caches.open('coran-audio'):null;
    if(k)r=await k.match(u);if(!r){r=await fetch(u);if(!r.ok)return null;if(k)await k.put(u,r.clone())}
    const j=await r.json(),f=j.audio_files&&j.audio_files[0];return f&&f.segments&&f.segments.length?f.segments:null}catch(e){return null}}
function caMots(z){let k=z.querySelectorAll('.dv-m').length;
  z.querySelectorAll('.ar').forEach(p=>{if(p.querySelector('.dv-m'))return;const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),T=[];
    while(w.nextNode())T.push(w.currentNode);
    T.forEach(n=>{const f=document.createElement('span');f.innerHTML=n.textContent.split(/(\s+)/).map(m=>{if(!m.trim())return m;
      const e=dvEsc(m);return typeof dvMots==='function'&&!dvMots(m).join('')?e:`<span class="dv-m" data-k="${k}" onclick="dvRecaler(${k++})">${e}</span>`}).join('');
      n.replaceWith(...f.childNodes)})});
  return [...z.querySelectorAll('.dv-m')]}
function caSuiviPrep(){const z=CA.zone;if(!z||!z.querySelector('.ar'))return;const L=CA.liste.split(','),j=CA.jeton;
  CA.suivi={L,seg:L.map(()=>null),bas:!!z.querySelector('.basmala')};
  Promise.all(L.map(caSeg)).then(r=>{if(j===CA.jeton&&CA.suivi)CA.suivi.seg=r});
  cancelAnimationFrame(CA.raf);(function pas(){if(!CA.suivi)return;caSuivre();CA.raf=requestAnimationFrame(pas)})()}
function caSuivre(){const z=CA.zone,su=CA.suivi;if(!z||!z.isConnected||CA.a.paused||!CA.a.duration)return;
  let M=[...z.querySelectorAll('.dv-m')];if(!M.length)M=caMots(z);if(!M.length)return;
  // verses comptés : la basmala ajoutée d'office n'est pas affichée → elle ne fait pas avancer la loupe
  const garde=su.L.map((c,i)=>!(c==='1:1'&&i<su.L.length-1&&su.L[i+1]!=='1:2'&&!su.bas)),n=su.L.map((c,i)=>su.seg[i]?Math.max(...su.seg[i].map(x=>x[1])):1);
  if(!garde[CA.i])return caLoupe(z,M,0);
  let av=0,tot=0;su.L.forEach((c,i)=>{if(!garde[i])return;if(i<CA.i)av+=n[i];tot+=n[i]});
  const ms=CA.a.currentTime*1000,sg=su.seg[CA.i];let pos;
  if(sg){let x=sg[0];for(const y of sg)if(y[2]<=ms)x=y;pos=x[1]-1}else pos=Math.min(n[CA.i]-.01,CA.a.currentTime/CA.a.duration*n[CA.i]);
  const g=av+pos,k=M.length===tot?Math.round(g):Math.floor(g/tot*M.length);caLoupe(z,M,Math.min(M.length-1,k))}
function caLoupe(z,M,k){if(CA.k===k&&z.querySelector('.dv-verre.ca'))return;CA.k=k;
  if(typeof DV!=='undefined'&&DV)return;   // micro allumé : c'est lui qui mène la loupe
  z.classList.add('dv-zone-lue');let v=z.querySelector('.dv-verre');if(!v){z.insertAdjacentHTML('beforeend','<i class="dv-verre ca saut"></i>');v=z.querySelector('.dv-verre')}v.classList.add('ca');
  M.forEach((s,i)=>{s.classList.toggle('lu',i<k);s.classList.toggle('ici',i===k)});
  const ici=M[k],r=ici.getBoundingClientRect(),o=z.getBoundingClientRect();
  v.style.cssText=`width:${r.width+22}px;height:${r.height+6}px;transform:translate(${r.left-o.left-11}px,${r.top-o.top-3}px)`;
  if(v.classList.contains('saut')){void v.offsetWidth;v.classList.remove('saut')}
  const sc=ici.closest('.dh-textes,.fc-in');if(sc&&sc.scrollHeight>sc.clientHeight+4){const a=sc.getBoundingClientRect();if(r.top<a.top+20||r.bottom>a.bottom-20)ici.scrollIntoView({block:'center',behavior:'smooth'})}}
function caSuiviFin(){cancelAnimationFrame(CA.raf);const z=CA.zone;CA.suivi=null;CA.k=null;
  if(z&&!(typeof DV!=='undefined'&&DV)){const v=z.querySelector('.dv-verre.ca');if(v)v.remove();z.querySelectorAll('.dv-m').forEach(s=>s.classList.remove('lu','ici'))}}

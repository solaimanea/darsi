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
 id:{ca_ecouter:"Dengarkan",ca_pause:"Jeda",ca_hors:"Perlu koneksi internet saat pertama kali memutar ayat ini.",ca_titre:"Bacaan: Mishary Alafasy"},
 tr:{ca_ecouter:"Dinle",ca_pause:"Duraklat",ca_hors:"Bu ayeti ilk kez dinlemek için internet bağlantısı gerekir.",ca_titre:"Tilavet: Mişari Alafasi"},
 de:{ca_ecouter:"Anhören",ca_pause:"Pause",ca_hors:"Beim ersten Abspielen dieses Verses ist eine Internetverbindung nötig.",ca_titre:"Rezitation: Mishary Alafasy"},
 nl:{ca_ecouter:"Luisteren",ca_pause:"Pauze",ca_hors:"De eerste keer dat je dit vers afspeelt is internet nodig.",ca_titre:"Recitatie: Mishary Alafasy"},
 es:{ca_ecouter:"Escuchar",ca_pause:"Pausa",ca_hors:"Se necesita conexión la primera vez que escuchas este versículo.",ca_titre:"Recitación: Mishary Alafasy"},
 it:{ca_ecouter:"Ascolta",ca_pause:"Pausa",ca_hors:"Serve una connessione la prima volta che ascolti questo versetto.",ca_titre:"Recitazione: Mishary Alafasy"}
};
Object.keys(CA_TXT).forEach(l=>Object.assign(I18N[l],CA_TXT[l]));

const CA={a:new Audio(),liste:null,i:0,url:null,jeton:0};CA.a.crossOrigin='anonymous';   // nécessaire pour le fondu Web Audio
const caPad=n=>String(n).padStart(3,'0');
const caAdresse=c=>{const[s,v]=c.split(':');return `https://everyayah.com/data/Alafasy_128kbps/${caPad(s)}${caPad(v)}.mp3`};
// Clés « s:v » à lire ; la basmala (1:1) passe devant le 1er verset d'une sourate quand le texte l'affiche
function caCles(cles,basmala){return cles.flatMap((c,i)=>{const[s,v]=c.split(':').map(Number);
  return (v===1&&s!==1&&s!==9)||(i===0&&basmala)?['1:1',c]:[c]})}
async function caFichier(c){const u=caAdresse(c);
  if(typeof caches==='undefined')return u;
  const k=await caches.open('coran-audio');let r=await k.match(u);
  if(!r){r=await fetch(u);if(!r.ok)throw new Error(r.status);await k.put(u,r.clone())}
  return URL.createObjectURL(await r.blob())}
function caBouton(cles,basmala){if(!cles||!cles.length)return '';const L=caCles(cles,basmala).join(','),on=CA.liste===L&&!CA.a.paused;
  return `<button class="ca-btn${on?' joue':''}" data-ca="${L}" onclick="event.stopPropagation();caBasculer(this)" aria-label="${t(on?'ca_pause':'ca_ecouter')}" title="${esc(t('ca_titre'))}">${caIcone(on)}</button>`}
const caIcone=on=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="ic sm">${on?'<rect x="6.5" y="5" width="3.6" height="14" rx="1"/><rect x="13.9" y="5" width="3.6" height="14" rx="1"/>':'<path d="M7.5 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.4L8.7 4.5a.8.8 0 0 0-1.2.7z"/>'}</svg>`;
function caEtat(){const on=!CA.a.paused&&!!CA.liste;
  document.querySelectorAll('.ca-btn:not(.dv-mini)').forEach(b=>{const j=on&&b.dataset.ca===CA.liste;b.classList.toggle('joue',j);b.innerHTML=caIcone(j);b.setAttribute('aria-label',t(j?'ca_pause':'ca_ecouter'))})}
function caArreter(){CA.jeton++;CA.a.pause();CA.liste=null;if(CA.url&&CA.url.startsWith('blob:'))URL.revokeObjectURL(CA.url);CA.url=null;caEtat()}
async function caJouer(i){const j=++CA.jeton,L=CA.liste.split(',');CA.i=i;
  try{const u=await caFichier(L[i]);if(j!==CA.jeton)return;
    if(CA.url&&CA.url.startsWith('blob:'))URL.revokeObjectURL(CA.url);CA.url=u;CA.a.src=u;await CA.a.play();
    if(L[i+1])caFichier(L[i+1]).then(x=>{if(x.startsWith('blob:'))URL.revokeObjectURL(x)}).catch(()=>{});   // prépare le suivant
  }catch(e){if(j!==CA.jeton)return;caArreter();toast(t('ca_hors'))}
  caEtat()}
function caBasculer(b){const L=b.dataset.ca;
  if(CA.liste===L){if(CA.a.paused)CA.a.play().catch(()=>{});else CA.a.pause();return caEtat()}
  caArreter();const g=caGain();if(g){if(CA.ctx.state==='suspended')CA.ctx.resume();g.gain.setValueAtTime(1,CA.ctx.currentTime)}CA.liste=L;caJouer(0)}
// Fondu (2026-11-30) : sur iPhone, audio.volume est ignoré → passage par Web Audio (gain), créé au premier appui
function caGain(){if(CA.g!==undefined)return CA.g;CA.g=null;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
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

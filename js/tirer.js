/* Darsi — tirer vers le bas pour actualiser (Accueil, Famille, Quiz à distance).
   Une étoile à huit branches se dessine pendant le geste, le logo apparaît, puis l'étoile tourne pendant la mise à jour.
   Pas pendant un quiz, ni dans Découvrir / Qibla (gestes à eux), ni quand un champ est en cours de saisie. */
'use strict';
Object.assign(I18N.fr,{tr_tire:"Tire pour actualiser",tr_lache:"Relâche",tr_cours:"Actualisation…",tr_ok:"À jour",tr_non:"Pas de connexion"});
// 2026-12-15 : les autres langues (avant : français partout)
Object.assign(I18N.en=I18N.en||{},{"tr_tire": "Pull to refresh", "tr_lache": "Release", "tr_cours": "Refreshing…", "tr_ok": "Up to date", "tr_non": "No connection"});
Object.assign(I18N.ar=I18N.ar||{},{"tr_tire": "اسحب للتحديث", "tr_lache": "اترك", "tr_cours": "جارٍ التحديث…", "tr_ok": "محدَّث", "tr_non": "لا يوجد اتصال"});
Object.assign(I18N.de=I18N.de||{},{"tr_tire": "Zum Aktualisieren ziehen", "tr_lache": "Loslassen", "tr_cours": "Wird aktualisiert…", "tr_ok": "Aktuell", "tr_non": "Keine Verbindung"});
Object.assign(I18N.id=I18N.id||{},{"tr_tire": "Tarik untuk memuat ulang", "tr_lache": "Lepaskan", "tr_cours": "Memuat ulang…", "tr_ok": "Sudah terbaru", "tr_non": "Tidak ada koneksi"});
Object.assign(I18N.ms=I18N.ms||{},{"tr_tire": "Tarik untuk muat semula", "tr_lache": "Lepaskan", "tr_cours": "Memuat semula…", "tr_ok": "Terkini", "tr_non": "Tiada sambungan"});
Object.assign(I18N.tr=I18N.tr||{},{"tr_tire": "Yenilemek için çek", "tr_lache": "Bırak", "tr_cours": "Yenileniyor…", "tr_ok": "Güncel", "tr_non": "Bağlantı yok"});
Object.assign(I18N.nl=I18N.nl||{},{"tr_tire": "Trek om te vernieuwen", "tr_lache": "Loslaten", "tr_cours": "Vernieuwen…", "tr_ok": "Bijgewerkt", "tr_non": "Geen verbinding"});
Object.assign(I18N.es=I18N.es||{},{"tr_tire": "Desliza para actualizar", "tr_lache": "Suelta", "tr_cours": "Actualizando…", "tr_ok": "Actualizado", "tr_non": "Sin conexión"});
Object.assign(I18N.it=I18N.it||{},{"tr_tire": "Trascina per aggiornare", "tr_lache": "Rilascia", "tr_cours": "Aggiornamento…", "tr_ok": "Aggiornato", "tr_non": "Nessuna connessione"});
Object.assign(I18N.ur=I18N.ur||{},{"tr_tire": "تازہ کرنے کے لیے کھینچیں", "tr_lache": "چھوڑ دیں", "tr_cours": "تازہ کیا جا رہا ہے…", "tr_ok": "تازہ ترین", "tr_non": "کنکشن نہیں"});
Object.assign(I18N.fa=I18N.fa||{},{"tr_tire": "برای به‌روزرسانی بکشید", "tr_lache": "رها کنید", "tr_cours": "در حال به‌روزرسانی…", "tr_ok": "به‌روز است", "tr_non": "اتصال نیست"});
Object.assign(I18N.bn=I18N.bn||{},{"tr_tire": "রিফ্রেশ করতে টানুন", "tr_lache": "ছেড়ে দিন", "tr_cours": "রিফ্রেশ হচ্ছে…", "tr_ok": "হালনাগাদ", "tr_non": "সংযোগ নেই"});
Object.assign(I18N.ru=I18N.ru||{},{"tr_tire": "Потяните, чтобы обновить", "tr_lache": "Отпустите", "tr_cours": "Обновление…", "tr_ok": "Обновлено", "tr_non": "Нет соединения"});
Object.assign(I18N.ha=I18N.ha||{},{"tr_tire": "Ja don sabuntawa", "tr_lache": "Saki", "tr_cours": "Ana sabuntawa…", "tr_ok": "An sabunta", "tr_non": "Babu sadarwa"});
Object.assign(I18N.sw=I18N.sw||{},{"tr_tire": "Vuta ili kuonyesha upya", "tr_lache": "Achilia", "tr_cours": "Inaonyesha upya…", "tr_ok": "Imesasishwa", "tr_non": "Hakuna muunganisho"});
(function(){
  const SEUIL=108,MAXI=148;
  const z=document.createElement('div');z.id='tirer';z.setAttribute('role','status');
  z.innerHTML=`<div class="tr-rond"><svg viewBox="0 0 100 100" aria-hidden="true"><g class="tr-etoile"><rect x="20" y="20" width="60" height="60" pathLength="100"/><rect x="20" y="20" width="60" height="60" pathLength="100" transform="rotate(45 50 50)"/></g></svg>
    <img src="pwa/logo-darsi.png" alt=""></div><span class="tr-txt"></span>`;
  document.body.appendChild(z);
  const app=document.querySelector('.app'),txt=z.querySelector('.tr-txt');
  let y0=null,x0=0,d=0,tire=false,occupe=false,pret=false;
  const ecran=()=>(document.querySelector('.ecran.actif')||{id:''}).id.slice(2);
  const actions={
    accueil:async()=>{const s=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(s)await s.update();dessinerAccueil()},
    famille:async()=>{await glVoir()},
  };
  const permis=()=>{const e=ecran();if(occupe||!actions[e]||scrollY>2||document.querySelector('dialog[open],#tuto')||document.getElementById('intro'))return false;
    if(e==='famille'&&!(S.gl&&document.getElementById('gl-code-vu')))return false;
    const a=document.activeElement;return !(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))&&![...document.querySelectorAll('#e-famille.actif input')].some(i=>i.value)};
  function placer(v){d=v;z.style.setProperty('--d',v+'px');z.style.setProperty('--p',Math.min(1,v/SEUIL));
    app.style.transform=v?`translateY(${v}px)`:''}
  function rentrer(){z.classList.add('doux-retour');app.classList.add('doux-retour');placer(0);
    setTimeout(()=>{z.className='';app.classList.remove('doux-retour');txt.textContent=''},380)}
  addEventListener('touchstart',e=>{y0=null;if(e.touches.length===1&&permis()){y0=e.touches[0].clientY;x0=e.touches[0].clientX;tire=false;pret=false}},{passive:true});
  addEventListener('touchmove',e=>{
    if(y0===null)return;if(e.touches.length>1){if(tire)rentrer();y0=null;return}
    const dy=e.touches[0].clientY-y0,dx=e.touches[0].clientX-x0;
    if(!tire){if(dy<-6||Math.abs(dx)>Math.max(10,Math.abs(dy))){y0=null;return}if(dy<10)return;if(scrollY>2){y0=null;return}tire=true;z.classList.add('vu')}
    if(e.cancelable)e.preventDefault();
    const v=Math.max(0,Math.min(MAXI,(dy-10)*.55));placer(v);
    const p=v>=SEUIL;if(p!==pret){pret=p;z.classList.toggle('pret',p);if(p)vibrer(14)}
    txt.textContent=t(p?'tr_lache':'tr_tire');
  },{passive:false});
  // 2026-12-15 : accueil qui tient à l'écran (html.acc-fixe) : plus aucun défilement ni rebond élastique iOS.
  // Seul le geste vers le bas (actualiser, géré ci-dessus) reste ; une zone intérieure qui défile vraiment garde son défilement.
  let fy=0,fx=0,fzone=null;
  const defile=el=>{for(let x=el;x&&x.id!=='e-accueil'&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x);
    if((/(auto|scroll)/.test(c.overflowY)&&x.scrollHeight>x.clientHeight+1)||(/(auto|scroll)/.test(c.overflowX)&&x.scrollWidth>x.clientWidth+1))return x}return null};
  addEventListener('touchstart',e=>{if(e.touches.length===1){fy=e.touches[0].clientY;fx=e.touches[0].clientX;fzone=defile(e.target)}},{passive:true});
  addEventListener('touchmove',e=>{
    if(!document.documentElement.classList.contains('acc-fixe')||ecran()!=='accueil'||e.touches.length>1||!e.cancelable)return;
    const dy=e.touches[0].clientY-fy,dx=e.touches[0].clientX-fx;
    if(Math.abs(dx)>Math.abs(dy))return;            // geste de côté (retour, bandeau) : libre
    if(fzone&&fzone.scrollHeight>fzone.clientHeight+1)return;   // zone intérieure qui défile
    e.preventDefault();
  },{passive:false});
  async function lacher(annule){
    if(y0===null||!tire){y0=null;return}y0=null;tire=false;
    if(annule||!pret){rentrer();return}
    occupe=true;const nom=ecran();z.classList.add('doux-retour','tourne');app.classList.add('doux-retour');placer(SEUIL);txt.textContent=t('tr_cours');
    let ok=true,err=null;
    const limite=new Promise((_,r)=>setTimeout(()=>r(Object.assign(new Error('hors_ligne'),{code:'hors_ligne'})),8000));
    try{await Promise.all([Promise.race([actions[nom](),limite]),new Promise(r=>setTimeout(r,700))])}catch(e){ok=false;err=e}
    if(err&&err.code==='jeton'){S.gl=null;GL=null;FQ=null;sauver();if(famActive())glFormulaire('choix')}
    z.classList.remove('tourne');z.classList.add(ok?'fini':'rate');
    txt.textContent=ok?t('tr_ok'):err.code&&err.code!=='hors_ligne'&&I18N.fr['gl_e_'+err.code]?t('gl_e_'+err.code):t('tr_non');if(ok)vibrer([10,30,10]);
    setTimeout(()=>{rentrer();occupe=false},ok?450:1100);
  }
  addEventListener('touchend',()=>lacher(false));addEventListener('touchcancel',()=>lacher(true));
})();

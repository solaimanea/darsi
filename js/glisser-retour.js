/* Darsi — glisser de gauche à droite pour revenir en arrière (2026-11-30, refait le même jour).
   - L'écran suit le doigt et la page précédente apparaît déjà dessous (copie gardée au moment où on l'a quittée).
   - Au retour (geste ou bouton « Retour »), on retrouve la page à l'endroit exact où on l'avait laissée.
   - Pas de flèche. Pas dans un champ de saisie, ni sur un élément qui défile de côté, ni pendant un geste surtout vertical. */
'use strict';
(function(){
  const RTL=()=>document.documentElement.dir==='rtl',actif=()=>document.querySelector('.ecran.actif');
  const bouton=()=>{const e=actif();return e&&e.querySelector('.retour:not([data-exclure]):not([data-suppr])')};
  // 2026-12-22 : un quiz commencé ne se quitte que par son bouton (le geste effaçait les réponses sans demander)
  // 2026-12-23 : le bouton « Quitter » d'un quiz demande maintenant lui-même (quitterQuiz) → le geste et la touche Retour passent par lui
  const quiz=()=>!!actif()&&actif().id==='e-quiz',enQuiz=()=>{const n=actif()&&actif().id;return n==='e-relais'||(n==='e-niveau'&&!!NV)};
  const EXCLUS='.dh-cercle,#cpt,.choix,.dv-m,input,select,textarea';

  /* ---------- Pile des pages quittées : nom de l'écran, position, copie ---------- */
  const PILE=[];let avant=null,retour=false;
  const copier=e=>{const c=e.cloneNode(true);c.querySelectorAll('video,audio').forEach(v=>v.remove());return c};
  // Avant chaque toucher : copie de l'écran tel qu'il est (le clic peut le redessiner avant d'appeler aller())
  document.addEventListener('click',ev=>{const e=actif(),c=ev.target.closest&&ev.target;if(!e||!c)return;
    if(c.closest('.retour')){retour=true;setTimeout(()=>{retour=false},0);return}
    if(c.closest(EXCLUS))return;
    avant={nom:e.id.slice(2),y:scrollY,el:copier(e),t:Date.now()}},true);
  const _aller=aller;
  aller=function(nom){
    const e=actif();
    if(retour){const h=PILE[PILE.length-1],r=_aller.apply(this,arguments);
      if(h&&h.nom===nom){PILE.pop();window.RETOUR_T=Date.now();const n=$('e-'+nom),y=h.y;n.style.animation='none';
        scrollTo(0,y);requestAnimationFrame(()=>{scrollTo(0,y);n.style.animation=''})}
      return r}
    if(e&&e.id!=='e-bienvenue'){const nm=e.id.slice(2);
      PILE.push(avant&&avant.nom===nm&&Date.now()-avant.t<1500?avant:{nom:nm,y:scrollY,el:copier(e)});if(PILE.length>25)PILE.shift()}
    avant=null;return _aller.apply(this,arguments)};

  /* ---------- Geste ---------- */
  let x0=null,y0=0,dx=0,lance=false,qz=false,W=0,dessous=null,ec=null;
  const defileCote=el=>{for(;el&&el!==document.body;el=el.parentElement){const s=getComputedStyle(el);
    if(/auto|scroll/.test(s.overflowX)&&el.scrollWidth>el.clientWidth+2)return true}return false};
  function poserDessous(){
    const h=PILE[PILE.length-1];if(!h)return;
    dessous=document.createElement('div');dessous.id='gr-dessous';dessous.setAttribute('aria-hidden','true');
    const a=document.createElement('div');a.className='app';const c=h.el.cloneNode(true);c.classList.add('actif');c.style.animation='none';
    a.appendChild(c);dessous.appendChild(a);document.querySelector('.app').after(dessous);a.style.marginTop=(-h.y)+'px';dessous._a=a}
  function dessiner(d,anim){
    const p=Math.max(0,Math.min(1,d/W)),s=RTL()?-1:1,tr=anim?'transform .24s cubic-bezier(.2,.8,.2,1)':'none';
    ec.style.transition=tr;ec.style.transform=`translate3d(${s*d}px,0,0)`;
    if(dessous){const a=dessous._a;a.style.transition=tr;a.style.transform=`translate3d(${s*(d-W)*.3}px,0,0)`;
      dessous.style.transition=anim?'clip-path .24s cubic-bezier(.2,.8,.2,1)':'none';
      dessous.style.clipPath=RTL()?`inset(0 0 0 ${W-d}px)`:`inset(0 ${W-d}px 0 0)`;dessous.style.setProperty('--gr-o',((1-p)*.35).toFixed(3))}}
  function nettoyer(){if(ec){ec.style.transition='';ec.style.transform=''}if(dessous)dessous.remove();dessous=null;ec=null}
  addEventListener('touchstart',e=>{x0=null;lance=false;dx=0;if(e.touches.length!==1||!bouton()||ec||enQuiz()||document.querySelector('dialog[open]'))return;
    const t=e.target;if(t.closest('input,textarea,select,[contenteditable],.dv-m')||defileCote(t))return;
    x0=e.touches[0].clientX;y0=e.touches[0].clientY;qz=quiz()},{passive:true});
  addEventListener('touchmove',e=>{if(x0===null)return;let d=e.touches[0].clientX-x0;if(RTL())d=-d;const dy=Math.abs(e.touches[0].clientY-y0);
    if(!lance){if(dy>12&&dy>Math.abs(d)){x0=null;return}if(!(d>14&&d>dy*1.4))return;
      lance=true;W=innerWidth;if(!qz){ec=actif();poserDessous()}x0+=RTL()?-14:14;d-=14}
    dx=Math.max(0,d);if(!qz)dessiner(dx,false)},{passive:true});
  const fin=()=>{if(x0===null||!lance){x0=null;lance=false;return}x0=null;lance=false;
    if(qz){if(dx>=Math.min(110,W*.3)&&quiz())bouton().click();return}   // quiz : rien ne glisse, on demande
    if(dx<Math.min(110,W*.3)){dessiner(0,true);setTimeout(nettoyer,250);return}
    dessiner(W,true);
    setTimeout(()=>{const b=bouton(),e=ec;
      if(b){if(typeof vibrer==='function')vibrer(8);b.click()}
      if(e){e.style.transition='none';e.style.transform=''}ec=null;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{if(dessous)dessous.remove();dessous=null}))},250)};
  addEventListener('touchend',fin,{passive:true});addEventListener('touchcancel',fin,{passive:true});

  /* ---------- Android : touche ou geste « retour » du téléphone (2026-12-22 ; sans écouteur, Capacitor l'avale et rien ne bouge) ---------- */
  // Dans l'ordre : ce qui est ouvert par-dessus, puis le bouton Retour de l'écran, puis l'accueil, puis l'appli en arrière-plan
  const A=window.Capacitor&&Capacitor.getPlatform&&Capacitor.getPlatform()==='android'&&Capacitor.Plugins&&Capacitor.Plugins.App;
  if(A)A.addListener('backButton',()=>{
    const d=[...document.querySelectorAll('dialog[open]')].pop();if(d){d.close();return}
    const o=['plus-merci','plus-offre','tuto'].map(i=>document.getElementById(i)).find(Boolean);
    if(o){const f=!o.classList.contains('sort')&&o.querySelector('#pm-ok,#po-fermer,#cp-tard,#nf-non,#tu-non');if(f)f.click();return}
    if(document.querySelector('.liste-langues.ouvert')){fermerLangues();return}
    if(enQuiz())return;
    const n=actif()?actif().id:'',b=bouton();if(b){b.click();return}
    if(n==='e-accueil'||n==='e-bienvenue'||(n==='e-niveau'&&S.nvAFaire))A.minimizeApp();else aller('accueil')});
})();

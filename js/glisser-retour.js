/* Darsi — glisser de gauche à droite pour revenir en arrière (2026-11-30).
   Sur tout écran qui a un bouton « Retour » : le geste fait la même chose que le bouton.
   Une flèche apparaît sur le bord gauche pendant le geste. Pas dans un champ de saisie,
   ni sur un élément qui défile de côté, ni pendant un geste surtout vertical. */
'use strict';
(function(){
  const SEUIL=72,RTL=()=>document.documentElement.dir==='rtl';
  const f=document.createElement('div');f.id='glisser-retour';f.setAttribute('aria-hidden','true');
  f.innerHTML=`<svg viewBox="0 0 24 24" class="ic"><path d="M15 5l-7 7 7 7"/></svg>`;document.body.appendChild(f);
  let x0=null,y0=0,dx=0,lance=false;
  const bouton=()=>{const e=document.querySelector('.ecran.actif');return e&&e.querySelector('.retour')};
  const defileCote=el=>{for(;el&&el!==document.body;el=el.parentElement){const s=getComputedStyle(el);
    if(/auto|scroll/.test(s.overflowX)&&el.scrollWidth>el.clientWidth+2)return true}return false};
  const montrer=p=>{f.style.opacity=Math.min(1,p);f.style.transform=`translate(${(RTL()?-1:1)*(Math.min(1,p)*34-30)}px,-50%) scale(${.7+Math.min(1,p)*.3})`;f.classList.toggle('pret',p>=1)};
  addEventListener('touchstart',e=>{x0=null;lance=false;dx=0;if(e.touches.length!==1||!bouton())return;
    const t=e.target;if(t.closest('input,textarea,select,[contenteditable],.dv-m')||defileCote(t))return;
    x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  addEventListener('touchmove',e=>{if(x0===null)return;let d=e.touches[0].clientX-x0;if(RTL())d=-d;const dy=Math.abs(e.touches[0].clientY-y0);
    if(!lance){if(dy>12&&dy>Math.abs(d)){x0=null;return}if(d>14&&d>dy*1.4)lance=true;else return}
    dx=d;montrer(Math.max(0,dx)/SEUIL)},{passive:true});
  const fin=()=>{if(x0!==null&&lance&&dx>=SEUIL){const b=bouton();if(b){vibrer&&vibrer(8);b.click()}}
    x0=null;lance=false;dx=0;f.style.opacity=0;f.classList.remove('pret')};
  addEventListener('touchend',fin,{passive:true});addEventListener('touchcancel',fin,{passive:true});
})();

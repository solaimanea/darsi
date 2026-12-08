/* Barre d'onglets « verre liquide » : goutte animée par ressorts (physique image par image).
   Le bord avant part vite, le bord arrière suit plus mollement : la goutte s'étire, puis se resserre
   en douceur sur l'onglet, avec un léger écrasement vertical selon la vitesse. */
(function(){
  const bar=()=>document.getElementById('onglets');
  let g=null,L=0,R=0,vL=0,vR=0,tL=0,tR=0,anim=0,dernierT=0,pret=false,tire=false;
  function goutte(){const b=bar();if(!b)return null;if(!g||!b.contains(g)){g=document.createElement('div');g.className='goutte';b.prepend(g);pret=false}return g}
  function cibleActif(){const b=bar();const a=b&&b.querySelector('.onglet.actif');return a?[a.offsetLeft,a.offsetLeft+a.offsetWidth]:null}
  function dessiner(){const sp=(Math.abs(vL)+Math.abs(vR))/2;const ecr=Math.min(.16,sp/5200);
    g.style.width=(R-L)+'px';g.style.transform=`translateX(${L}px) scale(${tire?1.06:1},${(tire?1.1:1)*(1-ecr)})`}
  function pas(t){const dt=Math.min(.032,(t-(dernierT||t))/1000)||.016;dernierT=t;
    const dir=Math.sign((tL+tR)-(L+R));
    // bord avant = ressort raide, bord arrière = ressort souple
    const kA=420,cA=32,kB=190,cB=24;
    const [kl,cl,kr,cr]=dir>0?[kB,cB,kA,cA]:[kA,cA,kB,cB];
    vL+=(kl*(tL-L)-cl*vL)*dt;L+=vL*dt;vR+=(kr*(tR-R)-cr*vR)*dt;R+=vR*dt;
    if(R-L<20)R=L+20;
    dessiner();
    if(Math.abs(tL-L)+Math.abs(tR-R)+Math.abs(vL)+Math.abs(vR)>.6||tire)anim=requestAnimationFrame(pas);
    else{L=tL;R=tR;vL=vR=0;dessiner();anim=0;dernierT=0}}
  function lancer(){if(!anim){dernierT=0;anim=requestAnimationFrame(pas)}}
  function placer(anime){if(!goutte())return;const c=cibleActif();if(!c){g.style.opacity=0;return}g.style.opacity=1;
    [tL,tR]=c;if(!pret||!anime){L=tL;R=tR;vL=vR=0;pret=true;dessiner();return}lancer()}
  const orig=window.majOnglets;
  window.majOnglets=function(nom){orig(nom);requestAnimationFrame(()=>placer(true))};

  // glisser le doigt : la goutte suit (toujours par ressort), puis se pose sur l'onglet le plus proche
  function suivre(e){const b=bar(),r=b.getBoundingClientRect(),w=tR-tL;const x=Math.max(6,Math.min(r.width-6-w,e.clientX-r.left-w/2));tL=x;tR=x+w}
  document.addEventListener('pointerdown',e=>{const b=bar();if(!b||!b.contains(e.target)||!g)return;tire=true;g.classList.add('tire');suivre(e);lancer()});
  document.addEventListener('pointermove',e=>{if(tire)suivre(e)});
  document.addEventListener('pointerup',e=>{if(!tire)return;tire=false;g.classList.remove('tire');const b=bar();
    const o=[...b.querySelectorAll('.onglet')].reduce((m,t)=>{const tr=t.getBoundingClientRect();const d=Math.abs(tr.left+tr.width/2-e.clientX);return d<m.d?{t,d}:m},{d:1e9}).t;
    if(o&&!o.classList.contains('actif'))o.click();else placer(true)});

  // défilement : vers le bas = barre réduite, vers le haut (ou tout en haut) = barre normale
  let cumul=0;
  document.addEventListener('scroll',e=>{const t=e.target===document?document.scrollingElement:e.target;if(!t)return;
    const y=t.scrollTop||0,d=y-(t.__yPrec||0);t.__yPrec=y;if(!d)return;
    if(Math.sign(d)!==Math.sign(cumul))cumul=0;cumul+=d;
    if(y<20||cumul<-24)document.body.classList.remove('barre-mini');else if(cumul>24)document.body.classList.add('barre-mini')},{capture:true,passive:true});
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.onglets'))document.body.classList.remove('barre-mini')},true);

  addEventListener('resize',()=>placer(false));
  setInterval(()=>{const b=bar();if(b&&(!g||!b.contains(g)))placer(false)},500);
  // panneau de la maquette (seulement dans la maquette)
  addEventListener('load',()=>{if(!/MAQUETTES/.test(location.pathname))return;const p=document.createElement('div');p.id='mq';p.innerHTML='MAQUETTE <button id="mqL">Avec noms</button>';document.body.appendChild(p);
    document.getElementById('mqL').onclick=function(){document.body.classList.toggle('v-labels');this.textContent=document.body.classList.contains('v-labels')?'Sans noms':'Avec noms';placer(false)}});
})();

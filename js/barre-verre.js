/* Barre d'onglets « verre liquide » v2 (2026-12-14), sur le modèle de la barre de Friday (iOS 26).
   Commune à Darsi, Qur'ani et Sunnati. Ancienne version : _SAUVEGARDES_BARRE_2026-12-14/.
   Physique image par image :
   - les deux bords de la goutte sont des ressorts : le bord avant part vite, le bord arrière suit plus mollement,
     la goutte s'étire puis se resserre sur l'onglet, avec un léger écrasement selon la vitesse ;
   - « lift » (0 → 1, ressort lui aussi) : la pastille se soulève en lentille de verre quand on touche la barre
     ou pendant qu'elle voyage vers un autre onglet, puis se dégonfle en arrivant ;
   - les icônes sous la lentille grossissent comme sous une loupe. */
(function(){
  const bar=()=>document.getElementById('onglets');
  const calme=matchMedia('(prefers-reduced-motion: reduce)');
  let g=null,L=0,R=0,vL=0,vR=0,tL=0,tR=0,lift=0,vLift=0,anim=0,dernierT=0,pret=false,tire=false,voyage=false;
  let depX=0,doigtX=0,bouge=false,ignorerClic=false;
  // la barre entière est du verre souple : elle grossit au toucher, se laisse tirer vers le doigt,
  // s'étire puis revient en tremblant légèrement (ressorts peu amortis), comme la barre de Friday
  let bx=0,vbx=0,bs=1,vbs=0,be=0,vbe=0,mini=0,vmini=0;
  function goutte(){const b=bar();if(!b)return null;if(!g||!b.contains(g)){g=document.createElement('div');g.className='goutte';b.prepend(g);pret=false}return g}
  function cibleActif(){const b=bar();const a=b&&b.querySelector('.onglet.actif');return a?[a.offsetLeft,a.offsetLeft+a.offsetWidth]:null}
  function loupe(){const b=bar();if(!b)return;const c=(L+R)/2;
    b.querySelectorAll('.onglet').forEach(o=>{const w=o.offsetWidth||1,d=Math.abs(o.offsetLeft+w/2-c)/w;
      const s=1+.2*lift*Math.max(0,1-d);o.style.transform=s>1.002?`scale(${s.toFixed(3)})`:''})}
  function dessiner(){const sp=(Math.abs(vL)+Math.abs(vR))/2;const ecr=Math.min(.14,sp/5600)*(1-.5*lift);
    const sx=1+.16*lift,sy=(1+.34*lift)*(1-ecr);
    g.style.width=Math.max(20,R-L)+'px';g.style.transform=`translateX(${L.toFixed(2)}px) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
    g.style.setProperty('--lift',Math.max(0,Math.min(1,lift)).toFixed(3));loupe()}
  function pas(t){const dt=Math.min(.032,(t-(dernierT||t))/1000)||.016;dernierT=t;
    const dir=Math.sign((tL+tR)-(L+R));
    // bord avant = ressort raide, bord arrière = ressort souple (plus souple encore quand la lentille est soulevée)
    const kA=430,cA=32,kB=170,cB=22;
    const [kl,cl,kr,cr]=dir>0?[kB,cB,kA,cA]:[kA,cA,kB,cB];
    vL+=(kl*(tL-L)-cl*vL)*dt;L+=vL*dt;vR+=(kr*(tR-R)-cr*vR)*dt;R+=vR*dt;
    if(R-L<20)R=L+20;
    const reste=Math.abs(tL-L)+Math.abs(tR-R);
    if(voyage&&reste<4&&!tire)voyage=false;
    const but=(tire||voyage)&&!calme.matches?1:0;
    // ressort du soulèvement : monte vite, redescend avec un petit rebond
    const kz=but?520:300,cz=but?34:18;
    vLift+=(kz*(but-lift)-cz*vLift)*dt;lift+=vLift*dt;if(lift<0&&!but){lift=0;vLift=0}
    // ressorts de la barre entière
    const b=bar(),w=(b&&b.offsetWidth)||360;
    let tx=0,ts=1,te=0;
    if(tire&&!calme.matches){const d=doigtX-depX;tx=Math.max(-14,Math.min(14,d*.07));ts=1.035;te=Math.min(.035,Math.abs(d)/w*.09)}
    const tm=document.body.classList.contains('barre-mini')?1:0;
    vbx+=(260*(tx-bx)-13*vbx)*dt;bx+=vbx*dt;
    vbs+=(330*(ts-bs)-15*vbs)*dt;bs+=vbs*dt;
    vbe+=(300*(te-be)-12*vbe)*dt;be+=vbe*dt;
    vmini+=(280*(tm-mini)-26*vmini)*dt;mini+=vmini*dt;
    const barreBouge=Math.abs(tx-bx)+Math.abs(vbx)/40+Math.abs(ts-bs)*40+Math.abs(vbs)/5+Math.abs(te-be)*40+Math.abs(vbe)/5+Math.abs(tm-mini)*20+Math.abs(vmini)/5>.02;
    if(b){if(!barreBouge&&!tire&&tx===0&&ts===1&&te===0&&tm===mini&&Math.abs(bx)<.05){b.style.transform=tm?'translateY(-4px) scale(.85)':''}
      else{const m=1-.15*mini,sx=bs*m*(1+be),sy=bs*m*(1-.6*be);
        b.style.transform=`translate(${bx.toFixed(2)}px,${(-4*mini).toFixed(2)}px) scale(${sx.toFixed(4)},${sy.toFixed(4)})`}}
    dessiner();
    if(barreBouge||reste+Math.abs(vL)+Math.abs(vR)>.6||tire||voyage||Math.abs(lift-but)>.004||Math.abs(vLift)>.02)anim=requestAnimationFrame(pas);
    else{L=tL;R=tR;vL=vR=0;lift=but;vLift=0;dessiner();anim=0;dernierT=0}}
  function lancer(){if(!anim){dernierT=0;anim=requestAnimationFrame(pas)}}
  function placer(anime){if(!goutte())return;const c=cibleActif();if(!c){g.style.opacity=0;return}g.style.opacity=1;
    [tL,tR]=c;if(!pret||!anime||calme.matches){L=tL;R=tR;vL=vR=0;lift=0;vLift=0;pret=true;dessiner();return}
    if(Math.abs(tL-L)>4){voyage=true;   // un autre onglet : la lentille se soulève pendant le trajet
      if(!tire&&!calme.matches){const d=Math.sign(tL-L);vbx+=d*70;vbe+=.5}}   // et la barre suit l'élan, en se déformant un peu
    lancer()}
  const orig=window.majOnglets;
  window.majOnglets=function(nom){orig(nom);requestAnimationFrame(()=>placer(true))};

  // glisser le doigt : la lentille suit (toujours par ressort), puis se pose sur l'onglet le plus proche
  function suivre(e){const b=bar(),r=b.getBoundingClientRect(),w=tR-tL;const x=Math.max(4,Math.min(r.width-4-w,e.clientX-r.left-w/2));tL=x;tR=x+w}
  document.addEventListener('pointerdown',e=>{const b=bar();if(!b||!b.contains(e.target)||!g)return;
    tire=true;bouge=false;depX=doigtX=e.clientX;document.body.classList.add('barre-touchee');suivre(e);lancer()});
  document.addEventListener('pointermove',e=>{if(!tire)return;doigtX=e.clientX;if(Math.abs(e.clientX-depX)>8)bouge=true;suivre(e);lancer()});
  function lacher(e,annule){if(!tire)return;tire=false;document.body.classList.remove('barre-touchee');const b=bar();
    const o=annule?null:[...b.querySelectorAll('.onglet')].reduce((m,t)=>{const tr=t.getBoundingClientRect();const d=Math.abs(tr.left+tr.width/2-e.clientX);return d<m.d?{t,d}:m},{d:1e9}).t;
    if(o&&!o.classList.contains('actif')){
      // simple toucher : le clic natif du bouton fait le travail ; glissé jusqu'à un autre onglet : on clique nous-mêmes
      if(bouge){ignorerClic=true;setTimeout(()=>ignorerClic=false,400);o.click()}
      else placer(true)}
    else placer(true)}
  document.addEventListener('pointerup',e=>lacher(e,false));
  document.addEventListener('pointercancel',e=>lacher(e,true));
  // après un glissé, le navigateur peut envoyer un clic en plus sur le bouton de départ : on l'écarte
  document.addEventListener('click',e=>{if(ignorerClic&&e.isTrusted&&e.target.closest&&e.target.closest('.onglets')){ignorerClic=false;e.stopPropagation();e.preventDefault()}},true);

  // défilement : vers le bas = barre réduite, vers le haut (ou tout en haut) = barre normale
  let cumul=0;
  document.addEventListener('scroll',e=>{const t=e.target===document?document.scrollingElement:e.target;if(!t)return;
    const y=t.scrollTop||0,d=y-(t.__yPrec||0);t.__yPrec=y;if(!d)return;
    if(Math.sign(d)!==Math.sign(cumul))cumul=0;cumul+=d;
    const avant=document.body.classList.contains('barre-mini');
    if(y<20||cumul<-24)document.body.classList.remove('barre-mini');else if(cumul>24)document.body.classList.add('barre-mini');
    if(avant!==document.body.classList.contains('barre-mini'))lancer()},{capture:true,passive:true});
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.onglets')){document.body.classList.remove('barre-mini');lancer()}},true);

  // thème clair ou foncé : on lit la couleur réelle du fond et on adapte le verre (body.barre-claire)
  function lum(c){const m=(c||'').match(/[\d.]+/g);if(!m||m.length<3||(m.length>3&&+m[3]===0))return null;
    const [r,v,b]=m.slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*r+.7152*v+.0722*b}
  function majTon(){if(!document.body)return;let l=lum(getComputedStyle(document.body).backgroundColor);
    if(l===null)l=lum(getComputedStyle(document.documentElement).backgroundColor);
    document.body.classList.toggle('barre-claire',l!==null&&l>.45)}
  new MutationObserver(()=>requestAnimationFrame(majTon)).observe(document.documentElement,{attributes:true,attributeFilter:['class','data-theme','style'],subtree:false});
  function surveillerCorps(){if(!document.body)return;majTon();
    new MutationObserver(()=>requestAnimationFrame(majTon)).observe(document.body,{attributes:true,attributeFilter:['data-theme','style']})}
  if(document.body)surveillerCorps();else addEventListener('DOMContentLoaded',surveillerCorps);

  addEventListener('resize',()=>placer(false));
  setInterval(()=>{const b=bar();if(b&&(!g||!b.contains(g)))placer(false);majTon()},500);
})();

/* 2026-12-14 : sur iPhone (iOS 26 et plus), la vraie barre d'onglets d'Apple (Liquid Glass, comme Friday) remplace la barre web.
   Partie native : BarreNativeHote + BarreNativePlugin (SceneDelegate.swift). La barre web reste dans la page, cachée :
   un choix dans la barre native « clique » le bouton web correspondant, donc chaque appli garde sa propre navigation.
   Android et web : rien ne change. */
(function(){
  const C=window.Capacitor;
  if(!(C&&C.isNativePlatform&&C.isNativePlatform()&&C.getPlatform&&C.getPlatform()==='ios'))return;
  const P=C.registerPlugin?C.registerPlugin('BarreNative'):(C.Plugins&&C.Plugins.BarreNative);if(!P)return;
  let pret=false,sig='',dId=null,dVis=null,dTeinte='',dFixe=null,dBn=-1;
  const bar=()=>document.getElementById('onglets');
  function hex(c){const m=(c||'').match(/[\d.]+/g);return m&&m.length>=3?'#'+m.slice(0,3).map(x=>Math.round(+x).toString(16).padStart(2,'0')).join(''):''}
  // icône SVG de la page → image PNG noire (l'iPhone la colore lui-même : gris ou couleur de l'appli)
  function png(svg){return new Promise(res=>{try{
    const cs=getComputedStyle(svg),s=svg.cloneNode(true),n=78;
    s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width',n);s.setAttribute('height',n);s.removeAttribute('class');s.removeAttribute('style');
    s.setAttribute('fill',cs.fill&&cs.fill!=='none'?'#000':'none');s.setAttribute('stroke',cs.stroke&&cs.stroke!=='none'?'#000':'none');
    s.setAttribute('stroke-width',parseFloat(cs.strokeWidth)||1.7);s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');
    const x=s.outerHTML.replace(/currentColor/g,'#000');
    const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=n;c.getContext('2d').drawImage(im,0,0,n,n);res(c.toDataURL('image/png').split(',')[1])};
    im.onerror=()=>res('');im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x)}catch(e){res('')}})}
  async function configurer(){const b=bar();if(!b)return;const o=[...b.querySelectorAll('.onglet')];if(!o.length)return;
    const s=o.map(t=>t.dataset.o+'|'+(t.querySelector('span')||t).textContent.trim()+'|'+(t.querySelector('svg')||{innerHTML:''}).innerHTML.length).join(',');
    if(s===sig)return;sig=s;
    const onglets=await Promise.all(o.map(async t=>({id:t.dataset.o,titre:(t.querySelector('span')||t).textContent.trim(),icone:t.querySelector('svg')?await png(t.querySelector('svg')):''})));
    try{await P.configurer({onglets});dId=null;dVis=null;dTeinte='';maj()}catch(e){}}
  // une fenêtre de la page (dialogue, feuille, voile) passe au-dessus de l'endroit de la barre : on cache la barre native
  function recouverte(){if(document.querySelector('dialog[open]'))return true;
    let e=document.elementFromPoint(innerWidth/2,innerHeight-40);
    while(e&&e!==document.body&&e!==document.documentElement){const cs=getComputedStyle(e);
      if(cs.position==='fixed'&&(parseInt(cs.zIndex)||0)>20&&e.offsetHeight>innerHeight*.5)return true;e=e.parentElement}
    return false}
  function maj(){if(!pret)return;const b=bar();if(!b)return;const cl=document.body.classList;
    const vis=cl.contains('avec-onglets')&&(!cl.contains('mu-plein')||cl.contains('mu-barres'))&&!recouverte();
    if(vis!==dVis){dVis=vis;P.visible({visible:vis}).catch(()=>{})}
    // 2026-12-16 : hauteur réelle de la barre Apple → --bn-bas (l'accueil s'étire jusqu'à elle, comme avec la barre web)
    if(vis&&P.mesure)P.mesure().then(m=>{const h=m&&+m.barre;if(h>0&&Math.abs(h-dBn)>.5){dBn=h;document.documentElement.style.setProperty('--bn-bas',h+'px');if(typeof accFixe==='function')accFixe()}}).catch(()=>{});
    // 2026-12-16 : accueil fixe (html.acc-fixe) = défilement natif coupé ; accueil (html.acc-sans-rebond) = plus de rebond élastique iOS
    const hc=document.documentElement.classList,fx=hc.contains('acc-fixe'),sr=fx||hc.contains('acc-sans-rebond'),ks=fx+'|'+sr;
    if(ks!==dFixe){dFixe=ks;P.defilement({actif:!fx,rebond:!sr}).catch(()=>{})}
    const a=b.querySelector('.onglet.actif');if(a&&a.dataset.o!==dId){dId=a.dataset.o;P.activer({id:dId}).catch(()=>{})}
    const t=a?hex(getComputedStyle(a).color):'';if(t&&t!==dTeinte){dTeinte=t;P.teinte({teinte:t}).catch(()=>{})}}
  P.etat().then(r=>{if(!r||!r.actif)return;pret=true;
    document.documentElement.classList.add('barre-native');
    P.addListener('choix',d=>{const b=bar();const t=b&&b.querySelector(`.onglet[data-o="${d.id}"]`);if(t){dId=d.id;t.click()}});
    configurer();
    const ob=new MutationObserver(()=>{configurer();maj()});
    const brancher=()=>{const b=bar();if(b)ob.observe(b,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})};
    brancher();new MutationObserver(()=>{maj();configurer()}).observe(document.body,{attributes:true,attributeFilter:['class','data-theme']});
    new MutationObserver(()=>{dTeinte='';maj()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class']});
    setInterval(()=>{brancher();configurer();maj()},400)}).catch(()=>{});
})();


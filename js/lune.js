/* Darsi — la lune de l'accueil suit la vraie phase ; un appui ouvre l'écran « La lune » (2026-11-30).
   Calcul simple (mois synodique moyen depuis la nouvelle lune du 6 janvier 2000) : précis à quelques heures près. */
'use strict';
const LU_TXT={
 fr:{lu_titre:"La lune ce soir",lu_ph:["Nouvelle lune","Premier croissant","Premier quartier","Lune gibbeuse croissante","Pleine lune","Lune gibbeuse décroissante","Dernier quartier","Dernier croissant"],
  lu_ecl:"Éclairée à {n} %",lu_age:"Âge de la lune",lu_ageV:"{n} jours",lu_jourH:"Jour du mois hégirien",lu_pleine:"Prochaine pleine lune",lu_nouv:"Prochaine nouvelle lune",
  lu_blancs:"Les jours blancs",lu_blancsT:"Le Prophète ﷺ jeûnait trois jours chaque mois, les 13, 14 et 15 du mois lunaire, quand la lune est pleine (an-Nasa'i, at-Tirmidhi).",
  lu_auj:"C'est aujourd'hui : jour {n} sur 3.",lu_dans:"Ils commencent dans {n} jours.",lu_demain:"Ils commencent demain.",
  lu_ayah:"« C'est Lui qui a fait du soleil une clarté et de la lune une lumière, et Il en a déterminé les phases afin que vous sachiez le nombre des années et le calcul du temps. » (Yunus, 10:5)",
  lu_note:"Phase calculée : le début du mois reste fixé par l'observation du croissant."},
 en:{lu_titre:"The moon tonight",lu_ph:["New moon","Waxing crescent","First quarter","Waxing gibbous","Full moon","Waning gibbous","Last quarter","Waning crescent"],
  lu_ecl:"{n}% illuminated",lu_age:"Moon age",lu_ageV:"{n} days",lu_jourH:"Day of the Hijri month",lu_pleine:"Next full moon",lu_nouv:"Next new moon",
  lu_blancs:"The white days",lu_blancsT:"The Prophet ﷺ fasted three days each month, the 13th, 14th and 15th of the lunar month, when the moon is full (an-Nasa'i, at-Tirmidhi).",
  lu_auj:"It's today: day {n} of 3.",lu_dans:"They start in {n} days.",lu_demain:"They start tomorrow.",
  lu_ayah:"\"It is He who made the sun a shining light and the moon a light, and determined for it phases, that you may know the number of years and account of time.\" (Yunus, 10:5)",
  lu_note:"Calculated phase: the start of the month is still set by sighting the crescent."}
};
Object.keys(LU_TXT).forEach(l=>Object.assign(I18N[l],LU_TXT[l]));
const LU_P=29.530588853,LU_REF=Date.UTC(2000,0,6,18,14);
const luAge=(d=new Date())=>(((d-LU_REF)/864e5)%LU_P+LU_P)%LU_P;
const luEcl=a=>(1-Math.cos(2*Math.PI*a/LU_P))/2;
const luPhase=a=>Math.floor(a/LU_P*8+.5)%8;
const luNom=i=>((I18N[S.langue]||{}).lu_ph||I18N.fr.lu_ph)[i];   // t() prendrait le tableau pour un pluriel

// Disque éclairé : demi-cercle + demi-ellipse du terminateur (côté droit éclairé quand la lune croît)
function luneSVG(taille=46,a=luAge()){
  const r=40,c=50,k=Math.cos(2*Math.PI*a/LU_P),rx=Math.abs(k)*r,croit=a<LU_P/2,u=++_uid;
  const bord=croit?1:0,term=croit?(k>0?0:1):(k>0?1:0);
  const d=`M${c},${c-r}A${r},${r} 0 0 ${bord} ${c},${c+r}A${rx},${r} 0 0 ${term} ${c},${c-r}Z`;
  return `<svg viewBox="0 0 100 100" width="${taille}" height="${taille}" aria-hidden="true">
   <defs><linearGradient id="lu${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--j1)"/><stop offset=".55" stop-color="var(--j2)"/><stop offset="1" stop-color="var(--j3)"/></linearGradient></defs>
   <circle cx="${c}" cy="${c}" r="${r}" fill="var(--j2)" opacity=".2"/>
   <path d="${d}" fill="url(#lu${u})"/></svg>`;
}

function ouvrirLune(){
  const now=new Date(),a=luAge(now),j=n=>fmt(new Date(+now+n*864e5),{weekday:'long',day:'numeric',month:'long'});
  const hp=(LU_P/2-a+LU_P)%LU_P,nv=LU_P-a,h=hijriDe(now),jh=h?h.day:null;
  let bl='';if(jh){bl=jh>=13&&jh<=15?t('lu_auj',{n:jh-12}):jh===12?t('lu_demain'):t('lu_dans',{n:jh<12?13-jh:Math.round(LU_P-jh+13)})}
  const ligne=(k,v)=>`<div class="lu-ligne"><span class="doux">${t(k)}</span><b>${v}</b></div>`;
  $('e-lune').innerHTML=boutonRetour("aller('accueil')")+`<div class="surtitre">${ic('lune','sm')} ${t('lu_titre')}</div>
    <div class="lu-grande">${luneSVG(170,a)}</div>
    <h2 class="centre">${luNom(luPhase(a))}</h2><p class="doux centre">${t('lu_ecl',{n:Math.round(luEcl(a)*100)})}</p>
    <div class="carte">${ligne('lu_age',t('lu_ageV',{n:a.toFixed(1).replace('.',S.langue==='fr'?',':'.')}))}${jh?ligne('lu_jourH',jh):''}
      ${ligne('lu_pleine',hp<.5?luNom(4):esc(j(hp)))}${ligne('lu_nouv',esc(j(nv)))}</div>
    <div class="carte"><div class="surtitre">${ic('etoile','sm')} ${t('lu_blancs')}</div><p>${t('lu_blancsT')}</p>${bl?`<p><b>${bl}</b></p>`:''}</div>
    <div class="carte"><p class="doux" dir="auto">${t('lu_ayah')}</p></div><p class="petit centre">${t('lu_note')}</p>`;
  aller('lune');
}

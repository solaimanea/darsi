/* Darsi — groupes à distance : un code, chacun sur son téléphone, le même quiz chaque jour, un classement.
   Serveur : serveur/groupes.sql (fonctions dz_g_*). Chargé après app.js, en_ligne.js, imam.js.
   Sur le téléphone : S.gl = {jeton, code, nom, joue, attente}. Textes : français d'abord (repli automatique ailleurs). */
'use strict';
const NB_GROUPE=10,LIEN_GROUPE='https://app.getdarsi.com/?groupe=';
Object.assign(I18N.fr,{
 gl_titre:"Quiz à distance",gl_txt:"Chacun sur son téléphone, le même quiz chaque jour.",gl_ouvrir:"Jouer à distance",gl_creer:"Créer un groupe",gl_rejoindre:"Rejoindre un groupe",
 gl_code:"Code d'invitation",gl_pseudo:"Ton pseudo",gl_pseudoInfo:"Visible par le groupe. Un pseudo suffit, pas besoin de ton vrai nom.",gl_nom:"Nom du groupe",gl_inviter:"Inviter sur WhatsApp",gl_copier:"Copier le lien",gl_copie:"Lien copié",
 gl_jouer:"Jouer le quiz du jour",gl_fait:"Quiz du jour terminé. Reviens demain, in shâ' Allâh.",gl_jour:"Aujourd'hui",gl_semaine:"7 jours",gl_total:"Total",gl_pasJoue:"Pas encore joué",
 gl_quitter:"Quitter le groupe",gl_quitterOk:"Quitter le groupe ? Ton pseudo et tes scores y seront effacés.",gl_exclure:"Retirer",gl_exclureOk:"Retirer {n} du groupe ? Le code changera.",gl_nouveau:"Changer le code",
 gl_msg:"Rejoins notre quiz sur Darsi ! Touche ce lien :\n{l}",gl_membres:"{n} / {m} joueurs",gl_actualiser:"Actualiser",gl_enAttente:"Score gardé sur ton téléphone : il partira dès que tu auras du réseau, aujourd'hui seulement.",gl_perdu:"Le score d'un jour passé n'a pas pu être envoyé.",gl_envoye:"Score envoyé au groupe",gl_dejaEnvoye:"Ton premier score du jour est déjà enregistré",
 gl_garder:"Garder mon accès",gl_garderInfo:"Un nouveau téléphone, ou l'appli effacée ? Ce texte secret te rend ta place. Garde-le pour toi : qui l'a peut jouer, retirer des joueurs ou quitter à ta place.",gl_copierAcces:"Copier mon accès secret",gl_accesCopie:"Accès copié. Garde-le dans un endroit sûr.",
 gl_retrouver:"Retrouver ma place",gl_collerAcces:"Colle ton accès secret",gl_e_acces:"Cet accès ne marche pas. Vérifie que tu as tout copié.",
 gl_ontJoue:["{n} joueur sur {m} a joué aujourd'hui","{n} joueurs sur {m} ont joué aujourd'hui"],gl_tonRang:"Tu es {r} sur {m} pour l'instant",gl_seul:"Tu es la première personne à jouer aujourd'hui. Le classement bougera quand les autres auront joué.",gl_mesRep:"Voir mes réponses",gl_egalite:"Égalité",
 gl_regle:"D'abord les bonnes réponses. À égalité, le plus rapide passe devant. Le chrono tourne aussi si tu quittes l'écran.",gl_regleMoy:"À égalité, le temps moyen par question départage.",gl_parQ:"{s} par question",
 tu_titre:"Comment ça marche ?",tu_q:"{n} questions",tu_qT:"Les mêmes pour tout le groupe. Une seule partie par jour.",tu_qL:"Chacun joue à son tour sur ce téléphone.",tu_juste:"Réponds juste d'abord",tu_justeT:"Chaque bonne réponse vaut 1 point.",
 tu_vite:"Puis réponds vite",tu_viteT:"À égalité de points, le plus rapide passe devant.",tu_chrono:"Le chrono ne s'arrête pas",tu_chronoT:"Il démarre à la première question et continue même si tu quittes l'écran.",tu_chronoL:"Il démarre à chaque première question de ton tour.",
 tu_podium:"Le podium à la fin",tu_podiumT:"Tu découvres ta place et tes corrections.",tu_go:"Bismillâh, je commence",tu_goL:"Bismillâh, on commence",tu_plus:"Plus tard",
 gl_heroT:"Le quiz de la famille",gl_heroS:"Chaque jour, les mêmes questions pour tous. Où que tu sois.",gl_et1:"Crée un groupe et envoie le lien",gl_et2:"Chacun joue sur son téléphone",gl_et3:"Le podium départage la famille",gl_jaiCode:"J'ai un code",gl_retrouverT:"Nouveau téléphone ? Colle l'accès secret que tu avais gardé.",
 gl_charge:"On retrouve ta famille…",gl_duJour:"Quiz du jour",gl_attend:"10 questions t'attendent",gl_faitT:"C'est fait pour aujourd'hui",gl_faitS:"Reviens demain, in shâ' Allâh.",gl_inviterT:"Inviter la famille",gl_gerer:"Gérer le groupe",gl_vieux:"Sans réseau : derniers scores connus.",gl_reessayer:"Réessayer",
 fq_titre:"Nos questions",fq_sous:"Écris tes propres questions pour la famille.",fq_nouv:["{n} question à découvrir","{n} questions à découvrir"],fq_intro:"Écrites par ta famille, pour ta famille. Elles ne comptent pas dans le classement.",fq_ecrire:"Écrire une question",fq_vide:"Aucune question pour l'instant. Lance-toi !",
 fq_non:"Questions écrites par la famille, non vérifiées par Darsi.",fq_de:"De {n}",fq_bonne:"Bonne réponse",fq_rate:"Ce n'était pas ça",fq_tienne:"Ta question",fq_retirer:"Retirer",fq_retirerOk:"Retirer cette question pour tout le groupe ?",fq_q:"Ta question",fq_rep:"Bonne réponse",fq_leurre:"Mauvaise réponse {n}",fq_src:"Source (facultatif)",fq_envoyer:"Envoyer à la famille",fq_ok:"Question envoyée à la famille",fq_source:"Source indiquée : {s}",
 fq_grp:"Crée ou rejoins un groupe pour écrire tes questions.",gl_e_donnees:"Remplis la question et quatre réponses différentes.",gl_e_question:"Cette question n'existe plus.",gl_e_bientot:"Bientôt disponible.",
 gl_e_hors_ligne:"Pas de connexion à Internet.",gl_e_code:"Code inconnu. Vérifie-le avec la personne qui t'a invité.",gl_e_plein:"Ce groupe est complet.",gl_e_plus:"Darsi Plus n'a pas pu être vérifié. Ouvre Darsi Plus et touche « Restaurer mes achats », puis réessaie.",gl_e_pseudo:"Ce pseudo est déjà pris dans le groupe.",gl_e_champs:"Écris au moins 2 lettres.",gl_e_jeton:"Tu ne fais plus partie de ce groupe.",gl_e_trop:"Trop de demandes. Réessaie plus tard.",gl_e_maj:"Mets Darsi à jour pour jouer ce quiz.",gl_e_autre:"Ça n'a pas marché. Réessaie.",
});
const glErreur=e=>{if(e.code==='code'&&S.invite)invMontrerCode();const k='gl_e_'+e.code;toast(t(I18N.fr[k]?k:'gl_e_autre'))};
// Création : le serveur vérifie Darsi Plus (achat RevenueCat ou code web). Ancien serveur sans dz_g_creer2 : ancienne création.
async function glCreer(nom,p,couleur){
  let code='';try{code=localStorage.getItem('darsi-plus-code')||''}catch(e){}
  const rc=typeof ACHATS!=='undefined'?await ACHATS.idAchat():'';
  let r;
  try{r=await rpc('dz_g_creer2',{p_nom:nom,p_pseudo:p,p_couleur:couleur,p_rc:rc,p_code:code})}
  catch(e){if(/dz_g_creer2|PGRST202|Could not find/.test(e.message||''))return rpc('dz_g_creer',{p_nom:nom,p_pseudo:p,p_couleur:couleur});throw e}
  if(r&&r.erreur){const e=new Error(r.erreur);e.code=r.erreur;throw e}
  return r;
}
// Rejoindre (2026-12-10) : dz_g_rejoindre2 limite les essais par appareil et note les codes faux ; elle renvoie {erreur} au lieu de lever.
// Serveur sans dz_g_rejoindre2 (PGRST202) : ancienne fonction.
async function glRejoindre(code,p,couleur){
  let r;
  try{r=await rpc('dz_g_rejoindre2',{p_code:code,p_pseudo:p,p_couleur:couleur})}
  catch(e){if(/dz_g_rejoindre2|PGRST202|Could not find/.test(e.message||''))return rpc('dz_g_rejoindre',{p_code:code,p_pseudo:p,p_couleur:couleur});throw e}
  if(r&&r.erreur){const e=new Error(r.erreur);e.code=r.erreur;throw e}
  return r;
}
const GL_FAITES=new Set();   // évite un double appui pendant un envoi
async function glFaire(nom,f){if(GL_FAITES.has(nom))return;GL_FAITES.add(nom);try{return await f()}catch(e){if(e.code==='jeton'){S.gl=null;GL=null;FQ=null;sauver();if(famActive())glFormulaire('choix')}if(nom==='voir'&&e.code==='hors_ligne'){if(famActive())glHorsLigne()}else glErreur(e)}finally{GL_FAITES.delete(nom)}}
/* 2026-11-25 : l'onglet Famille EST le quiz à distance (plus de groupe sur un seul téléphone ; les anciennes données S.groupe restent gardées). */
const famActive=()=>$('e-famille').classList.contains('actif');
let GL_TRI=null;
ouvrirFamille=function(){
  if(!S.gl)return glFormulaire(S.invite?'rejoindre':'choix');
  if(GL&&GL.code===S.gl.code)glDessiner();
  else if(S.gl.vue){GL=S.gl.vue;glDessiner()}
  else $('e-famille').innerHTML=`<div class="fam-charge">${ic('globe','lg')}<p class="doux">${t('gl_charge')}</p></div>`;
  aller('famille');return voirGroupe();
};
const ouvrirGroupes=()=>ouvrirFamille();
function glFormulaire(mode){
  const z=$('e-famille'),tete=boutonRetour('delete S.invite;ouvrirFamille()');
  if(mode==='choix')z.innerHTML=`<div class="fam-hero"><div class="fam-ronds">${['A','Y','N','S','L'].map((x,i)=>`<span class="avatar" style="background:${COULEURS[[0,4,2,5,1][i]]}">${x}</span>`).join('')}</div>
      <h2>${t('gl_heroT')}</h2><p class="doux">${t('gl_heroS')}</p></div>
    <div class="carte fam-etapes">${[['partage','gl_et1'],['telephone','gl_et2'],['trophee','gl_et3']].map(([i,k])=>`<div class="tu-l"><div class="pastille">${ic(i)}</div><b>${t(k)}</b></div>`).join('')}</div>
    <button class="btn" id="gl-creer" onclick="glFormulaire('creer')">${ic('plus')} ${t('gl_creer')}</button><button class="btn sec" id="gl-rejoindre" onclick="glFormulaire('rejoindre')">${t('gl_jaiCode')}</button>
    <button class="fam-lien" id="gl-retrouver" onclick="glFormulaire('retrouver')">${t('gl_retrouver')}</button>
    ${carteQuestions()}<div class="carte">${carteImam()}</div>`;
  else if(mode==='retrouver')z.innerHTML=tete+`<h2>${t('gl_retrouver')}</h2><p class="doux">${t('gl_retrouverT')}</p><label for="gl-acces">${t('gl_collerAcces')}</label><textarea id="gl-acces" dir="ltr" autocomplete="off" spellcheck="false"></textarea>
    <button class="btn" id="gl-ok" onclick="glRetrouver()">${t('gl_retrouver')}</button>`;
  else z.innerHTML=tete+`<h2>${t('gl_'+mode)}</h2>
    ${mode==='creer'?`<label for="gl-nom">${t('gl_nom')}</label><input id="gl-nom" maxlength="30" autocomplete="off" placeholder="${t('maFamilleDefaut')}">`
      :`${S.invite?`<p class="doux" id="inv-ok">${t('inv_ok')}</p>`:''}<div id="gl-code-zone"${S.invite?' hidden':''}><label for="gl-code">${t('gl_code')}</label><input id="gl-code" class="fam-code" maxlength="12" autocomplete="off" autocapitalize="characters" dir="ltr" placeholder="XXXX-XXXX" value="${esc(S.invite||'')}"></div>${S.invite?`<button class="fam-lien" id="inv-autre" onclick="invMontrerCode()">${t('inv_autre')}</button>`:''}`}
    <label for="gl-pseudo">${t('gl_pseudo')}</label><input id="gl-pseudo" maxlength="20" autocomplete="off" value="${esc(S.prenom)}"><p class="petit">${t('gl_pseudoInfo')}</p>
    <button class="btn" id="gl-ok" onclick="glValider('${mode}')">${t('gl_'+mode)}</button>`;
  aller('famille');
}
function glValider(mode){return glFaire('entrer',async()=>{
  const p=$('gl-pseudo').value.trim(),couleur=COULEURS[Math.random()*COULEURS.length|0],nom=mode==='creer'?($('gl-nom').value.trim()||t('maFamilleDefaut')):'';
  if(p.length<2||(mode==='creer'&&nom.length<2)){toast(t('gl_e_champs'));return}
  const r=mode==='creer'?await glCreer(nom,p,couleur):await glRejoindre($('gl-code').value,p,couleur);
  S.gl={jeton:r.jeton,code:r.code,joue:null,attente:null};delete S.invite;sauver();await glVoir();
})}
// Accès secret = le jeton de ce téléphone. Jamais dans une adresse web ni dans l'invitation.
function glRetrouver(){return glFaire('retrouver',async()=>{
  const j=$('gl-acces').value.replace(/[^0-9a-fA-F-]/g,'').toLowerCase();
  let g;try{g=await rpcJour('dz_g_voir',{p_jeton:j})}catch(e){if(e.code==='jeton')e.code='acces';throw e}
  S.gl={jeton:j,code:g.code,joue:null,attente:null};delete S.invite;sauver();await glVoir();
})}
function glCopierAcces(){const j=S.gl.jeton;(navigator.clipboard?navigator.clipboard.writeText(j):Promise.reject()).then(()=>toast(t('gl_accesCopie')),()=>prompt(t('gl_copierAcces'),j))}
let GL=null;
/* 2026-11-25 : jour LOCAL de chaque joueur (tous les fuseaux). Serveur pas encore à jour (serveur/fuseaux.sql) : jour de Paris, comme avant. */
let GL_LOCAL=false;
async function rpcJour(fn,args,jour){
  try{const r=await rpc(fn,{...args,p_jour:jour||dateCle()});GL_LOCAL=true;return r}
  catch(e){if(!/Could not find the function/.test(e.code||''))throw e;GL_LOCAL=false;return rpc(fn,args)}
}
function voirGroupe(){return glFaire('voir',glVoir)}
function glHorsLigne(){if(GL){const i=$('fam-info');if(i)i.textContent=t('gl_vieux')}else $('e-famille').innerHTML=`<div class="fam-charge">${ic('globe','lg')}<p class="doux">${t('gl_e_hors_ligne')}</p><button class="btn sec" onclick="voirGroupe()">${t('gl_reessayer')}</button></div>`}
async function glVoir(){
  await glEnvoyer();
  GL=await rpcJour('dz_g_voir',{p_jeton:S.gl.jeton});
  S.gl.code=GL.code;S.gl.nom=GL.nom;
  FQ=await rpc('dz_g_q_liste',{p_jeton:S.gl.jeton}).catch(()=>FQ);
  const moi=GL.membres.find(m=>m.id===GL.moi);if(moi&&moi.jour!==null)S.gl.joue=GL.jour;
  S.gl.vue=GL;sauver();if(famActive())glDessiner();
}
// Podium : L = [{nom, couleur, score}] déjà trié. À égalité, même rang et même hauteur de marche.
// Ordre : score, puis rapidité (au dixième de seconde, comme affiché ; sans temps connu = après).
const dixieme=ms=>ms==null?Infinity:Math.round(ms/100),compare=(a,b)=>b.score-a.score||(dixieme(a.ms)===dixieme(b.ms)?0:dixieme(a.ms)-dixieme(b.ms));
const rangDe=(L,x)=>L.findIndex(y=>compare(y,x)===0)+1;
function duree(ms){if(ms==null)return '';const d=dixieme(ms);return d<600?(d/10).toLocaleString(S.langue+'-u-nu-latn',{minimumFractionDigits:1,maximumFractionDigits:1})+' s':Math.floor(d/600)+' min '+String(Math.floor(d%600/10)).padStart(2,'0')+' s'}
// Chrono : temps passé sur chaque question, de son affichage à la validation
let CHRONO_MS=0,CHRONO_T0=0;
const _lancerQuiz=lancerQuiz,_enregistrer=enregistrer;
lancerQuiz=function(...a){CHRONO_MS=0;const r=_lancerQuiz(...a);CHRONO_T0=Date.now();return r};
enregistrer=function(){CHRONO_MS+=Math.max(0,Date.now()-CHRONO_T0);CHRONO_T0=Date.now();const r=_enregistrer();CHRONO_T0=Date.now();return r};
function podiumHTML(L,sur){
  const trois=L.slice(0,3);if(!trois.length)return '';
  const place=trois.length===3?[1,0,2]:trois.length===2?[1,0]:[0];
  return `<div class="podium">${place.map(i=>{const x=trois[i],r=rangDe(L,x);return `<div class="pod pod${r}" style="--retard:${[.75,.4,.05][i]+(3-trois.length)*-.05}s">
    <div class="pod-haut">${r===1?`<svg class="pod-couronne" viewBox="0 0 48 30" aria-hidden="true"><path d="M4 26 2 7l12 8L24 2l10 13 12-8-2 19z"/></svg>`:''}${avatar({nom:x.nom,couleur:x.couleur},r===1?'grand':'')}
      <b class="pod-nom">${esc(x.nom)}</b><span class="pod-score">${x.score}${sur?' / '+sur:''}</span>${x.ms!=null?`<span class="pod-temps">${sur?duree(x.ms):t('gl_parQ',{s:duree(x.ms)})}</span>`:''}</div><div class="pod-marche"><span>${r}</span></div></div>`}).join('')}</div>`;
}
let GL_FIN=false;   // vrai juste après un quiz : arrivée animée
function glDessiner(tri){
  const fin=GL_FIN;GL_FIN=false;const joue=S.gl.joue===GL.jour;
  tri=GL_TRI=tri||GL_TRI||(joue?'jour':'semaine');
  const val=m=>({score:m[tri]===null?-1:+m[tri],ms:m['t_'+tri]}),L=GL.membres.slice().sort((a,b)=>compare(val(a),val(b))),V=L.map(val);
  const C=L.filter(m=>tri==='jour'?m.jour!==null:+m[tri]>0).map(m=>({id:m.id,nom:m.pseudo,couleur:m.couleur,score:+m[tri],ms:m['t_'+tri]})),aJoue=GL.membres.filter(m=>m.jour!==null).length,moi=C.find(x=>x.id===GL.moi);
  const rang=moi?t('gl_tonRang',{r:rangDe(C,moi)+(C.filter(x=>compare(x,moi)===0).length>1?' ('+(S.langue==='de'?t('gl_egalite'):minInitiale(t('gl_egalite')))+')':''),m:GL.membres.length}):'';
  $('e-famille').innerHTML=`<div class="fam-tete"><div><div class="surtitre">${ic('famille','sm')} ${t('gl_membres',{n:L.length,m:GL.max})}</div><h2>${esc(GL.nom)}</h2></div>
      <a class="fam-inv" target="_blank" rel="noopener" href="${glLienWA()}" aria-label="${t('gl_inviter')}">${ic('plus','sm')} ${t('gl_inviterT')}</a></div><p class="petit" id="fam-info"></p>
    ${joue?`<div class="fam-jour fait"><div class="pastille">${ic('check')}</div><div><b>${fin&&moi?(aJoue===1?t('gl_seul'):rang):t('gl_faitT')}</b><p>${S.gl.attente?t('gl_enAttente'):t('gl_faitS')}</p></div></div>`
      :`<div class="fam-jour"><div class="surtitre">${t('gl_duJour')}</div><b class="fam-gros">${t('gl_attend')}</b><p>${t('gl_ontJoue',{n:aJoue,m:L.length})}</p><button class="btn" id="gl-jouer" onclick="glJouer()">${ic('cible')} ${t('gl_jouer')}</button></div>`}
    <div class="filtres">${['jour','semaine','total'].map(k=>`<button class="filtre ${k===tri?'actif':''}" onclick="glDessiner('${k}')">${t('gl_'+k)}</button>`).join('')}</div>
    <div class="${fin?'arrivee':''}">${podiumHTML(C,tri==='jour'?NB_GROUPE:0)}</div>
    ${tri==='jour'&&joue?`<p class="petit" style="text-align:center">${t('gl_ontJoue',{n:aJoue,m:L.length})}</p>`:''}
    ${fin?`<button class="btn sec" id="gl-mesrep" onclick="aller('resultat')">${t('gl_mesRep')}</button>`:''}
    <div class="carte"><h3 class="titre-carte">${t('classement')}</h3><p class="petit">${t(tri==='jour'?'gl_regle':'gl_regleMoy')}</p>${L.map(m=>`<div class="membre ${m.id===GL.moi?'moi':''}" style="cursor:default"><span class="rang">${m[tri]===null?'–':rangDe(V,val(m))}</span>${avatar({nom:m.pseudo,couleur:m.couleur})}
      <div class="nom">${esc(m.pseudo)}${m.id===GL.moi?` <span class="doux">${t('moi')}</span>`:''}${m[tri]===null?`<div class="petit">${t('gl_pasJoue')}</div>`:val(m).ms!=null?`<div class="petit">${tri==='jour'?duree(val(m).ms):t('gl_parQ',{s:duree(val(m).ms)})}</div>`:''}</div><b>${m[tri]===null?'':+m[tri]}</b></div>`).join('')}</div>
    <div class="carte fam-invite"><div class="petit">${t('gl_code')}</div><h2 dir="ltr" id="gl-code-vu">${esc(GL.code.slice(0,4)+'-'+GL.code.slice(4))}</h2>
      <a class="btn" target="_blank" rel="noopener" href="${glLienWA()}">${t('gl_inviter')}</a><button class="btn sec" onclick="glCopier()">${t('gl_copier')}</button></div>
    <details class="carte" id="gl-gerer"><summary>${ic('reglages','sm')} ${t('gl_gerer')}</summary>
      ${GL.chef?`${GL.membres.filter(m=>m.id!==GL.moi).map(m=>`<div class="membre" style="cursor:default">${avatar({nom:m.pseudo,couleur:m.couleur})}<div class="nom">${esc(m.pseudo)}</div><button class="retour" data-exclure="${m.id}">${t('gl_exclure')}</button></div>`).join('')}<button class="btn sec" onclick="glNouveau()">${t('gl_nouveau')}</button>`:''}
      <h3 class="titre-carte" style="margin-top:18px">${t('gl_garder')}</h3><p class="petit">${t('gl_garderInfo')}</p><button class="btn sec" id="gl-acces-copier" onclick="glCopierAcces()">${t('gl_copierAcces')}</button>
      <button class="btn danger" onclick="glQuitter()">${t('gl_quitter')}</button></details>
    ${carteQuestions()}<div class="carte">${carteImam()}</div>`;
  $('e-famille').querySelectorAll('[data-exclure]').forEach(b=>b.onclick=()=>glExclure(b.dataset.exclure));
}
const glLienWA=()=>'https://wa.me/?text='+encodeURIComponent(t('gl_msg',{l:LIEN_GROUPE+GL.code}));
function glCopier(){const l=LIEN_GROUPE+GL.code;(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(()=>toast(t('gl_copie')),()=>prompt(t('gl_copier'),l))}
function glExclure(id){const m=GL.membres.find(x=>x.id===id);if(confirm(t('gl_exclureOk',{n:m.pseudo})))glFaire('exclure',async()=>{await rpc('dz_g_exclure',{p_jeton:S.gl.jeton,p_membre:id});await glVoir()})}
function glNouveau(){glFaire('code',async()=>{await rpc('dz_g_nouveau_code',{p_jeton:S.gl.jeton});await glVoir()})}
function glQuitter(){if(confirm(t('gl_quitterOk')))glFaire('quitter',async()=>{await rpc('dz_g_quitter',{p_jeton:S.gl.jeton});S.gl=null;GL=null;FQ=null;sauver();glFormulaire('choix')})}

// Leçons communes aux 9 langues seulement (les nouvelles f-* et m-* attendent relecture et traduction)
const glLecons=()=>LECONS.filter(l=>!/^(f|m)-/.test(l.id));
function glProposer(){return melanger(glLecons().flatMap(l=>questionsDe(l.id)).filter(q=>!q.m)).slice(0,NB_GROUPE).map(q=>q.uid)}
/* ---------- Questions écrites par la famille (serveur/questions_famille.sql) ---------- */
let FQ=null;
const fqRep=()=>(S.gl.qr=S.gl.qr||{});
function carteQuestions(){
  const n=S.gl&&FQ?FQ.filter(x=>!x.moi&&fqRep()[x.id]===undefined).length:0;
  return `<div class="carte" id="carte-questions"><div class="ligne-theme" onclick="${S.gl?'ouvrirQuestions()':"toast(t('fq_grp'))"}"><div class="pastille">${ic('plume')}</div><div class="milieu"><b>${t('fq_titre')}</b><div class="petit">${n?t('fq_nouv',{n}):t('fq_sous')}</div></div>${n?`<span class="pastille-nb">${n}</span>`:''}${ic('droite','sm')}</div></div>`;
}
const fqErreur=e=>{if(/Could not find the function/.test(e.code||''))e.code='bientot';throw e};
function ouvrirQuestions(){return glFaire('questions',async()=>{FQ=await rpc('dz_g_q_liste',{p_jeton:S.gl.jeton}).catch(fqErreur);if(S.gl)fqDessiner()})}
function fqDessiner(){
  $('e-question').innerHTML=boutonRetour('ouvrirFamille()')+`<div class="surtitre">${ic('plume','sm')} ${esc(GL.nom)}</div><h2>${t('fq_titre')}</h2><p class="doux">${t('fq_intro')}</p>
    <button class="btn" id="fq-ecrire" onclick="fqFormulaire()">${ic('plus')} ${t('fq_ecrire')}</button>
    ${FQ.length?`<p class="petit">${t('fq_non')}</p>`:`<p class="doux" style="text-align:center;margin-top:30px">${t('fq_vide')}</p>`}
    ${FQ.map((x,k)=>{const rep=fqRep()[x.id],vu=x.moi||rep!==undefined;return `<div class="carte fq" data-k="${k}"><div class="fq-tete">${avatar({nom:x.auteur,couleur:x.couleur})}<span class="doux">${x.moi?t('fq_tienne'):esc(t('fq_de',{n:x.auteur}))}</span>${x.suppr?`<button class="retour" data-suppr="${k}">${t('fq_retirer')}</button>`:''}</div>
      <p class="fq-q">${esc(x.q)}</p>${fqOrdre(x).map(i=>vu?`<div class="cor-choix ${i===x.b?'bon':i===rep?'faux':''}">${i===x.b?ic('check','sm'):i===rep?ic('croix','sm'):'<i></i>'}<span>${esc(x.c[i])}</span></div>`:`<button class="choix" data-k="${k}" data-i="${i}"><span>${esc(x.c[i])}</span></button>`).join('')}
      ${rep!==undefined?`<p class="petit"><b>${t(rep===x.b?'fq_bonne':'fq_rate')}</b></p>`:''}${vu&&x.src?`<p class="petit">${esc(t('fq_source',{s:x.src}))}</p>`:''}</div>`}).join('')}`;
  const z=$('e-question');
  z.querySelectorAll('.choix').forEach(b=>b.onclick=()=>{const x=FQ[+b.dataset.k],y=scrollY;fqRep()[x.id]=+b.dataset.i;sauver();vibrer(+b.dataset.i===x.b?[12,40,12]:30);fqDessiner();scrollTo(0,y)});
  z.querySelectorAll('[data-suppr]').forEach(b=>b.onclick=()=>{if(confirm(t('fq_retirerOk')))glFaire('fqsuppr',async()=>{await rpc('dz_g_q_retirer',{p_jeton:S.gl.jeton,p_id:FQ[+b.dataset.suppr].id});await ouvrirQuestions()})});
  aller('question');
}
// Ordre des réponses propre à chaque question, stable d'un affichage à l'autre (la bonne est toujours envoyée en premier)
function fqOrdre(x){let h=0;for(const c of x.id)h=(h*31+c.charCodeAt(0))>>>0;const a=[0,1,2,3];for(let i=3;i>0;i--){h=(h*1103515245+12345)>>>0;const j=(h>>>8)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function fqFormulaire(){
  $('e-question').innerHTML=boutonRetour('fqDessiner()')+`<h2>${t('fq_ecrire')}</h2><p class="petit">${t('fq_non')}</p><label for="fq-q">${t('fq_q')}</label><textarea id="fq-q" maxlength="200"></textarea>
    <label for="fq-0">${t('fq_rep')}</label><input id="fq-0" class="fq-juste" maxlength="80" autocomplete="off">${[1,2,3].map(n=>`<label for="fq-${n}">${t('fq_leurre',{n})}</label><input id="fq-${n}" maxlength="80" autocomplete="off">`).join('')}
    <label for="fq-src">${t('fq_src')}</label><input id="fq-src" maxlength="200" autocomplete="off"><button class="btn" id="fq-ok" onclick="fqEnvoyer()">${t('fq_envoyer')}</button>`;
  aller('question');
}
function fqEnvoyer(){return glFaire('fqenvoi',async()=>{
  const v=i=>$(i).value.trim();
  await rpc('dz_g_q_ajouter',{p_jeton:S.gl.jeton,p_q:v('fq-q'),p_c:[0,1,2,3].map(n=>v('fq-'+n)),p_b:0,p_src:v('fq-src')}).catch(fqErreur);
  toast(t('fq_ok'));await ouvrirQuestions();
})}
// Tutoriel avant chaque quiz de famille ; le chrono ne part qu'après le décompte.
function tutoQuiz(local,nb,go){
  const L=[['livre',t('tu_q',{n:nb}),t(local?'tu_qL':'tu_qT')],['check',t('tu_juste'),t('tu_justeT')],['flamme',t('tu_vite'),t('tu_viteT')],['chrono',t('tu_chrono'),t(local?'tu_chronoL':'tu_chronoT')],['trophee',t('tu_podium'),t('tu_podiumT')]];
  const z=document.createElement('div');z.id='tuto';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');
  z.innerHTML=`<div class="tu-in"><h2>${t('tu_titre')}</h2>${L.map(([i,a,b],k)=>`<div class="tu-l" style="--k:${k}"><div class="pastille">${ic(i)}</div><div><b>${a}</b><p class="petit">${b}</p></div></div>`).join('')}
    <button class="btn" id="tu-go">${t(local?'tu_goL':'tu_go')}</button><button class="btn sec" id="tu-non">${t('tu_plus')}</button></div>`;
  document.body.appendChild(z);
  z.querySelector('#tu-non').onclick=()=>z.remove();
  z.querySelector('#tu-go').onclick=()=>{if(local){z.remove();go();return}
    let n=3;const pas=()=>{if(!n){z.remove();go();return}z.innerHTML=`<div class="tu-dec" aria-live="assertive">${n}</div>`;vibrer(12);n--;setTimeout(pas,700)};pas()};
}
const _lancerDefi=lancerDefi;
lancerDefi=function(){if(S.groupe.membres.length<2)return _lancerDefi();tutoQuiz(true,NB_DEFI,_lancerDefi)};
function glJouer(){return glFaire('jouer',async()=>{
  if(!GL||GL_LOCAL&&GL.jour!==dateCle()||!GL_LOCAL&&GL.jour!==glJourParis()){await glVoir();if(S.gl.joue===GL.jour)return}   // écran resté ouvert après minuit
  const u=await rpcJour('dz_g_quiz',{p_jeton:S.gl.jeton,p_uids:glProposer()},GL.jour),tout=new Map(LECONS.flatMap(l=>questionsDe(l.id)).map(q=>[q.uid,q])),qs=u.map(x=>tout.get(x));
  if(qs.some(q=>!q)){const e=new Error('maj');e.code='maj';throw e}
  const jour=GL.jour,nom=GL.nom;
  tutoQuiz(false,qs.length,()=>{
    if(!S.gl)return;
    // premier départ du jour gardé : quitter puis relancer ne remet pas le chrono à zéro
    if(!S.gl.debut||S.gl.debut.jour!==jour){S.gl.debut={jour,t:Date.now()};sauver()}
    lancerQuiz(qs,nom,{mode:'groupe',jour});
  });
})}
const _finir=finir;
finir=function(){
  if(CTX.mode!=='groupe')return _finir();
  $('q-barre').style.width='100%';REP.forEach(x=>{noterErreur(x.q,x.juste);vue(x.q)});
  S.gl.attente={jour:CTX.jour,loc:GL_LOCAL,bonnes,ms:Math.round(S.gl.debut&&S.gl.debut.jour===CTX.jour?Math.max(CHRONO_MS,Date.now()-S.gl.debut.t):CHRONO_MS)};S.gl.joue=CTX.jour;S.points+=PTS*POINTS_BONNE+activite();sauver();
  montrerResultat(bonnes,TOT,bonnes===TOT?t('resParfait'):bonnes>=TOT/2?t('resBravo'):t('resProgres'),'','ouvrirGroupes()',REP);
  // score envoyé → podium du groupe ; sans réseau, on reste sur le résultat et le score partira plus tard
  glVoirFin();
};
async function glVoirFin(){
  try{await glEnvoyer();const g=await rpcJour('dz_g_voir',{p_jeton:S.gl.jeton});
    if(!$('e-resultat').classList.contains('actif'))return;   // déjà parti ailleurs
    GL=g;S.gl.code=g.code;S.gl.nom=g.nom;S.gl.vue=g;sauver();GL_FIN=true;GL_TRI='jour';glDessiner();aller('famille');pluie();vibrer([20,60,20]);
  }catch(e){if(e.code==='jeton'){S.gl=null;GL=null;FQ=null;sauver();glErreur(e)}else toast(t('gl_enAttente'))}
}
// Même podium pour le défi sur un seul téléphone
const _finTour=finTour;
finTour=function(){(DEFI.ms=DEFI.ms||{})[DEFI.ordre[DEFI.i]]=CHRONO_MS;_finTour()};
const _classement=classement;
classement=function(){
  _classement();
  const L=DEFI.ordre.map(id=>({nom:membre(id).nom,couleur:membre(id).couleur,score:DEFI.scores[id],ms:(DEFI.ms||{})[id]})).sort(compare);
  $('e-classement').querySelector('.carte').innerHTML=L.map(x=>`<div class="membre" style="cursor:default"><span class="rang">${rangDe(L,x)}</span>${avatar(x)}<div class="nom">${esc(x.nom)}<div class="petit">${duree(x.ms)}</div></div><b>${x.score} / ${NB_DEFI}</b></div>`).join('');
  const h=$('e-classement').querySelector('.heros');if(h)h.remove();
  $('e-classement').querySelector('h2').insertAdjacentHTML('beforebegin',`<div class="arrivee">${podiumHTML(L,NB_DEFI)}</div>`);
};
// Un score est toujours compté pour le jour où le quiz a été joué (jour local ; jour de Paris tant que le serveur n'est pas à jour).
const glJourParis=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
let GL_ENVOI=null;
function glEnvoyer(){return GL_ENVOI||(GL_ENVOI=glEnvoi().finally(()=>{GL_ENVOI=null}))}
async function glEnvoi(){
  const a=S.gl&&S.gl.attente;if(!a)return;
  if(!a.loc&&a.jour!==glJourParis()){S.gl.attente=null;sauver();toast(t('gl_perdu'));return}
  const base={p_jeton:S.gl.jeton,p_bonnes:a.bonnes};let ok;
  try{ok=await rpc('dz_g_score',a.loc?{...base,p_ms:a.ms||null,p_jour:a.jour}:{...base,p_ms:a.ms||null})}
  catch(e){if(e.code==='date'){S.gl.attente=null;sauver();toast(t('gl_perdu'));return}   // jour trop ancien : fini partout sur Terre
    if(!/Could not find the function/.test(e.code||''))throw e;ok=await rpc('dz_g_score',base)}   // serveur pas encore à jour
  if(S.gl){S.gl.attente=null;sauver()}toast(t(ok?'gl_envoye':'gl_dejaEnvoye'));
}
addEventListener('online',()=>{glEnvoyer().catch(()=>{})});
glEnvoyer().catch(()=>{});
// Lien d'invitation ?groupe=CODE : js/invitation.js

/* 2026-12-15 : écran Famille traduit (avant : français partout). Mêmes clés que I18N.fr ci-dessus. */
Object.assign(I18N.en,{
 gl_titre:"Remote quiz",gl_txt:"Everyone on their own phone, the same quiz every day.",gl_ouvrir:"Play remotely",gl_creer:"Create a group",gl_rejoindre:"Join a group",
 gl_code:"Invitation code",gl_pseudo:"Your nickname",gl_pseudoInfo:"Visible to the group. A nickname is enough, no need for your real name.",gl_nom:"Group name",gl_inviter:"Invite on WhatsApp",gl_copier:"Copy the link",gl_copie:"Link copied",
 gl_jouer:"Play today's quiz",gl_fait:"Today's quiz is done. Come back tomorrow, in shā' Allāh.",gl_jour:"Today",gl_semaine:"7 days",gl_total:"Total",gl_pasJoue:"Not played yet",
 gl_quitter:"Leave the group",gl_quitterOk:"Leave the group? Your nickname and scores will be deleted.",gl_exclure:"Remove",gl_exclureOk:"Remove {n} from the group? The code will change.",gl_nouveau:"Change the code",
 gl_msg:"Join our quiz on Darsi! Tap this link:\n{l}",gl_membres:"{n} / {m} players",gl_actualiser:"Refresh",gl_enAttente:"Score saved on your phone: it will be sent as soon as you have a connection, today only.",gl_perdu:"The score from a past day could not be sent.",gl_envoye:"Score sent to the group",gl_dejaEnvoye:"Your first score of the day is already saved",
 gl_garder:"Keep my access",gl_garderInfo:"New phone, or app deleted? This secret text gives you your place back. Keep it to yourself: whoever has it can play, remove players or leave in your place.",gl_copierAcces:"Copy my secret access",gl_accesCopie:"Access copied. Keep it somewhere safe.",
 gl_retrouver:"Get my place back",gl_collerAcces:"Paste your secret access",gl_e_acces:"This access does not work. Check that you copied all of it.",
 gl_ontJoue:["{n} player out of {m} has played today","{n} players out of {m} have played today"],gl_tonRang:"You are {r} out of {m} for now",gl_seul:"You are the first to play today. The ranking will change when the others have played.",gl_mesRep:"See my answers",gl_egalite:"Tie",
 gl_regle:"Correct answers first. In a tie, the fastest goes ahead. The timer keeps running even if you leave the screen.",gl_regleMoy:"In a tie, the average time per question decides.",gl_parQ:"{s} per question",
 tu_titre:"How does it work?",tu_q:"{n} questions",tu_qT:"The same for the whole group. One game per day.",tu_qL:"Everyone plays in turn on this phone.",tu_juste:"Answer correctly first",tu_justeT:"Each correct answer is worth 1 point.",
 tu_vite:"Then answer fast",tu_viteT:"With equal points, the fastest goes ahead.",tu_chrono:"The timer never stops",tu_chronoT:"It starts at the first question and keeps going even if you leave the screen.",tu_chronoL:"It starts at the first question of your turn.",
 tu_podium:"The podium at the end",tu_podiumT:"You see your place and your corrections.",tu_go:"Bismillāh, let me start",tu_goL:"Bismillāh, let's start",tu_plus:"Later",
 gl_heroT:"The family quiz",gl_heroS:"Every day, the same questions for everyone. Wherever you are.",gl_et1:"Create a group and send the link",gl_et2:"Everyone plays on their own phone",gl_et3:"The podium decides the winner",gl_jaiCode:"I have a code",gl_retrouverT:"New phone? Paste the secret access you kept.",
 gl_charge:"Finding your family…",gl_duJour:"Today's quiz",gl_attend:"10 questions are waiting for you",gl_faitT:"Done for today",gl_faitS:"Come back tomorrow, in shā' Allāh.",gl_inviterT:"Invite the family",gl_gerer:"Manage the group",gl_vieux:"No connection: last known scores.",gl_reessayer:"Try again",
 fq_titre:"Our questions",fq_sous:"Write your own questions for the family.",fq_nouv:["{n} question to discover","{n} questions to discover"],fq_intro:"Written by you, for you. They do not count in the ranking.",fq_ecrire:"Write a question",fq_vide:"No questions yet. Go ahead!",
 fq_non:"Questions written by the family, not checked by Darsi.",fq_de:"By {n}",fq_bonne:"Correct answer",fq_rate:"That wasn't it",fq_tienne:"Your question",fq_retirer:"Remove",fq_retirerOk:"Remove this question for the whole group?",fq_q:"Your question",fq_rep:"Correct answer",fq_leurre:"Wrong answer {n}",fq_src:"Source (optional)",fq_envoyer:"Send to the family",fq_ok:"Question sent to the family",fq_source:"Source given: {s}",
 fq_grp:"Create or join a group to write your questions.",gl_e_donnees:"Fill in the question and four different answers.",gl_e_question:"This question no longer exists.",gl_e_bientot:"Coming soon.",
 gl_e_hors_ligne:"No internet connection.",gl_e_code:"Unknown code. Check it with the person who invited you.",gl_e_plein:"This group is full.",gl_e_plus:"Darsi Plus could not be verified. Open Darsi Plus and tap “Restore purchases”, then try again.",gl_e_pseudo:"This nickname is already taken in the group.",gl_e_champs:"Write at least 2 letters.",gl_e_jeton:"You are no longer part of this group.",gl_e_trop:"Too many requests. Try again later.",gl_e_maj:"Update Darsi to play this quiz.",gl_e_autre:"That didn't work. Try again.",
});
Object.assign(I18N.de,{
 gl_titre:"Quiz aus der Ferne",gl_txt:"Jeder auf seinem Handy, jeden Tag dasselbe Quiz.",gl_ouvrir:"Aus der Ferne spielen",gl_creer:"Gruppe erstellen",gl_rejoindre:"Gruppe beitreten",
 gl_code:"Einladungscode",gl_pseudo:"Dein Spitzname",gl_pseudoInfo:"Für die Gruppe sichtbar. Ein Spitzname reicht, dein echter Name ist nicht nötig.",gl_nom:"Name der Gruppe",gl_inviter:"Über WhatsApp einladen",gl_copier:"Link kopieren",gl_copie:"Link kopiert",
 gl_jouer:"Quiz des Tages spielen",gl_fait:"Quiz des Tages erledigt. Komm morgen wieder, in schā' Allāh.",gl_jour:"Heute",gl_semaine:"7 Tage",gl_total:"Gesamt",gl_pasJoue:"Noch nicht gespielt",
 gl_quitter:"Gruppe verlassen",gl_quitterOk:"Gruppe verlassen? Dein Spitzname und deine Punkte werden gelöscht.",gl_exclure:"Entfernen",gl_exclureOk:"{n} aus der Gruppe entfernen? Der Code ändert sich.",gl_nouveau:"Code ändern",
 gl_msg:"Mach mit bei unserem Quiz auf Darsi! Tippe auf diesen Link:\n{l}",gl_membres:"{n} / {m} Spieler",gl_actualiser:"Aktualisieren",gl_enAttente:"Punktzahl auf deinem Handy gespeichert: Sie wird gesendet, sobald du Netz hast, nur heute.",gl_perdu:"Die Punktzahl eines vergangenen Tages konnte nicht gesendet werden.",gl_envoye:"Punktzahl an die Gruppe gesendet",gl_dejaEnvoye:"Deine erste Punktzahl des Tages ist schon gespeichert",
 gl_garder:"Meinen Zugang behalten",gl_garderInfo:"Neues Handy oder App gelöscht? Mit diesem geheimen Text bekommst du deinen Platz zurück. Behalte ihn für dich: Wer ihn hat, kann an deiner Stelle spielen, Spieler entfernen oder austreten.",gl_copierAcces:"Meinen geheimen Zugang kopieren",gl_accesCopie:"Zugang kopiert. Bewahre ihn sicher auf.",
 gl_retrouver:"Meinen Platz zurückholen",gl_collerAcces:"Füge deinen geheimen Zugang ein",gl_e_acces:"Dieser Zugang funktioniert nicht. Prüfe, ob du alles kopiert hast.",
 gl_ontJoue:["{n} von {m} Spielern hat heute gespielt","{n} von {m} Spielern haben heute gespielt"],gl_tonRang:"Du bist im Moment auf Platz {r} von {m}",gl_seul:"Du spielst heute als Erste oder Erster. Die Rangliste ändert sich, wenn die anderen gespielt haben.",gl_mesRep:"Meine Antworten ansehen",gl_egalite:"Gleichstand",
 gl_regle:"Zuerst zählen die richtigen Antworten. Bei Gleichstand liegt der Schnellste vorn. Die Uhr läuft weiter, auch wenn du den Bildschirm verlässt.",gl_regleMoy:"Bei Gleichstand entscheidet die durchschnittliche Zeit pro Frage.",gl_parQ:"{s} pro Frage",
 tu_titre:"Wie funktioniert es?",tu_q:"{n} Fragen",tu_qT:"Dieselben für die ganze Gruppe. Eine Runde pro Tag.",tu_qL:"Alle spielen nacheinander auf diesem Handy.",tu_juste:"Zuerst richtig antworten",tu_justeT:"Jede richtige Antwort zählt 1 Punkt.",
 tu_vite:"Dann schnell antworten",tu_viteT:"Bei gleicher Punktzahl liegt der Schnellste vorn.",tu_chrono:"Die Uhr hält nicht an",tu_chronoT:"Sie startet bei der ersten Frage und läuft weiter, auch wenn du den Bildschirm verlässt.",tu_chronoL:"Sie startet bei der ersten Frage deiner Runde.",
 tu_podium:"Das Podium am Ende",tu_podiumT:"Du siehst deinen Platz und deine Korrekturen.",tu_go:"Bismillāh, ich fange an",tu_goL:"Bismillāh, wir fangen an",tu_plus:"Später",
 gl_heroT:"Das Familien-Quiz",gl_heroS:"Jeden Tag dieselben Fragen für alle. Wo immer ihr seid.",gl_et1:"Gruppe erstellen und Link senden",gl_et2:"Jeder spielt auf seinem Handy",gl_et3:"Das Podium entscheidet",gl_jaiCode:"Ich habe einen Code",gl_retrouverT:"Neues Handy? Füge den geheimen Zugang ein, den du aufbewahrt hast.",
 gl_charge:"Wir suchen deine Familie…",gl_duJour:"Quiz des Tages",gl_attend:"10 Fragen warten auf dich",gl_faitT:"Für heute erledigt",gl_faitS:"Komm morgen wieder, in schā' Allāh.",gl_inviterT:"Die Familie einladen",gl_gerer:"Gruppe verwalten",gl_vieux:"Kein Netz: zuletzt bekannte Punktzahlen.",gl_reessayer:"Erneut versuchen",
 fq_titre:"Unsere Fragen",fq_sous:"Schreib eigene Fragen für die Familie.",fq_nouv:["{n} Frage zu entdecken","{n} Fragen zu entdecken"],fq_intro:"Von euch, für euch geschrieben. Sie zählen nicht für die Rangliste.",fq_ecrire:"Eine Frage schreiben",fq_vide:"Noch keine Fragen. Leg los!",
 fq_non:"Fragen von der Familie, nicht von Darsi geprüft.",fq_de:"Von {n}",fq_bonne:"Richtige Antwort",fq_rate:"Das war es nicht",fq_tienne:"Deine Frage",fq_retirer:"Entfernen",fq_retirerOk:"Diese Frage für die ganze Gruppe entfernen?",fq_q:"Deine Frage",fq_rep:"Richtige Antwort",fq_leurre:"Falsche Antwort {n}",fq_src:"Quelle (freiwillig)",fq_envoyer:"An die Familie senden",fq_ok:"Frage an die Familie gesendet",fq_source:"Angegebene Quelle: {s}",
 fq_grp:"Erstelle eine Gruppe oder tritt einer bei, um Fragen zu schreiben.",gl_e_donnees:"Fülle die Frage und vier verschiedene Antworten aus.",gl_e_question:"Diese Frage gibt es nicht mehr.",gl_e_bientot:"Bald verfügbar.",
 gl_e_hors_ligne:"Keine Internetverbindung.",gl_e_code:"Unbekannter Code. Prüfe ihn mit der Person, die dich eingeladen hat.",gl_e_plein:"Diese Gruppe ist voll.",gl_e_plus:"Darsi Plus konnte nicht geprüft werden. Öffne Darsi Plus, tippe auf „Käufe wiederherstellen“ und versuche es erneut.",gl_e_pseudo:"Dieser Spitzname ist in der Gruppe schon vergeben.",gl_e_champs:"Schreib mindestens 2 Buchstaben.",gl_e_jeton:"Du gehörst nicht mehr zu dieser Gruppe.",gl_e_trop:"Zu viele Anfragen. Versuche es später erneut.",gl_e_maj:"Aktualisiere Darsi, um dieses Quiz zu spielen.",gl_e_autre:"Das hat nicht geklappt. Versuche es erneut.",
});
Object.assign(I18N.ar,{
 gl_titre:"مسابقة عن بُعد",gl_txt:"كلٌّ على هاتفه، والمسابقة نفسها كلّ يوم.",gl_ouvrir:"العب عن بُعد",gl_creer:"إنشاء مجموعة",gl_rejoindre:"الانضمام إلى مجموعة",
 gl_code:"رمز الدعوة",gl_pseudo:"اسمك المستعار",gl_pseudoInfo:"يراه أفراد المجموعة. يكفي اسم مستعار، لا حاجة إلى اسمك الحقيقي.",gl_nom:"اسم المجموعة",gl_inviter:"ادعُ عبر واتساب",gl_copier:"نسخ الرابط",gl_copie:"نُسخ الرابط",
 gl_jouer:"العب مسابقة اليوم",gl_fait:"انتهت مسابقة اليوم. عُد غدًا إن شاء الله.",gl_jour:"اليوم",gl_semaine:"٧ أيام",gl_total:"المجموع",gl_pasJoue:"لم يلعب بعد",
 gl_quitter:"مغادرة المجموعة",gl_quitterOk:"مغادرة المجموعة؟ سيُحذف اسمك المستعار ونتائجك منها.",gl_exclure:"إزالة",gl_exclureOk:"إزالة {n} من المجموعة؟ سيتغيّر الرمز.",gl_nouveau:"تغيير الرمز",
 gl_msg:"انضمّ إلى مسابقتنا على درسي! المس هذا الرابط:\n{l}",gl_membres:"{n} / {m} لاعبين",gl_actualiser:"تحديث",gl_enAttente:"حُفظت نتيجتك على هاتفك، وستُرسل فور اتصالك بالشبكة، اليوم فقط.",gl_perdu:"تعذّر إرسال نتيجة يوم سابق.",gl_envoye:"أُرسلت النتيجة إلى المجموعة",gl_dejaEnvoye:"نتيجتك الأولى لهذا اليوم مسجّلة مسبقًا",
 gl_garder:"احفظ دخولي",gl_garderInfo:"هاتف جديد أو حُذف التطبيق؟ هذا النص السرّي يعيد إليك مكانك. احتفظ به لنفسك: من يملكه يستطيع اللعب وإزالة اللاعبين والمغادرة مكانك.",gl_copierAcces:"نسخ دخولي السرّي",gl_accesCopie:"نُسخ الدخول. احفظه في مكان آمن.",
 gl_retrouver:"استعادة مكاني",gl_collerAcces:"الصق دخولك السرّي",gl_e_acces:"هذا الدخول لا يعمل. تأكّد أنك نسخته كاملًا.",
 gl_ontJoue:["لعب {n} من {m} اليوم","لعب {n} من {m} اليوم"],gl_tonRang:"ترتيبك {r} من {m} حتى الآن",gl_seul:"أنت أول من يلعب اليوم. سيتغيّر الترتيب عندما يلعب الآخرون.",gl_mesRep:"عرض إجاباتي",gl_egalite:"تعادل",
 gl_regle:"الإجابات الصحيحة أولًا، وعند التعادل يتقدّم الأسرع. يستمرّ المؤقّت حتى لو غادرت الشاشة.",gl_regleMoy:"عند التعادل، يحسم متوسط الوقت لكل سؤال.",gl_parQ:"{s} لكل سؤال",
 tu_titre:"كيف تعمل؟",tu_q:"{n} أسئلة",tu_qT:"الأسئلة نفسها للمجموعة كلّها، وجولة واحدة في اليوم.",tu_qL:"يلعب كلٌّ دوره على هذا الهاتف.",tu_juste:"أجب إجابة صحيحة أولًا",tu_justeT:"كلّ إجابة صحيحة بنقطة واحدة.",
 tu_vite:"ثم أجب بسرعة",tu_viteT:"عند تساوي النقاط، يتقدّم الأسرع.",tu_chrono:"المؤقّت لا يتوقّف",tu_chronoT:"يبدأ مع السؤال الأول ويستمرّ حتى لو غادرت الشاشة.",tu_chronoL:"يبدأ مع أول سؤال في دورك.",
 tu_podium:"منصّة التتويج في النهاية",tu_podiumT:"تعرف ترتيبك وتصحيحاتك.",tu_go:"بسم الله، أبدأ",tu_goL:"بسم الله، نبدأ",tu_plus:"لاحقًا",
 gl_heroT:"مسابقة العائلة",gl_heroS:"كلّ يوم، الأسئلة نفسها للجميع، أينما كنتم.",gl_et1:"أنشئ مجموعة وأرسل الرابط",gl_et2:"يلعب كلٌّ على هاتفه",gl_et3:"منصّة التتويج تحسم الفائز",gl_jaiCode:"لديّ رمز",gl_retrouverT:"هاتف جديد؟ الصق الدخول السرّي الذي احتفظت به.",
 gl_charge:"نبحث عن عائلتك…",gl_duJour:"مسابقة اليوم",gl_attend:"١٠ أسئلة في انتظارك",gl_faitT:"انتهيت لهذا اليوم",gl_faitS:"عُد غدًا إن شاء الله.",gl_inviterT:"ادعُ العائلة",gl_gerer:"إدارة المجموعة",gl_vieux:"لا شبكة: آخر النتائج المعروفة.",gl_reessayer:"أعد المحاولة",
 fq_titre:"أسئلتنا",fq_sous:"اكتب أسئلتك الخاصة للعائلة.",fq_nouv:["{n} سؤال لتكتشفه","{n} أسئلة لتكتشفها"],fq_intro:"كتبتموها لأنفسكم، ولا تُحسب في الترتيب.",fq_ecrire:"اكتب سؤالًا",fq_vide:"لا أسئلة حتى الآن. ابدأ أنت!",
 fq_non:"أسئلة كتبتها العائلة، لم يراجعها درسي.",fq_de:"من {n}",fq_bonne:"إجابة صحيحة",fq_rate:"ليست هذه",fq_tienne:"سؤالك",fq_retirer:"إزالة",fq_retirerOk:"إزالة هذا السؤال للمجموعة كلّها؟",fq_q:"سؤالك",fq_rep:"الإجابة الصحيحة",fq_leurre:"إجابة خاطئة {n}",fq_src:"المصدر (اختياري)",fq_envoyer:"أرسل إلى العائلة",fq_ok:"أُرسل السؤال إلى العائلة",fq_source:"المصدر المذكور: {s}",
 fq_grp:"أنشئ مجموعة أو انضمّ إلى واحدة لتكتب أسئلتك.",gl_e_donnees:"اكتب السؤال وأربع إجابات مختلفة.",gl_e_question:"هذا السؤال لم يعد موجودًا.",gl_e_bientot:"متاح قريبًا.",
 gl_e_hors_ligne:"لا يوجد اتصال بالإنترنت.",gl_e_code:"رمز غير معروف. تحقّق منه مع من دعاك.",gl_e_plein:"هذه المجموعة ممتلئة.",gl_e_plus:"تعذّر التحقّق من درسي بلس. افتح درسي بلس والمس «استعادة المشتريات»، ثم أعد المحاولة.",gl_e_pseudo:"هذا الاسم المستعار مستخدم في المجموعة.",gl_e_champs:"اكتب حرفين على الأقل.",gl_e_jeton:"لم تعد عضوًا في هذه المجموعة.",gl_e_trop:"طلبات كثيرة. أعد المحاولة لاحقًا.",gl_e_maj:"حدِّث درسي لتلعب هذه المسابقة.",gl_e_autre:"لم ينجح ذلك. أعد المحاولة.",
});
Object.assign(I18N.id,{
 gl_titre:"Kuis jarak jauh",gl_txt:"Semua main di ponsel masing-masing, kuis yang sama setiap hari.",gl_ouvrir:"Main jarak jauh",gl_creer:"Buat grup",gl_rejoindre:"Gabung grup",
 gl_code:"Kode undangan",gl_pseudo:"Nama panggilanmu",gl_pseudoInfo:"Terlihat oleh grup. Nama panggilan saja cukup, tidak perlu nama asli.",gl_nom:"Nama grup",gl_inviter:"Undang lewat WhatsApp",gl_copier:"Salin tautan",gl_copie:"Tautan disalin",
 gl_jouer:"Main kuis hari ini",gl_fait:"Kuis hari ini selesai. Kembali besok, insya Allah.",gl_jour:"Hari ini",gl_semaine:"7 hari",gl_total:"Total",gl_pasJoue:"Belum main",
 gl_quitter:"Keluar dari grup",gl_quitterOk:"Keluar dari grup? Nama panggilan dan skormu akan dihapus.",gl_exclure:"Keluarkan",gl_exclureOk:"Keluarkan {n} dari grup? Kodenya akan berubah.",gl_nouveau:"Ganti kode",
 gl_msg:"Ikut kuis kami di Darsi! Ketuk tautan ini:\n{l}",gl_membres:"{n} / {m} pemain",gl_actualiser:"Muat ulang",gl_enAttente:"Skor tersimpan di ponselmu: akan terkirim begitu ada sinyal, hanya hari ini.",gl_perdu:"Skor dari hari sebelumnya tidak bisa dikirim.",gl_envoye:"Skor terkirim ke grup",gl_dejaEnvoye:"Skor pertamamu hari ini sudah tersimpan",
 gl_garder:"Simpan aksesku",gl_garderInfo:"Ponsel baru, atau aplikasi terhapus? Teks rahasia ini mengembalikan tempatmu. Simpan untuk dirimu sendiri: siapa pun yang memilikinya bisa main, mengeluarkan pemain, atau keluar atas namamu.",gl_copierAcces:"Salin akses rahasiaku",gl_accesCopie:"Akses disalin. Simpan di tempat aman.",
 gl_retrouver:"Kembalikan tempatku",gl_collerAcces:"Tempel akses rahasiamu",gl_e_acces:"Akses ini tidak berfungsi. Pastikan kamu menyalin semuanya.",
 gl_ontJoue:["{n} dari {m} pemain sudah main hari ini","{n} dari {m} pemain sudah main hari ini"],gl_tonRang:"Kamu di peringkat {r} dari {m} untuk saat ini",gl_seul:"Kamu yang pertama main hari ini. Peringkat akan berubah setelah yang lain main.",gl_mesRep:"Lihat jawabanku",gl_egalite:"Seri",
 gl_regle:"Jawaban benar lebih dulu. Jika seri, yang tercepat di depan. Waktu tetap berjalan meski kamu meninggalkan layar.",gl_regleMoy:"Jika seri, rata-rata waktu per soal yang menentukan.",gl_parQ:"{s} per soal",
 tu_titre:"Bagaimana caranya?",tu_q:"{n} soal",tu_qT:"Sama untuk seluruh grup. Satu permainan per hari.",tu_qL:"Semua main bergiliran di ponsel ini.",tu_juste:"Jawab dengan benar dulu",tu_justeT:"Setiap jawaban benar bernilai 1 poin.",
 tu_vite:"Lalu jawab dengan cepat",tu_viteT:"Jika poin sama, yang tercepat di depan.",tu_chrono:"Waktu tidak berhenti",tu_chronoT:"Mulai di soal pertama dan terus berjalan meski kamu meninggalkan layar.",tu_chronoL:"Mulai di soal pertama giliranmu.",
 tu_podium:"Podium di akhir",tu_podiumT:"Kamu melihat peringkat dan koreksimu.",tu_go:"Bismillah, aku mulai",tu_goL:"Bismillah, kita mulai",tu_plus:"Nanti",
 gl_heroT:"Kuis keluarga",gl_heroS:"Setiap hari, soal yang sama untuk semua. Di mana pun kalian berada.",gl_et1:"Buat grup dan kirim tautannya",gl_et2:"Semua main di ponsel masing-masing",gl_et3:"Podium menentukan pemenangnya",gl_jaiCode:"Aku punya kode",gl_retrouverT:"Ponsel baru? Tempel akses rahasia yang kamu simpan.",
 gl_charge:"Mencari keluargamu…",gl_duJour:"Kuis hari ini",gl_attend:"10 soal menunggumu",gl_faitT:"Selesai untuk hari ini",gl_faitS:"Kembali besok, insya Allah.",gl_inviterT:"Undang keluarga",gl_gerer:"Kelola grup",gl_vieux:"Tanpa sinyal: skor terakhir yang diketahui.",gl_reessayer:"Coba lagi",
 fq_titre:"Soal kami",fq_sous:"Tulis soalmu sendiri untuk keluarga.",fq_nouv:["{n} soal untuk ditemukan","{n} soal untuk ditemukan"],fq_intro:"Ditulis oleh kalian, untuk kalian. Tidak dihitung dalam peringkat.",fq_ecrire:"Tulis soal",fq_vide:"Belum ada soal. Ayo mulai!",
 fq_non:"Soal ditulis oleh keluarga, tidak diperiksa oleh Darsi.",fq_de:"Dari {n}",fq_bonne:"Jawaban benar",fq_rate:"Bukan itu",fq_tienne:"Soalmu",fq_retirer:"Hapus",fq_retirerOk:"Hapus soal ini untuk seluruh grup?",fq_q:"Soalmu",fq_rep:"Jawaban benar",fq_leurre:"Jawaban salah {n}",fq_src:"Sumber (opsional)",fq_envoyer:"Kirim ke keluarga",fq_ok:"Soal terkirim ke keluarga",fq_source:"Sumber: {s}",
 fq_grp:"Buat atau gabung grup untuk menulis soal.",gl_e_donnees:"Isi soal dan empat jawaban yang berbeda.",gl_e_question:"Soal ini sudah tidak ada.",gl_e_bientot:"Segera hadir.",
 gl_e_hors_ligne:"Tidak ada koneksi internet.",gl_e_code:"Kode tidak dikenal. Periksa dengan orang yang mengundangmu.",gl_e_plein:"Grup ini sudah penuh.",gl_e_plus:"Darsi Plus tidak bisa diverifikasi. Buka Darsi Plus dan ketuk « Pulihkan pembelian », lalu coba lagi.",gl_e_pseudo:"Nama panggilan ini sudah dipakai di grup.",gl_e_champs:"Tulis minimal 2 huruf.",gl_e_jeton:"Kamu bukan lagi anggota grup ini.",gl_e_trop:"Terlalu banyak permintaan. Coba lagi nanti.",gl_e_maj:"Perbarui Darsi untuk main kuis ini.",gl_e_autre:"Tidak berhasil. Coba lagi.",
});
Object.assign(I18N.ms,{
 gl_titre:"Kuiz jarak jauh",gl_txt:"Setiap orang di telefon sendiri, kuiz yang sama setiap hari.",gl_ouvrir:"Main jarak jauh",gl_creer:"Cipta kumpulan",gl_rejoindre:"Sertai kumpulan",
 gl_code:"Kod jemputan",gl_pseudo:"Nama samaranmu",gl_pseudoInfo:"Dilihat oleh kumpulan. Nama samaran sudah cukup, tidak perlu nama sebenar.",gl_nom:"Nama kumpulan",gl_inviter:"Jemput melalui WhatsApp",gl_copier:"Salin pautan",gl_copie:"Pautan disalin",
 gl_jouer:"Main kuiz hari ini",gl_fait:"Kuiz hari ini selesai. Kembali esok, insya-Allah.",gl_jour:"Hari ini",gl_semaine:"7 hari",gl_total:"Jumlah",gl_pasJoue:"Belum main",
 gl_quitter:"Keluar dari kumpulan",gl_quitterOk:"Keluar dari kumpulan? Nama samaran dan skormu akan dipadam.",gl_exclure:"Keluarkan",gl_exclureOk:"Keluarkan {n} dari kumpulan? Kod akan bertukar.",gl_nouveau:"Tukar kod",
 gl_msg:"Sertai kuiz kami di Darsi! Sentuh pautan ini:\n{l}",gl_membres:"{n} / {m} pemain",gl_actualiser:"Muat semula",gl_enAttente:"Skor disimpan di telefonmu: ia akan dihantar sebaik ada liputan, hari ini sahaja.",gl_perdu:"Skor hari sebelumnya tidak dapat dihantar.",gl_envoye:"Skor dihantar kepada kumpulan",gl_dejaEnvoye:"Skor pertamamu hari ini sudah direkodkan",
 gl_garder:"Simpan aksesku",gl_garderInfo:"Telefon baru, atau aplikasi dipadam? Teks rahsia ini mengembalikan tempatmu. Simpan untuk dirimu: sesiapa yang memilikinya boleh bermain, mengeluarkan pemain atau keluar bagi pihakmu.",gl_copierAcces:"Salin akses rahsiaku",gl_accesCopie:"Akses disalin. Simpan di tempat selamat.",
 gl_retrouver:"Dapatkan semula tempatku",gl_collerAcces:"Tampal akses rahsiamu",gl_e_acces:"Akses ini tidak berfungsi. Pastikan kamu menyalin semuanya.",
 gl_ontJoue:["{n} daripada {m} pemain sudah main hari ini","{n} daripada {m} pemain sudah main hari ini"],gl_tonRang:"Kamu di tempat {r} daripada {m} buat masa ini",gl_seul:"Kamu orang pertama yang bermain hari ini. Kedudukan akan berubah apabila yang lain bermain.",gl_mesRep:"Lihat jawapanku",gl_egalite:"Seri",
 gl_regle:"Jawapan betul didahulukan. Jika seri, yang terpantas di hadapan. Masa terus berjalan walaupun kamu meninggalkan skrin.",gl_regleMoy:"Jika seri, purata masa setiap soalan menentukan.",gl_parQ:"{s} setiap soalan",
 tu_titre:"Bagaimana caranya?",tu_q:"{n} soalan",tu_qT:"Sama untuk seluruh kumpulan. Satu permainan sehari.",tu_qL:"Setiap orang bermain bergilir di telefon ini.",tu_juste:"Jawab dengan betul dahulu",tu_justeT:"Setiap jawapan betul bernilai 1 mata.",
 tu_vite:"Kemudian jawab dengan pantas",tu_viteT:"Jika mata sama, yang terpantas di hadapan.",tu_chrono:"Masa tidak berhenti",tu_chronoT:"Ia bermula pada soalan pertama dan terus berjalan walaupun kamu meninggalkan skrin.",tu_chronoL:"Ia bermula pada soalan pertama giliranmu.",
 tu_podium:"Podium di akhir",tu_podiumT:"Kamu melihat tempat dan pembetulanmu.",tu_go:"Bismillah, saya mula",tu_goL:"Bismillah, kita mula",tu_plus:"Nanti",
 gl_heroT:"Kuiz keluarga",gl_heroS:"Setiap hari, soalan yang sama untuk semua. Di mana sahaja kamu berada.",gl_et1:"Cipta kumpulan dan hantar pautan",gl_et2:"Setiap orang main di telefon sendiri",gl_et3:"Podium menentukan pemenang",gl_jaiCode:"Saya ada kod",gl_retrouverT:"Telefon baru? Tampal akses rahsia yang kamu simpan.",
 gl_charge:"Mencari keluargamu…",gl_duJour:"Kuiz hari ini",gl_attend:"10 soalan menantimu",gl_faitT:"Selesai untuk hari ini",gl_faitS:"Kembali esok, insya-Allah.",gl_inviterT:"Jemput keluarga",gl_gerer:"Urus kumpulan",gl_vieux:"Tiada liputan: skor terakhir yang diketahui.",gl_reessayer:"Cuba lagi",
 fq_titre:"Soalan kami",fq_sous:"Tulis soalanmu sendiri untuk keluarga.",fq_nouv:["{n} soalan untuk diterokai","{n} soalan untuk diterokai"],fq_intro:"Ditulis oleh kamu, untuk kamu. Tidak dikira dalam kedudukan.",fq_ecrire:"Tulis soalan",fq_vide:"Belum ada soalan. Mulakan!",
 fq_non:"Soalan ditulis oleh keluarga, tidak disemak oleh Darsi.",fq_de:"Daripada {n}",fq_bonne:"Jawapan betul",fq_rate:"Bukan itu",fq_tienne:"Soalanmu",fq_retirer:"Buang",fq_retirerOk:"Buang soalan ini untuk seluruh kumpulan?",fq_q:"Soalanmu",fq_rep:"Jawapan betul",fq_leurre:"Jawapan salah {n}",fq_src:"Sumber (pilihan)",fq_envoyer:"Hantar kepada keluarga",fq_ok:"Soalan dihantar kepada keluarga",fq_source:"Sumber: {s}",
 fq_grp:"Cipta atau sertai kumpulan untuk menulis soalan.",gl_e_donnees:"Isi soalan dan empat jawapan yang berbeza.",gl_e_question:"Soalan ini sudah tiada.",gl_e_bientot:"Akan datang.",
 gl_e_hors_ligne:"Tiada sambungan internet.",gl_e_code:"Kod tidak dikenali. Semak dengan orang yang menjemputmu.",gl_e_plein:"Kumpulan ini sudah penuh.",gl_e_plus:"Darsi Plus tidak dapat disahkan. Buka Darsi Plus dan sentuh « Pulihkan pembelian », kemudian cuba lagi.",gl_e_pseudo:"Nama samaran ini sudah digunakan dalam kumpulan.",gl_e_champs:"Tulis sekurang-kurangnya 2 huruf.",gl_e_jeton:"Kamu bukan lagi ahli kumpulan ini.",gl_e_trop:"Terlalu banyak permintaan. Cuba lagi nanti.",gl_e_maj:"Kemas kini Darsi untuk bermain kuiz ini.",gl_e_autre:"Tidak berjaya. Cuba lagi.",
});
Object.assign(I18N.tr,{
 gl_titre:"Uzaktan bilgi yarışması",gl_txt:"Herkes kendi telefonunda, her gün aynı yarışma.",gl_ouvrir:"Uzaktan oyna",gl_creer:"Grup oluştur",gl_rejoindre:"Gruba katıl",
 gl_code:"Davet kodu",gl_pseudo:"Takma adın",gl_pseudoInfo:"Grup tarafından görülür. Takma ad yeterli, gerçek adın gerekmez.",gl_nom:"Grup adı",gl_inviter:"WhatsApp ile davet et",gl_copier:"Bağlantıyı kopyala",gl_copie:"Bağlantı kopyalandı",
 gl_jouer:"Günün yarışmasını oyna",gl_fait:"Günün yarışması bitti. Yarın tekrar gel, inşallah.",gl_jour:"Bugün",gl_semaine:"7 gün",gl_total:"Toplam",gl_pasJoue:"Henüz oynamadı",
 gl_quitter:"Gruptan ayrıl",gl_quitterOk:"Gruptan ayrılmak mı? Takma adın ve puanların silinecek.",gl_exclure:"Çıkar",gl_exclureOk:"{n} gruptan çıkarılsın mı? Kod değişecek.",gl_nouveau:"Kodu değiştir",
 gl_msg:"Darsi'deki yarışmamıza katıl! Bu bağlantıya dokun:\n{l}",gl_membres:"{n} / {m} oyuncu",gl_actualiser:"Yenile",gl_enAttente:"Puan telefonunda saklandı: bağlantın olur olmaz gönderilecek, yalnızca bugün.",gl_perdu:"Geçmiş bir günün puanı gönderilemedi.",gl_envoye:"Puan gruba gönderildi",gl_dejaEnvoye:"Bugünkü ilk puanın zaten kaydedildi",
 gl_garder:"Erişimimi sakla",gl_garderInfo:"Yeni telefon mu, uygulama mı silindi? Bu gizli metin yerini geri verir. Kendine sakla: ona sahip olan senin yerine oynayabilir, oyuncu çıkarabilir veya gruptan ayrılabilir.",gl_copierAcces:"Gizli erişimimi kopyala",gl_accesCopie:"Erişim kopyalandı. Güvenli bir yerde sakla.",
 gl_retrouver:"Yerimi geri al",gl_collerAcces:"Gizli erişimini yapıştır",gl_e_acces:"Bu erişim çalışmıyor. Tamamını kopyaladığından emin ol.",
 gl_ontJoue:["Bugün {m} oyuncudan {n} kişi oynadı","Bugün {m} oyuncudan {n} kişi oynadı"],gl_tonRang:"Şu anki sıran: {r} / {m}",gl_seul:"Bugün ilk oynayan sensin. Diğerleri oynadıkça sıralama değişecek.",gl_mesRep:"Cevaplarımı gör",gl_egalite:"Beraberlik",
 gl_regle:"Önce doğru cevaplar sayılır. Beraberlikte en hızlı öne geçer. Ekrandan çıksan da süre işlemeye devam eder.",gl_regleMoy:"Beraberlikte soru başına ortalama süre belirler.",gl_parQ:"Soru başına {s}",
 tu_titre:"Nasıl çalışır?",tu_q:"{n} soru",tu_qT:"Tüm grup için aynı. Günde bir oyun.",tu_qL:"Herkes sırayla bu telefonda oynar.",tu_juste:"Önce doğru cevapla",tu_justeT:"Her doğru cevap 1 puan.",
 tu_vite:"Sonra hızlı cevapla",tu_viteT:"Puanlar eşitse en hızlı öne geçer.",tu_chrono:"Süre durmaz",tu_chronoT:"İlk soruda başlar ve ekrandan çıksan da devam eder.",tu_chronoL:"Sıranın ilk sorusunda başlar.",
 tu_podium:"Sonunda kürsü",tu_podiumT:"Sıranı ve düzeltmelerini görürsün.",tu_go:"Bismillah, başlıyorum",tu_goL:"Bismillah, başlıyoruz",tu_plus:"Sonra",
 gl_heroT:"Aile yarışması",gl_heroS:"Her gün herkese aynı sorular. Nerede olursanız olun.",gl_et1:"Grup oluştur ve bağlantıyı gönder",gl_et2:"Herkes kendi telefonunda oynar",gl_et3:"Kürsü kazananı belirler",gl_jaiCode:"Kodum var",gl_retrouverT:"Yeni telefon mu? Sakladığın gizli erişimi yapıştır.",
 gl_charge:"Ailen bulunuyor…",gl_duJour:"Günün yarışması",gl_attend:"10 soru seni bekliyor",gl_faitT:"Bugünlük bitti",gl_faitS:"Yarın tekrar gel, inşallah.",gl_inviterT:"Aileyi davet et",gl_gerer:"Grubu yönet",gl_vieux:"Bağlantı yok: bilinen son puanlar.",gl_reessayer:"Tekrar dene",
 fq_titre:"Sorularımız",fq_sous:"Aile için kendi sorularını yaz.",fq_nouv:["Keşfedilecek {n} soru","Keşfedilecek {n} soru"],fq_intro:"Sizin tarafınızdan, sizin için yazıldı. Sıralamaya sayılmaz.",fq_ecrire:"Soru yaz",fq_vide:"Henüz soru yok. Haydi başla!",
 fq_non:"Aile tarafından yazılan sorular, Darsi tarafından kontrol edilmedi.",fq_de:"{n} yazdı",fq_bonne:"Doğru cevap",fq_rate:"Bu değildi",fq_tienne:"Senin sorun",fq_retirer:"Kaldır",fq_retirerOk:"Bu soru tüm gruptan kaldırılsın mı?",fq_q:"Sorun",fq_rep:"Doğru cevap",fq_leurre:"Yanlış cevap {n}",fq_src:"Kaynak (isteğe bağlı)",fq_envoyer:"Aileye gönder",fq_ok:"Soru aileye gönderildi",fq_source:"Belirtilen kaynak: {s}",
 fq_grp:"Soru yazmak için bir grup oluştur veya katıl.",gl_e_donnees:"Soruyu ve dört farklı cevabı doldur.",gl_e_question:"Bu soru artık yok.",gl_e_bientot:"Yakında.",
 gl_e_hors_ligne:"İnternet bağlantısı yok.",gl_e_code:"Bilinmeyen kod. Seni davet eden kişiyle kontrol et.",gl_e_plein:"Bu grup dolu.",gl_e_plus:"Darsi Plus doğrulanamadı. Darsi Plus'ı aç, « Satın alımları geri yükle »ye dokun ve tekrar dene.",gl_e_pseudo:"Bu takma ad grupta zaten kullanılıyor.",gl_e_champs:"En az 2 harf yaz.",gl_e_jeton:"Artık bu grubun üyesi değilsin.",gl_e_trop:"Çok fazla istek. Daha sonra tekrar dene.",gl_e_maj:"Bu yarışmayı oynamak için Darsi'yi güncelle.",gl_e_autre:"Olmadı. Tekrar dene.",
});
Object.assign(I18N.nl,{
 gl_titre:"Quiz op afstand",gl_txt:"Iedereen op zijn eigen telefoon, elke dag dezelfde quiz.",gl_ouvrir:"Op afstand spelen",gl_creer:"Groep maken",gl_rejoindre:"Lid worden van een groep",
 gl_code:"Uitnodigingscode",gl_pseudo:"Je bijnaam",gl_pseudoInfo:"Zichtbaar voor de groep. Een bijnaam is genoeg, je echte naam is niet nodig.",gl_nom:"Naam van de groep",gl_inviter:"Uitnodigen via WhatsApp",gl_copier:"Link kopiëren",gl_copie:"Link gekopieerd",
 gl_jouer:"Speel de quiz van vandaag",gl_fait:"De quiz van vandaag is klaar. Kom morgen terug, in sha' Allah.",gl_jour:"Vandaag",gl_semaine:"7 dagen",gl_total:"Totaal",gl_pasJoue:"Nog niet gespeeld",
 gl_quitter:"Groep verlaten",gl_quitterOk:"Groep verlaten? Je bijnaam en scores worden gewist.",gl_exclure:"Verwijderen",gl_exclureOk:"{n} uit de groep verwijderen? De code verandert.",gl_nouveau:"Code wijzigen",
 gl_msg:"Doe mee met onze quiz op Darsi! Tik op deze link:\n{l}",gl_membres:"{n} / {m} spelers",gl_actualiser:"Vernieuwen",gl_enAttente:"Score bewaard op je telefoon: hij wordt verstuurd zodra je verbinding hebt, alleen vandaag.",gl_perdu:"De score van een eerdere dag kon niet worden verstuurd.",gl_envoye:"Score naar de groep verstuurd",gl_dejaEnvoye:"Je eerste score van vandaag is al opgeslagen",
 gl_garder:"Mijn toegang bewaren",gl_garderInfo:"Nieuwe telefoon, of app gewist? Met deze geheime tekst krijg je je plaats terug. Houd hem voor jezelf: wie hem heeft, kan in jouw plaats spelen, spelers verwijderen of de groep verlaten.",gl_copierAcces:"Mijn geheime toegang kopiëren",gl_accesCopie:"Toegang gekopieerd. Bewaar hem op een veilige plek.",
 gl_retrouver:"Mijn plaats terugkrijgen",gl_collerAcces:"Plak je geheime toegang",gl_e_acces:"Deze toegang werkt niet. Controleer of je alles hebt gekopieerd.",
 gl_ontJoue:["{n} van de {m} spelers heeft vandaag gespeeld","{n} van de {m} spelers hebben vandaag gespeeld"],gl_tonRang:"Je staat nu {r} van {m}",gl_seul:"Je bent de eerste die vandaag speelt. De rangschikking verandert als de anderen hebben gespeeld.",gl_mesRep:"Mijn antwoorden bekijken",gl_egalite:"Gelijkspel",
 gl_regle:"Eerst tellen de goede antwoorden. Bij gelijkspel gaat de snelste voor. De klok loopt door, ook als je het scherm verlaat.",gl_regleMoy:"Bij gelijkspel beslist de gemiddelde tijd per vraag.",gl_parQ:"{s} per vraag",
 tu_titre:"Hoe werkt het?",tu_q:"{n} vragen",tu_qT:"Dezelfde voor de hele groep. Eén spel per dag.",tu_qL:"Iedereen speelt om de beurt op deze telefoon.",tu_juste:"Eerst goed antwoorden",tu_justeT:"Elk goed antwoord is 1 punt waard.",
 tu_vite:"Dan snel antwoorden",tu_viteT:"Bij gelijke punten gaat de snelste voor.",tu_chrono:"De klok stopt niet",tu_chronoT:"Hij start bij de eerste vraag en loopt door, ook als je het scherm verlaat.",tu_chronoL:"Hij start bij de eerste vraag van je beurt.",
 tu_podium:"Het podium aan het eind",tu_podiumT:"Je ziet je plaats en je verbeteringen.",tu_go:"Bismillah, ik begin",tu_goL:"Bismillah, we beginnen",tu_plus:"Later",
 gl_heroT:"De familiequiz",gl_heroS:"Elke dag dezelfde vragen voor iedereen. Waar je ook bent.",gl_et1:"Maak een groep en stuur de link",gl_et2:"Iedereen speelt op zijn eigen telefoon",gl_et3:"Het podium beslist",gl_jaiCode:"Ik heb een code",gl_retrouverT:"Nieuwe telefoon? Plak de geheime toegang die je hebt bewaard.",
 gl_charge:"We zoeken je familie…",gl_duJour:"Quiz van vandaag",gl_attend:"10 vragen wachten op je",gl_faitT:"Klaar voor vandaag",gl_faitS:"Kom morgen terug, in sha' Allah.",gl_inviterT:"De familie uitnodigen",gl_gerer:"Groep beheren",gl_vieux:"Geen verbinding: laatst bekende scores.",gl_reessayer:"Opnieuw proberen",
 fq_titre:"Onze vragen",fq_sous:"Schrijf je eigen vragen voor de familie.",fq_nouv:["{n} vraag om te ontdekken","{n} vragen om te ontdekken"],fq_intro:"Door jullie, voor jullie geschreven. Ze tellen niet mee voor de rangschikking.",fq_ecrire:"Een vraag schrijven",fq_vide:"Nog geen vragen. Begin maar!",
 fq_non:"Vragen geschreven door de familie, niet gecontroleerd door Darsi.",fq_de:"Van {n}",fq_bonne:"Goed antwoord",fq_rate:"Dat was het niet",fq_tienne:"Jouw vraag",fq_retirer:"Verwijderen",fq_retirerOk:"Deze vraag voor de hele groep verwijderen?",fq_q:"Jouw vraag",fq_rep:"Goed antwoord",fq_leurre:"Fout antwoord {n}",fq_src:"Bron (optioneel)",fq_envoyer:"Naar de familie sturen",fq_ok:"Vraag naar de familie gestuurd",fq_source:"Opgegeven bron: {s}",
 fq_grp:"Maak of word lid van een groep om vragen te schrijven.",gl_e_donnees:"Vul de vraag en vier verschillende antwoorden in.",gl_e_question:"Deze vraag bestaat niet meer.",gl_e_bientot:"Binnenkort beschikbaar.",
 gl_e_hors_ligne:"Geen internetverbinding.",gl_e_code:"Onbekende code. Controleer hem bij de persoon die je heeft uitgenodigd.",gl_e_plein:"Deze groep is vol.",gl_e_plus:"Darsi Plus kon niet worden gecontroleerd. Open Darsi Plus en tik op „Aankopen herstellen”, en probeer het opnieuw.",gl_e_pseudo:"Deze bijnaam is al in gebruik in de groep.",gl_e_champs:"Schrijf minstens 2 letters.",gl_e_jeton:"Je hoort niet meer bij deze groep.",gl_e_trop:"Te veel verzoeken. Probeer het later opnieuw.",gl_e_maj:"Werk Darsi bij om deze quiz te spelen.",gl_e_autre:"Dat is niet gelukt. Probeer het opnieuw.",
});
Object.assign(I18N.es,{
 gl_titre:"Cuestionario a distancia",gl_txt:"Cada uno en su teléfono, el mismo cuestionario cada día.",gl_ouvrir:"Jugar a distancia",gl_creer:"Crear un grupo",gl_rejoindre:"Unirse a un grupo",
 gl_code:"Código de invitación",gl_pseudo:"Tu apodo",gl_pseudoInfo:"Visible para el grupo. Basta con un apodo, no hace falta tu nombre real.",gl_nom:"Nombre del grupo",gl_inviter:"Invitar por WhatsApp",gl_copier:"Copiar el enlace",gl_copie:"Enlace copiado",
 gl_jouer:"Jugar el cuestionario del día",gl_fait:"Cuestionario del día terminado. Vuelve mañana, in sha' Allah.",gl_jour:"Hoy",gl_semaine:"7 días",gl_total:"Total",gl_pasJoue:"Aún no ha jugado",
 gl_quitter:"Salir del grupo",gl_quitterOk:"¿Salir del grupo? Se borrarán tu apodo y tus puntuaciones.",gl_exclure:"Quitar",gl_exclureOk:"¿Quitar a {n} del grupo? El código cambiará.",gl_nouveau:"Cambiar el código",
 gl_msg:"¡Únete a nuestro cuestionario en Darsi! Toca este enlace:\n{l}",gl_membres:"{n} / {m} jugadores",gl_actualiser:"Actualizar",gl_enAttente:"Puntuación guardada en tu teléfono: se enviará en cuanto tengas conexión, solo hoy.",gl_perdu:"No se pudo enviar la puntuación de un día pasado.",gl_envoye:"Puntuación enviada al grupo",gl_dejaEnvoye:"Tu primera puntuación del día ya está registrada",
 gl_garder:"Guardar mi acceso",gl_garderInfo:"¿Teléfono nuevo o aplicación borrada? Este texto secreto te devuelve tu lugar. Guárdalo para ti: quien lo tenga puede jugar, quitar jugadores o salir en tu lugar.",gl_copierAcces:"Copiar mi acceso secreto",gl_accesCopie:"Acceso copiado. Guárdalo en un lugar seguro.",
 gl_retrouver:"Recuperar mi lugar",gl_collerAcces:"Pega tu acceso secreto",gl_e_acces:"Este acceso no funciona. Comprueba que lo copiaste entero.",
 gl_ontJoue:["{n} jugador de {m} ha jugado hoy","{n} jugadores de {m} han jugado hoy"],gl_tonRang:"Por ahora eres el {r} de {m}",gl_seul:"Eres la primera persona en jugar hoy. La clasificación cambiará cuando jueguen los demás.",gl_mesRep:"Ver mis respuestas",gl_egalite:"Empate",
 gl_regle:"Primero cuentan las respuestas correctas. En caso de empate, gana el más rápido. El cronómetro sigue aunque salgas de la pantalla.",gl_regleMoy:"En caso de empate, decide el tiempo medio por pregunta.",gl_parQ:"{s} por pregunta",
 tu_titre:"¿Cómo funciona?",tu_q:"{n} preguntas",tu_qT:"Las mismas para todo el grupo. Una partida al día.",tu_qL:"Cada uno juega por turnos en este teléfono.",tu_juste:"Primero, responde bien",tu_justeT:"Cada respuesta correcta vale 1 punto.",
 tu_vite:"Luego, responde rápido",tu_viteT:"Con los mismos puntos, gana el más rápido.",tu_chrono:"El cronómetro no se detiene",tu_chronoT:"Empieza con la primera pregunta y sigue aunque salgas de la pantalla.",tu_chronoL:"Empieza con la primera pregunta de tu turno.",
 tu_podium:"El podio al final",tu_podiumT:"Descubres tu puesto y tus correcciones.",tu_go:"Bismillah, empiezo",tu_goL:"Bismillah, empezamos",tu_plus:"Más tarde",
 gl_heroT:"El cuestionario de la familia",gl_heroS:"Cada día, las mismas preguntas para todos. Estéis donde estéis.",gl_et1:"Crea un grupo y envía el enlace",gl_et2:"Cada uno juega en su teléfono",gl_et3:"El podio decide el ganador",gl_jaiCode:"Tengo un código",gl_retrouverT:"¿Teléfono nuevo? Pega el acceso secreto que guardaste.",
 gl_charge:"Buscando a tu familia…",gl_duJour:"Cuestionario del día",gl_attend:"Te esperan 10 preguntas",gl_faitT:"Hecho por hoy",gl_faitS:"Vuelve mañana, in sha' Allah.",gl_inviterT:"Invitar a la familia",gl_gerer:"Gestionar el grupo",gl_vieux:"Sin conexión: últimas puntuaciones conocidas.",gl_reessayer:"Reintentar",
 fq_titre:"Nuestras preguntas",fq_sous:"Escribe tus propias preguntas para la familia.",fq_nouv:["{n} pregunta por descubrir","{n} preguntas por descubrir"],fq_intro:"Escritas por vosotros, para vosotros. No cuentan en la clasificación.",fq_ecrire:"Escribir una pregunta",fq_vide:"Aún no hay preguntas. ¡Anímate!",
 fq_non:"Preguntas escritas por la familia, no revisadas por Darsi.",fq_de:"De {n}",fq_bonne:"Respuesta correcta",fq_rate:"No era esa",fq_tienne:"Tu pregunta",fq_retirer:"Quitar",fq_retirerOk:"¿Quitar esta pregunta para todo el grupo?",fq_q:"Tu pregunta",fq_rep:"Respuesta correcta",fq_leurre:"Respuesta incorrecta {n}",fq_src:"Fuente (opcional)",fq_envoyer:"Enviar a la familia",fq_ok:"Pregunta enviada a la familia",fq_source:"Fuente indicada: {s}",
 fq_grp:"Crea o únete a un grupo para escribir tus preguntas.",gl_e_donnees:"Rellena la pregunta y cuatro respuestas distintas.",gl_e_question:"Esta pregunta ya no existe.",gl_e_bientot:"Próximamente.",
 gl_e_hors_ligne:"Sin conexión a internet.",gl_e_code:"Código desconocido. Compruébalo con la persona que te invitó.",gl_e_plein:"Este grupo está completo.",gl_e_plus:"No se pudo verificar Darsi Plus. Abre Darsi Plus, toca «Restaurar compras» y vuelve a intentarlo.",gl_e_pseudo:"Este apodo ya está en uso en el grupo.",gl_e_champs:"Escribe al menos 2 letras.",gl_e_jeton:"Ya no formas parte de este grupo.",gl_e_trop:"Demasiadas solicitudes. Inténtalo más tarde.",gl_e_maj:"Actualiza Darsi para jugar este cuestionario.",gl_e_autre:"No ha funcionado. Inténtalo de nuevo.",
});
Object.assign(I18N.it,{
 gl_titre:"Quiz a distanza",gl_txt:"Ognuno sul proprio telefono, lo stesso quiz ogni giorno.",gl_ouvrir:"Gioca a distanza",gl_creer:"Crea un gruppo",gl_rejoindre:"Entra in un gruppo",
 gl_code:"Codice d'invito",gl_pseudo:"Il tuo soprannome",gl_pseudoInfo:"Visibile al gruppo. Basta un soprannome, non serve il tuo vero nome.",gl_nom:"Nome del gruppo",gl_inviter:"Invita su WhatsApp",gl_copier:"Copia il link",gl_copie:"Link copiato",
 gl_jouer:"Gioca il quiz del giorno",gl_fait:"Quiz del giorno finito. Torna domani, in sha' Allah.",gl_jour:"Oggi",gl_semaine:"7 giorni",gl_total:"Totale",gl_pasJoue:"Non ha ancora giocato",
 gl_quitter:"Lascia il gruppo",gl_quitterOk:"Lasciare il gruppo? Il tuo soprannome e i tuoi punteggi saranno cancellati.",gl_exclure:"Rimuovi",gl_exclureOk:"Rimuovere {n} dal gruppo? Il codice cambierà.",gl_nouveau:"Cambia il codice",
 gl_msg:"Unisciti al nostro quiz su Darsi! Tocca questo link:\n{l}",gl_membres:"{n} / {m} giocatori",gl_actualiser:"Aggiorna",gl_enAttente:"Punteggio salvato sul telefono: verrà inviato appena avrai rete, solo oggi.",gl_perdu:"Non è stato possibile inviare il punteggio di un giorno passato.",gl_envoye:"Punteggio inviato al gruppo",gl_dejaEnvoye:"Il tuo primo punteggio di oggi è già registrato",
 gl_garder:"Conserva il mio accesso",gl_garderInfo:"Nuovo telefono o app cancellata? Questo testo segreto ti restituisce il tuo posto. Tienilo per te: chi lo ha può giocare, rimuovere giocatori o uscire al posto tuo.",gl_copierAcces:"Copia il mio accesso segreto",gl_accesCopie:"Accesso copiato. Conservalo in un posto sicuro.",
 gl_retrouver:"Ritrova il mio posto",gl_collerAcces:"Incolla il tuo accesso segreto",gl_e_acces:"Questo accesso non funziona. Controlla di averlo copiato tutto.",
 gl_ontJoue:["{n} giocatore su {m} ha giocato oggi","{n} giocatori su {m} hanno giocato oggi"],gl_tonRang:"Per ora sei {r} su {m}",gl_seul:"Sei la prima persona a giocare oggi. La classifica cambierà quando avranno giocato gli altri.",gl_mesRep:"Vedi le mie risposte",gl_egalite:"Parità",
 gl_regle:"Prima contano le risposte giuste. In caso di parità, passa avanti il più veloce. Il cronometro continua anche se lasci lo schermo.",gl_regleMoy:"In caso di parità, decide il tempo medio per domanda.",gl_parQ:"{s} per domanda",
 tu_titre:"Come funziona?",tu_q:"{n} domande",tu_qT:"Le stesse per tutto il gruppo. Una partita al giorno.",tu_qL:"Ognuno gioca a turno su questo telefono.",tu_juste:"Prima rispondi giusto",tu_justeT:"Ogni risposta giusta vale 1 punto.",
 tu_vite:"Poi rispondi in fretta",tu_viteT:"A parità di punti, passa avanti il più veloce.",tu_chrono:"Il cronometro non si ferma",tu_chronoT:"Parte alla prima domanda e continua anche se lasci lo schermo.",tu_chronoL:"Parte alla prima domanda del tuo turno.",
 tu_podium:"Il podio alla fine",tu_podiumT:"Scopri la tua posizione e le tue correzioni.",tu_go:"Bismillah, comincio",tu_goL:"Bismillah, cominciamo",tu_plus:"Più tardi",
 gl_heroT:"Il quiz della famiglia",gl_heroS:"Ogni giorno, le stesse domande per tutti. Ovunque siate.",gl_et1:"Crea un gruppo e invia il link",gl_et2:"Ognuno gioca sul proprio telefono",gl_et3:"Il podio decide il vincitore",gl_jaiCode:"Ho un codice",gl_retrouverT:"Nuovo telefono? Incolla l'accesso segreto che hai conservato.",
 gl_charge:"Cerchiamo la tua famiglia…",gl_duJour:"Quiz del giorno",gl_attend:"10 domande ti aspettano",gl_faitT:"Fatto per oggi",gl_faitS:"Torna domani, in sha' Allah.",gl_inviterT:"Invita la famiglia",gl_gerer:"Gestisci il gruppo",gl_vieux:"Senza rete: ultimi punteggi noti.",gl_reessayer:"Riprova",
 fq_titre:"Le nostre domande",fq_sous:"Scrivi le tue domande per la famiglia.",fq_nouv:["{n} domanda da scoprire","{n} domande da scoprire"],fq_intro:"Scritte da voi, per voi. Non contano nella classifica.",fq_ecrire:"Scrivi una domanda",fq_vide:"Ancora nessuna domanda. Inizia tu!",
 fq_non:"Domande scritte dalla famiglia, non verificate da Darsi.",fq_de:"Di {n}",fq_bonne:"Risposta giusta",fq_rate:"Non era quella",fq_tienne:"La tua domanda",fq_retirer:"Rimuovi",fq_retirerOk:"Rimuovere questa domanda per tutto il gruppo?",fq_q:"La tua domanda",fq_rep:"Risposta giusta",fq_leurre:"Risposta sbagliata {n}",fq_src:"Fonte (facoltativa)",fq_envoyer:"Invia alla famiglia",fq_ok:"Domanda inviata alla famiglia",fq_source:"Fonte indicata: {s}",
 fq_grp:"Crea un gruppo o entra in uno per scrivere le tue domande.",gl_e_donnees:"Compila la domanda e quattro risposte diverse.",gl_e_question:"Questa domanda non esiste più.",gl_e_bientot:"Presto disponibile.",
 gl_e_hors_ligne:"Nessuna connessione a internet.",gl_e_code:"Codice sconosciuto. Verificalo con chi ti ha invitato.",gl_e_plein:"Questo gruppo è al completo.",gl_e_plus:"Impossibile verificare Darsi Plus. Apri Darsi Plus, tocca «Ripristina acquisti» e riprova.",gl_e_pseudo:"Questo soprannome è già usato nel gruppo.",gl_e_champs:"Scrivi almeno 2 lettere.",gl_e_jeton:"Non fai più parte di questo gruppo.",gl_e_trop:"Troppe richieste. Riprova più tardi.",gl_e_maj:"Aggiorna Darsi per giocare a questo quiz.",gl_e_autre:"Non ha funzionato. Riprova.",
});
Object.assign(I18N.ur,{
 gl_titre:"دور سے کوئز",gl_txt:"ہر کوئی اپنے فون پر، ہر روز ایک ہی کوئز۔",gl_ouvrir:"دور سے کھیلیں",gl_creer:"گروپ بنائیں",gl_rejoindre:"گروپ میں شامل ہوں",
 gl_code:"دعوتی کوڈ",gl_pseudo:"آپ کا فرضی نام",gl_pseudoInfo:"گروپ کو نظر آئے گا۔ فرضی نام کافی ہے، اصل نام کی ضرورت نہیں۔",gl_nom:"گروپ کا نام",gl_inviter:"واٹس ایپ پر دعوت دیں",gl_copier:"لنک کاپی کریں",gl_copie:"لنک کاپی ہو گیا",
 gl_jouer:"آج کا کوئز کھیلیں",gl_fait:"آج کا کوئز مکمل ہو گیا۔ کل دوبارہ آئیں، ان شاء اللہ۔",gl_jour:"آج",gl_semaine:"7 دن",gl_total:"کل",gl_pasJoue:"ابھی نہیں کھیلا",
 gl_quitter:"گروپ چھوڑیں",gl_quitterOk:"گروپ چھوڑ دیں؟ آپ کا فرضی نام اور اسکور مٹا دیے جائیں گے۔",gl_exclure:"نکالیں",gl_exclureOk:"{n} کو گروپ سے نکالیں؟ کوڈ بدل جائے گا۔",gl_nouveau:"کوڈ بدلیں",
 gl_msg:"درسی پر ہمارے کوئز میں شامل ہوں! یہ لنک دبائیں:\n{l}",gl_membres:"{n} / {m} کھلاڑی",gl_actualiser:"تازہ کریں",gl_enAttente:"اسکور آپ کے فون پر محفوظ ہے: نیٹ ورک ملتے ہی بھیج دیا جائے گا، صرف آج۔",gl_perdu:"گزرے ہوئے دن کا اسکور نہیں بھیجا جا سکا۔",gl_envoye:"اسکور گروپ کو بھیج دیا گیا",gl_dejaEnvoye:"آج کا آپ کا پہلا اسکور پہلے سے محفوظ ہے",
 gl_garder:"میری رسائی محفوظ کریں",gl_garderInfo:"نیا فون، یا ایپ مٹ گئی؟ یہ خفیہ متن آپ کی جگہ واپس دلاتا ہے۔ اسے اپنے پاس رکھیں: جس کے پاس یہ ہو وہ آپ کی جگہ کھیل سکتا ہے، کھلاڑی نکال سکتا ہے یا گروپ چھوڑ سکتا ہے۔",gl_copierAcces:"میری خفیہ رسائی کاپی کریں",gl_accesCopie:"رسائی کاپی ہو گئی۔ اسے محفوظ جگہ رکھیں۔",
 gl_retrouver:"اپنی جگہ واپس لیں",gl_collerAcces:"اپنی خفیہ رسائی چسپاں کریں",gl_e_acces:"یہ رسائی کام نہیں کر رہی۔ دیکھیں کہ آپ نے پورا متن کاپی کیا ہے۔",
 gl_ontJoue:["آج {m} میں سے {n} کھلاڑی نے کھیلا","آج {m} میں سے {n} کھلاڑیوں نے کھیلا"],gl_tonRang:"ابھی آپ {m} میں سے {r} ہیں",gl_seul:"آج آپ سب سے پہلے کھیل رہے ہیں۔ دوسروں کے کھیلنے پر درجہ بندی بدلے گی۔",gl_mesRep:"میرے جوابات دیکھیں",gl_egalite:"برابر",
 gl_regle:"پہلے صحیح جوابات گنے جاتے ہیں۔ برابری پر سب سے تیز آگے ہوتا ہے۔ اسکرین چھوڑنے پر بھی وقت چلتا رہتا ہے۔",gl_regleMoy:"برابری پر فی سوال اوسط وقت فیصلہ کرتا ہے۔",gl_parQ:"فی سوال {s}",
 tu_titre:"یہ کیسے کام کرتا ہے؟",tu_q:"{n} سوالات",tu_qT:"پورے گروپ کے لیے ایک جیسے۔ دن میں ایک کھیل۔",tu_qL:"ہر کوئی باری باری اس فون پر کھیلتا ہے۔",tu_juste:"پہلے صحیح جواب دیں",tu_justeT:"ہر صحیح جواب کا 1 نمبر ہے۔",
 tu_vite:"پھر جلدی جواب دیں",tu_viteT:"برابر نمبروں پر سب سے تیز آگے ہوتا ہے۔",tu_chrono:"وقت نہیں رکتا",tu_chronoT:"یہ پہلے سوال سے شروع ہوتا ہے اور اسکرین چھوڑنے پر بھی چلتا رہتا ہے۔",tu_chronoL:"یہ آپ کی باری کے پہلے سوال سے شروع ہوتا ہے۔",
 tu_podium:"آخر میں پوڈیم",tu_podiumT:"آپ اپنی جگہ اور اپنی اصلاحات دیکھتے ہیں۔",tu_go:"بسم اللہ، میں شروع کرتا ہوں",tu_goL:"بسم اللہ، ہم شروع کرتے ہیں",tu_plus:"بعد میں",
 gl_heroT:"خاندان کا کوئز",gl_heroS:"ہر روز، سب کے لیے ایک جیسے سوالات۔ آپ جہاں بھی ہوں۔",gl_et1:"گروپ بنائیں اور لنک بھیجیں",gl_et2:"ہر کوئی اپنے فون پر کھیلتا ہے",gl_et3:"پوڈیم فاتح کا فیصلہ کرتا ہے",gl_jaiCode:"میرے پاس کوڈ ہے",gl_retrouverT:"نیا فون؟ وہ خفیہ رسائی چسپاں کریں جو آپ نے رکھی تھی۔",
 gl_charge:"آپ کا خاندان تلاش کیا جا رہا ہے…",gl_duJour:"آج کا کوئز",gl_attend:"10 سوالات آپ کے منتظر ہیں",gl_faitT:"آج کے لیے مکمل",gl_faitS:"کل دوبارہ آئیں، ان شاء اللہ۔",gl_inviterT:"خاندان کو دعوت دیں",gl_gerer:"گروپ کا انتظام",gl_vieux:"نیٹ ورک نہیں: آخری معلوم اسکور۔",gl_reessayer:"دوبارہ کوشش کریں",
 fq_titre:"ہمارے سوالات",fq_sous:"خاندان کے لیے اپنے سوالات لکھیں۔",fq_nouv:["دریافت کرنے کو {n} سوال","دریافت کرنے کو {n} سوالات"],fq_intro:"آپ کے لکھے ہوئے، آپ کے لیے۔ یہ درجہ بندی میں شمار نہیں ہوتے۔",fq_ecrire:"سوال لکھیں",fq_vide:"ابھی کوئی سوال نہیں۔ شروع کریں!",
 fq_non:"خاندان کے لکھے سوالات، درسی نے جانچے نہیں۔",fq_de:"{n} کی طرف سے",fq_bonne:"صحیح جواب",fq_rate:"یہ نہیں تھا",fq_tienne:"آپ کا سوال",fq_retirer:"ہٹائیں",fq_retirerOk:"یہ سوال پورے گروپ کے لیے ہٹا دیں؟",fq_q:"آپ کا سوال",fq_rep:"صحیح جواب",fq_leurre:"غلط جواب {n}",fq_src:"ماخذ (اختیاری)",fq_envoyer:"خاندان کو بھیجیں",fq_ok:"سوال خاندان کو بھیج دیا گیا",fq_source:"بتایا گیا ماخذ: {s}",
 fq_grp:"سوالات لکھنے کے لیے گروپ بنائیں یا اس میں شامل ہوں۔",gl_e_donnees:"سوال اور چار مختلف جوابات لکھیں۔",gl_e_question:"یہ سوال اب موجود نہیں۔",gl_e_bientot:"جلد دستیاب۔",
 gl_e_hors_ligne:"انٹرنیٹ کنکشن نہیں۔",gl_e_code:"نامعلوم کوڈ۔ دعوت دینے والے سے تصدیق کریں۔",gl_e_plein:"یہ گروپ بھر چکا ہے۔",gl_e_plus:"درسی پلس کی تصدیق نہیں ہو سکی۔ درسی پلس کھولیں، «خریداری بحال کریں» دبائیں، پھر دوبارہ کوشش کریں۔",gl_e_pseudo:"یہ فرضی نام گروپ میں پہلے سے لیا جا چکا ہے۔",gl_e_champs:"کم از کم 2 حروف لکھیں۔",gl_e_jeton:"آپ اب اس گروپ کا حصہ نہیں ہیں۔",gl_e_trop:"بہت زیادہ درخواستیں۔ بعد میں کوشش کریں۔",gl_e_maj:"یہ کوئز کھیلنے کے لیے درسی اپ ڈیٹ کریں۔",gl_e_autre:"یہ کام نہیں ہوا۔ دوبارہ کوشش کریں۔",
});
Object.assign(I18N.fa,{
 gl_titre:"مسابقه از راه دور",gl_txt:"هر کس روی گوشی خودش، هر روز همان مسابقه.",gl_ouvrir:"بازی از راه دور",gl_creer:"ساختن گروه",gl_rejoindre:"پیوستن به گروه",
 gl_code:"کد دعوت",gl_pseudo:"نام مستعار تو",gl_pseudoInfo:"برای گروه دیده می‌شود. نام مستعار کافی است، نیازی به نام واقعی نیست.",gl_nom:"نام گروه",gl_inviter:"دعوت در واتس‌اپ",gl_copier:"کپی پیوند",gl_copie:"پیوند کپی شد",
 gl_jouer:"مسابقه امروز را بازی کن",gl_fait:"مسابقه امروز تمام شد. فردا دوباره بیا، ان شاء الله.",gl_jour:"امروز",gl_semaine:"۷ روز",gl_total:"مجموع",gl_pasJoue:"هنوز بازی نکرده",
 gl_quitter:"ترک گروه",gl_quitterOk:"گروه را ترک می‌کنی؟ نام مستعار و امتیازهایت پاک می‌شود.",gl_exclure:"حذف",gl_exclureOk:"{n} از گروه حذف شود؟ کد عوض می‌شود.",gl_nouveau:"تغییر کد",
 gl_msg:"به مسابقه ما در درسی بپیوند! روی این پیوند بزن:\n{l}",gl_membres:"{n} / {m} بازیکن",gl_actualiser:"به‌روزرسانی",gl_enAttente:"امتیاز روی گوشی‌ات ذخیره شد: به محض اتصال فرستاده می‌شود، فقط امروز.",gl_perdu:"امتیاز یک روز گذشته فرستاده نشد.",gl_envoye:"امتیاز برای گروه فرستاده شد",gl_dejaEnvoye:"نخستین امتیاز امروزت از قبل ثبت شده است",
 gl_garder:"نگه‌داشتن دسترسی من",gl_garderInfo:"گوشی تازه، یا برنامه پاک شده؟ این متن محرمانه جایت را برمی‌گرداند. آن را برای خودت نگه دار: هر کس آن را داشته باشد می‌تواند به جای تو بازی کند، بازیکن حذف کند یا گروه را ترک کند.",gl_copierAcces:"کپی دسترسی محرمانه من",gl_accesCopie:"دسترسی کپی شد. آن را جای امنی نگه دار.",
 gl_retrouver:"بازگرداندن جایم",gl_collerAcces:"دسترسی محرمانه‌ات را بچسبان",gl_e_acces:"این دسترسی کار نمی‌کند. ببین همه آن را کپی کرده‌ای.",
 gl_ontJoue:["امروز {n} نفر از {m} بازیکن بازی کرده","امروز {n} نفر از {m} بازیکن بازی کرده‌اند"],gl_tonRang:"فعلاً رتبه {r} از {m} هستی",gl_seul:"امروز تو نخستین کسی هستی که بازی می‌کند. رده‌بندی با بازی دیگران تغییر می‌کند.",gl_mesRep:"دیدن پاسخ‌هایم",gl_egalite:"تساوی",
 gl_regle:"اول پاسخ‌های درست. در تساوی، سریع‌ترین جلو می‌افتد. زمان حتی اگر از صفحه بیرون بروی ادامه دارد.",gl_regleMoy:"در تساوی، میانگین زمان هر پرسش تعیین می‌کند.",gl_parQ:"{s} برای هر پرسش",
 tu_titre:"چطور کار می‌کند؟",tu_q:"{n} پرسش",tu_qT:"برای همه گروه یکسان. روزی یک بازی.",tu_qL:"هر کس به نوبت روی این گوشی بازی می‌کند.",tu_juste:"اول درست پاسخ بده",tu_justeT:"هر پاسخ درست ۱ امتیاز دارد.",
 tu_vite:"بعد سریع پاسخ بده",tu_viteT:"با امتیاز برابر، سریع‌ترین جلو می‌افتد.",tu_chrono:"زمان متوقف نمی‌شود",tu_chronoT:"از پرسش اول شروع می‌شود و حتی اگر از صفحه بیرون بروی ادامه دارد.",tu_chronoL:"از پرسش اول نوبت تو شروع می‌شود.",
 tu_podium:"سکوی پایانی",tu_podiumT:"جایگاه و تصحیح‌هایت را می‌بینی.",tu_go:"بسم الله، شروع می‌کنم",tu_goL:"بسم الله، شروع می‌کنیم",tu_plus:"بعداً",
 gl_heroT:"مسابقه خانواده",gl_heroS:"هر روز، پرسش‌های یکسان برای همه، هر جا که باشید.",gl_et1:"گروه بساز و پیوند را بفرست",gl_et2:"هر کس روی گوشی خودش بازی می‌کند",gl_et3:"سکو برنده را تعیین می‌کند",gl_jaiCode:"کد دارم",gl_retrouverT:"گوشی تازه؟ دسترسی محرمانه‌ای را که نگه داشتی بچسبان.",
 gl_charge:"در جست‌وجوی خانواده‌ات…",gl_duJour:"مسابقه امروز",gl_attend:"۱۰ پرسش در انتظار توست",gl_faitT:"برای امروز تمام شد",gl_faitS:"فردا دوباره بیا، ان شاء الله.",gl_inviterT:"دعوت از خانواده",gl_gerer:"مدیریت گروه",gl_vieux:"بدون اتصال: آخرین امتیازهای شناخته‌شده.",gl_reessayer:"دوباره امتحان کن",
 fq_titre:"پرسش‌های ما",fq_sous:"پرسش‌های خودت را برای خانواده بنویس.",fq_nouv:["{n} پرسش برای کشف","{n} پرسش برای کشف"],fq_intro:"نوشته شما، برای شما. در رده‌بندی حساب نمی‌شوند.",fq_ecrire:"نوشتن پرسش",fq_vide:"هنوز پرسشی نیست. شروع کن!",
 fq_non:"پرسش‌های نوشته خانواده، بررسی‌نشده توسط درسی.",fq_de:"از {n}",fq_bonne:"پاسخ درست",fq_rate:"این نبود",fq_tienne:"پرسش تو",fq_retirer:"حذف",fq_retirerOk:"این پرسش برای همه گروه حذف شود؟",fq_q:"پرسش تو",fq_rep:"پاسخ درست",fq_leurre:"پاسخ نادرست {n}",fq_src:"منبع (اختیاری)",fq_envoyer:"فرستادن برای خانواده",fq_ok:"پرسش برای خانواده فرستاده شد",fq_source:"منبع ذکرشده: {s}",
 fq_grp:"برای نوشتن پرسش، گروه بساز یا به یکی بپیوند.",gl_e_donnees:"پرسش و چهار پاسخ متفاوت را پر کن.",gl_e_question:"این پرسش دیگر وجود ندارد.",gl_e_bientot:"به‌زودی.",
 gl_e_hors_ligne:"اتصال اینترنت نیست.",gl_e_code:"کد ناشناخته. با کسی که دعوتت کرده بررسی کن.",gl_e_plein:"این گروه پر است.",gl_e_plus:"درسی پلاس تأیید نشد. درسی پلاس را باز کن، «بازیابی خریدها» را بزن، سپس دوباره امتحان کن.",gl_e_pseudo:"این نام مستعار در گروه گرفته شده است.",gl_e_champs:"دست‌کم ۲ حرف بنویس.",gl_e_jeton:"دیگر عضو این گروه نیستی.",gl_e_trop:"درخواست‌ها زیاد است. بعداً امتحان کن.",gl_e_maj:"برای بازی این مسابقه، درسی را به‌روز کن.",gl_e_autre:"نشد. دوباره امتحان کن.",
});
Object.assign(I18N.bn,{
 gl_titre:"দূর থেকে কুইজ",gl_txt:"সবাই নিজের ফোনে, প্রতিদিন একই কুইজ।",gl_ouvrir:"দূর থেকে খেলুন",gl_creer:"গ্রুপ তৈরি করুন",gl_rejoindre:"গ্রুপে যোগ দিন",
 gl_code:"আমন্ত্রণ কোড",gl_pseudo:"তোমার ডাকনাম",gl_pseudoInfo:"গ্রুপ দেখতে পাবে। ডাকনামই যথেষ্ট, আসল নামের দরকার নেই।",gl_nom:"গ্রুপের নাম",gl_inviter:"হোয়াটসঅ্যাপে আমন্ত্রণ",gl_copier:"লিংক কপি করুন",gl_copie:"লিংক কপি হয়েছে",
 gl_jouer:"আজকের কুইজ খেলুন",gl_fait:"আজকের কুইজ শেষ। কাল আবার এসো, ইনশাআল্লাহ।",gl_jour:"আজ",gl_semaine:"৭ দিন",gl_total:"মোট",gl_pasJoue:"এখনো খেলেনি",
 gl_quitter:"গ্রুপ ছাড়ুন",gl_quitterOk:"গ্রুপ ছাড়বে? তোমার ডাকনাম ও স্কোর মুছে যাবে।",gl_exclure:"সরিয়ে দিন",gl_exclureOk:"{n}-কে গ্রুপ থেকে সরাবে? কোড বদলে যাবে।",gl_nouveau:"কোড বদলান",
 gl_msg:"দারসিতে আমাদের কুইজে যোগ দাও! এই লিংকে চাপো:\n{l}",gl_membres:"{n} / {m} খেলোয়াড়",gl_actualiser:"রিফ্রেশ",gl_enAttente:"স্কোর তোমার ফোনে রাখা আছে: নেটওয়ার্ক পেলেই পাঠানো হবে, শুধু আজ।",gl_perdu:"আগের দিনের স্কোর পাঠানো যায়নি।",gl_envoye:"স্কোর গ্রুপে পাঠানো হয়েছে",gl_dejaEnvoye:"আজকের প্রথম স্কোর আগেই সংরক্ষিত",
 gl_garder:"আমার অ্যাক্সেস রাখুন",gl_garderInfo:"নতুন ফোন, নাকি অ্যাপ মুছে গেছে? এই গোপন লেখা তোমার জায়গা ফিরিয়ে দেয়। নিজের কাছে রাখো: যার কাছে থাকবে সে তোমার হয়ে খেলতে, খেলোয়াড় সরাতে বা গ্রুপ ছাড়তে পারবে।",gl_copierAcces:"আমার গোপন অ্যাক্সেস কপি করুন",gl_accesCopie:"অ্যাক্সেস কপি হয়েছে। নিরাপদ জায়গায় রাখো।",
 gl_retrouver:"আমার জায়গা ফিরে পান",gl_collerAcces:"তোমার গোপন অ্যাক্সেস পেস্ট করো",gl_e_acces:"এই অ্যাক্সেস কাজ করছে না। পুরোটা কপি করেছ কিনা দেখো।",
 gl_ontJoue:["আজ {m} জনের মধ্যে {n} জন খেলেছে","আজ {m} জনের মধ্যে {n} জন খেলেছে"],gl_tonRang:"এখন তুমি {m} জনের মধ্যে {r}",gl_seul:"আজ তুমিই প্রথম খেলছ। অন্যরা খেললে র‍্যাংকিং বদলাবে।",gl_mesRep:"আমার উত্তর দেখুন",gl_egalite:"সমান",
 gl_regle:"আগে সঠিক উত্তর গোনা হয়। সমান হলে দ্রুততম এগিয়ে থাকে। স্ক্রিন ছেড়ে গেলেও সময় চলতে থাকে।",gl_regleMoy:"সমান হলে প্রতি প্রশ্নের গড় সময় ঠিক করে।",gl_parQ:"প্রতি প্রশ্নে {s}",
 tu_titre:"কীভাবে কাজ করে?",tu_q:"{n}টি প্রশ্ন",tu_qT:"পুরো গ্রুপের জন্য একই। দিনে একবার খেলা।",tu_qL:"সবাই পালা করে এই ফোনে খেলে।",tu_juste:"আগে সঠিক উত্তর দাও",tu_justeT:"প্রতিটি সঠিক উত্তরে ১ পয়েন্ট।",
 tu_vite:"তারপর দ্রুত উত্তর দাও",tu_viteT:"সমান পয়েন্টে দ্রুততম এগিয়ে থাকে।",tu_chrono:"সময় থামে না",tu_chronoT:"প্রথম প্রশ্নে শুরু হয় এবং স্ক্রিন ছেড়ে গেলেও চলে।",tu_chronoL:"তোমার পালার প্রথম প্রশ্নে শুরু হয়।",
 tu_podium:"শেষে পোডিয়াম",tu_podiumT:"তুমি তোমার স্থান ও সংশোধন দেখবে।",tu_go:"বিসমিল্লাহ, আমি শুরু করছি",tu_goL:"বিসমিল্লাহ, আমরা শুরু করছি",tu_plus:"পরে",
 gl_heroT:"পরিবারের কুইজ",gl_heroS:"প্রতিদিন সবার জন্য একই প্রশ্ন। যেখানেই থাকো।",gl_et1:"গ্রুপ তৈরি করে লিংক পাঠাও",gl_et2:"সবাই নিজের ফোনে খেলে",gl_et3:"পোডিয়াম বিজয়ী ঠিক করে",gl_jaiCode:"আমার কোড আছে",gl_retrouverT:"নতুন ফোন? রেখে দেওয়া গোপন অ্যাক্সেস পেস্ট করো।",
 gl_charge:"তোমার পরিবার খোঁজা হচ্ছে…",gl_duJour:"আজকের কুইজ",gl_attend:"১০টি প্রশ্ন তোমার অপেক্ষায়",gl_faitT:"আজকের মতো শেষ",gl_faitS:"কাল আবার এসো, ইনশাআল্লাহ।",gl_inviterT:"পরিবারকে আমন্ত্রণ",gl_gerer:"গ্রুপ পরিচালনা",gl_vieux:"নেটওয়ার্ক নেই: সর্বশেষ জানা স্কোর।",gl_reessayer:"আবার চেষ্টা করুন",
 fq_titre:"আমাদের প্রশ্ন",fq_sous:"পরিবারের জন্য নিজের প্রশ্ন লেখো।",fq_nouv:["{n}টি প্রশ্ন আবিষ্কারের জন্য","{n}টি প্রশ্ন আবিষ্কারের জন্য"],fq_intro:"তোমাদের লেখা, তোমাদের জন্য। এগুলো র‍্যাংকিংয়ে গোনা হয় না।",fq_ecrire:"প্রশ্ন লেখো",fq_vide:"এখনো কোনো প্রশ্ন নেই। শুরু করো!",
 fq_non:"পরিবারের লেখা প্রশ্ন, দারসি যাচাই করেনি।",fq_de:"{n}-এর লেখা",fq_bonne:"সঠিক উত্তর",fq_rate:"এটা নয়",fq_tienne:"তোমার প্রশ্ন",fq_retirer:"সরিয়ে দিন",fq_retirerOk:"পুরো গ্রুপের জন্য এই প্রশ্ন সরাবে?",fq_q:"তোমার প্রশ্ন",fq_rep:"সঠিক উত্তর",fq_leurre:"ভুল উত্তর {n}",fq_src:"সূত্র (ঐচ্ছিক)",fq_envoyer:"পরিবারকে পাঠাও",fq_ok:"প্রশ্ন পরিবারকে পাঠানো হয়েছে",fq_source:"উল্লিখিত সূত্র: {s}",
 fq_grp:"প্রশ্ন লিখতে গ্রুপ তৈরি করো বা যোগ দাও।",gl_e_donnees:"প্রশ্ন ও চারটি ভিন্ন উত্তর লেখো।",gl_e_question:"এই প্রশ্ন আর নেই।",gl_e_bientot:"শীঘ্রই আসছে।",
 gl_e_hors_ligne:"ইন্টারনেট সংযোগ নেই।",gl_e_code:"অজানা কোড। যে আমন্ত্রণ করেছে তার সাথে মিলিয়ে দেখো।",gl_e_plein:"এই গ্রুপ পূর্ণ।",gl_e_plus:"দারসি প্লাস যাচাই করা যায়নি। দারসি প্লাস খুলে «কেনাকাটা পুনরুদ্ধার» চাপো, তারপর আবার চেষ্টা করো।",gl_e_pseudo:"এই ডাকনাম গ্রুপে আগেই নেওয়া হয়েছে।",gl_e_champs:"অন্তত ২টি অক্ষর লেখো।",gl_e_jeton:"তুমি আর এই গ্রুপের সদস্য নও।",gl_e_trop:"অনেক বেশি অনুরোধ। পরে আবার চেষ্টা করো।",gl_e_maj:"এই কুইজ খেলতে দারসি আপডেট করো।",gl_e_autre:"হয়নি। আবার চেষ্টা করো।",
});
Object.assign(I18N.ru,{
 gl_titre:"Викторина на расстоянии",gl_txt:"Каждый на своём телефоне, каждый день одна и та же викторина.",gl_ouvrir:"Играть на расстоянии",gl_creer:"Создать группу",gl_rejoindre:"Вступить в группу",
 gl_code:"Код приглашения",gl_pseudo:"Твой псевдоним",gl_pseudoInfo:"Виден группе. Достаточно псевдонима, настоящее имя не нужно.",gl_nom:"Название группы",gl_inviter:"Пригласить в WhatsApp",gl_copier:"Скопировать ссылку",gl_copie:"Ссылка скопирована",
 gl_jouer:"Сыграть викторину дня",gl_fait:"Викторина дня пройдена. Возвращайся завтра, ин ша Аллах.",gl_jour:"Сегодня",gl_semaine:"7 дней",gl_total:"Всего",gl_pasJoue:"Ещё не играл",
 gl_quitter:"Выйти из группы",gl_quitterOk:"Выйти из группы? Твой псевдоним и очки будут удалены.",gl_exclure:"Удалить",gl_exclureOk:"Удалить {n} из группы? Код изменится.",gl_nouveau:"Сменить код",
 gl_msg:"Присоединяйся к нашей викторине в Darsi! Нажми на ссылку:\n{l}",gl_membres:"{n} / {m} игроков",gl_actualiser:"Обновить",gl_enAttente:"Результат сохранён на телефоне: он будет отправлен, как только появится сеть, только сегодня.",gl_perdu:"Не удалось отправить результат за прошедший день.",gl_envoye:"Результат отправлен группе",gl_dejaEnvoye:"Твой первый результат за сегодня уже сохранён",
 gl_garder:"Сохранить мой доступ",gl_garderInfo:"Новый телефон или приложение удалено? Этот секретный текст вернёт тебе твоё место. Храни его у себя: у кого он есть, может играть, удалять игроков или выйти вместо тебя.",gl_copierAcces:"Скопировать мой секретный доступ",gl_accesCopie:"Доступ скопирован. Храни его в надёжном месте.",
 gl_retrouver:"Вернуть моё место",gl_collerAcces:"Вставь свой секретный доступ",gl_e_acces:"Этот доступ не работает. Проверь, что ты скопировал всё.",
 gl_ontJoue:["Сегодня сыграл {n} игрок из {m}","Сегодня сыграли {n} игроков из {m}"],gl_tonRang:"Пока ты {r} из {m}",gl_seul:"Ты играешь сегодня первым. Рейтинг изменится, когда сыграют остальные.",gl_mesRep:"Посмотреть мои ответы",gl_egalite:"Ничья",
 gl_regle:"Сначала считаются правильные ответы. При равенстве впереди самый быстрый. Время идёт, даже если ты уйдёшь с экрана.",gl_regleMoy:"При равенстве решает среднее время на вопрос.",gl_parQ:"{s} на вопрос",
 tu_titre:"Как это работает?",tu_q:"Вопросов: {n}",tu_qT:"Одинаковые для всей группы. Одна игра в день.",tu_qL:"Все играют по очереди на этом телефоне.",tu_juste:"Сначала отвечай правильно",tu_justeT:"Каждый правильный ответ — 1 очко.",
 tu_vite:"Потом отвечай быстро",tu_viteT:"При равных очках впереди самый быстрый.",tu_chrono:"Время не останавливается",tu_chronoT:"Оно начинается с первого вопроса и идёт, даже если ты уйдёшь с экрана.",tu_chronoL:"Оно начинается с первого вопроса твоей очереди.",
 tu_podium:"Пьедестал в конце",tu_podiumT:"Ты увидишь своё место и исправления.",tu_go:"Бисмиллях, начинаю",tu_goL:"Бисмиллях, начинаем",tu_plus:"Позже",
 gl_heroT:"Семейная викторина",gl_heroS:"Каждый день одни и те же вопросы для всех. Где бы вы ни были.",gl_et1:"Создай группу и отправь ссылку",gl_et2:"Каждый играет на своём телефоне",gl_et3:"Пьедестал определяет победителя",gl_jaiCode:"У меня есть код",gl_retrouverT:"Новый телефон? Вставь секретный доступ, который ты сохранил.",
 gl_charge:"Ищем твою семью…",gl_duJour:"Викторина дня",gl_attend:"Тебя ждут 10 вопросов",gl_faitT:"На сегодня всё",gl_faitS:"Возвращайся завтра, ин ша Аллах.",gl_inviterT:"Пригласить семью",gl_gerer:"Управление группой",gl_vieux:"Нет сети: последние известные результаты.",gl_reessayer:"Повторить",
 fq_titre:"Наши вопросы",fq_sous:"Пиши свои вопросы для семьи.",fq_nouv:["{n} новый вопрос","Новых вопросов: {n}"],fq_intro:"Написаны вами, для вас. Не учитываются в рейтинге.",fq_ecrire:"Написать вопрос",fq_vide:"Пока нет вопросов. Начни первым!",
 fq_non:"Вопросы от семьи, не проверены Darsi.",fq_de:"От {n}",fq_bonne:"Правильный ответ",fq_rate:"Не то",fq_tienne:"Твой вопрос",fq_retirer:"Удалить",fq_retirerOk:"Удалить этот вопрос для всей группы?",fq_q:"Твой вопрос",fq_rep:"Правильный ответ",fq_leurre:"Неверный ответ {n}",fq_src:"Источник (необязательно)",fq_envoyer:"Отправить семье",fq_ok:"Вопрос отправлен семье",fq_source:"Указанный источник: {s}",
 fq_grp:"Создай группу или вступи в неё, чтобы писать вопросы.",gl_e_donnees:"Заполни вопрос и четыре разных ответа.",gl_e_question:"Этого вопроса больше нет.",gl_e_bientot:"Скоро.",
 gl_e_hors_ligne:"Нет подключения к интернету.",gl_e_code:"Неизвестный код. Уточни его у того, кто тебя пригласил.",gl_e_plein:"Эта группа заполнена.",gl_e_plus:"Не удалось проверить Darsi Plus. Открой Darsi Plus, нажми «Восстановить покупки» и попробуй снова.",gl_e_pseudo:"Этот псевдоним уже занят в группе.",gl_e_champs:"Напиши хотя бы 2 буквы.",gl_e_jeton:"Ты больше не состоишь в этой группе.",gl_e_trop:"Слишком много запросов. Попробуй позже.",gl_e_maj:"Обнови Darsi, чтобы сыграть в эту викторину.",gl_e_autre:"Не получилось. Попробуй снова.",
});
Object.assign(I18N.ha,{
 gl_titre:"Tambayoyi daga nesa",gl_txt:"Kowa a wayarsa, tambayoyi iri ɗaya kowace rana.",gl_ouvrir:"Yi wasa daga nesa",gl_creer:"Ƙirƙiri rukuni",gl_rejoindre:"Shiga rukuni",
 gl_code:"Lambar gayyata",gl_pseudo:"Laƙabinka",gl_pseudoInfo:"Rukunin zai gan shi. Laƙabi ya isa, ba sai sunanka na gaskiya ba.",gl_nom:"Sunan rukuni",gl_inviter:"Gayyata ta WhatsApp",gl_copier:"Kwafi mahaɗin",gl_copie:"An kwafi mahaɗin",
 gl_jouer:"Yi tambayoyin yau",gl_fait:"An gama tambayoyin yau. Ka dawo gobe, in sha Allah.",gl_jour:"Yau",gl_semaine:"Kwana 7",gl_total:"Jimla",gl_pasJoue:"Bai yi wasa ba tukuna",
 gl_quitter:"Bar rukuni",gl_quitterOk:"Za ka bar rukunin? Za a goge laƙabinka da makinka.",gl_exclure:"Cire",gl_exclureOk:"A cire {n} daga rukuni? Lambar za ta canza.",gl_nouveau:"Canza lamba",
 gl_msg:"Shiga tambayoyinmu a Darsi! Taɓa wannan mahaɗin:\n{l}",gl_membres:"'Yan wasa {n} / {m}",gl_actualiser:"Sabunta",gl_enAttente:"An ajiye maki a wayarka: za a aika da zarar ka samu sadarwa, yau kaɗai.",gl_perdu:"Ba a iya aika makin wata rana da ta wuce ba.",gl_envoye:"An aika maki ga rukuni",gl_dejaEnvoye:"An riga an adana makinka na farko na yau",
 gl_garder:"Ajiye shiga ta",gl_garderInfo:"Sabuwar waya, ko an goge manhaja? Wannan rubutun sirri yana dawo maka da matsayinka. Ka riƙe shi da kanka: duk wanda yake da shi zai iya yin wasa, cire 'yan wasa ko barin rukuni a madadinka.",gl_copierAcces:"Kwafi shigata ta sirri",gl_accesCopie:"An kwafi shiga. Ajiye ta a wuri mai aminci.",
 gl_retrouver:"Dawo da matsayina",gl_collerAcces:"Liƙa shigarka ta sirri",gl_e_acces:"Wannan shiga ba ta aiki. Duba ko ka kwafi duka.",
 gl_ontJoue:["Ɗan wasa {n} cikin {m} ya yi wasa yau","'Yan wasa {n} cikin {m} sun yi wasa yau"],gl_tonRang:"A yanzu kai ne na {r} cikin {m}",gl_seul:"Kai ne na farko da ka yi wasa yau. Matsayi zai canza idan sauran sun yi wasa.",gl_mesRep:"Duba amsoshina",gl_egalite:"Kunnen doki",
 gl_regle:"Da farko amsoshi daidai. Idan aka yi kunnen doki, mafi sauri ne a gaba. Lokaci yana tafiya ko da ka bar allon.",gl_regleMoy:"Idan aka yi kunnen doki, matsakaicin lokaci kan kowace tambaya ne ke yanke hukunci.",gl_parQ:"{s} kan kowace tambaya",
 tu_titre:"Yaya yake aiki?",tu_q:"Tambayoyi {n}",tu_qT:"Iri ɗaya ga duk rukunin. Wasa ɗaya a rana.",tu_qL:"Kowa yana wasa bi da bi a wannan wayar.",tu_juste:"Da farko ka amsa daidai",tu_justeT:"Kowace amsa daidai maki 1 ce.",
 tu_vite:"Sannan ka amsa da sauri",tu_viteT:"Idan maki sun yi daidai, mafi sauri ne a gaba.",tu_chrono:"Lokaci ba ya tsayawa",tu_chronoT:"Yana farawa daga tambaya ta farko kuma yana ci gaba ko da ka bar allon.",tu_chronoL:"Yana farawa daga tambaya ta farko ta lokacinka.",
 tu_podium:"Dandalin nasara a ƙarshe",tu_podiumT:"Za ka ga matsayinka da gyare-gyarenka.",tu_go:"Bismillah, na fara",tu_goL:"Bismillah, mun fara",tu_plus:"Daga baya",
 gl_heroT:"Tambayoyin iyali",gl_heroS:"Kowace rana, tambayoyi iri ɗaya ga kowa. Duk inda kuke.",gl_et1:"Ƙirƙiri rukuni ka aika mahaɗin",gl_et2:"Kowa yana wasa a wayarsa",gl_et3:"Dandalin nasara ne ke zaɓar mai nasara",gl_jaiCode:"Ina da lamba",gl_retrouverT:"Sabuwar waya? Liƙa shigar sirri da ka ajiye.",
 gl_charge:"Ana neman iyalinka…",gl_duJour:"Tambayoyin yau",gl_attend:"Tambayoyi 10 suna jiranka",gl_faitT:"An gama na yau",gl_faitS:"Ka dawo gobe, in sha Allah.",gl_inviterT:"Gayyaci iyali",gl_gerer:"Sarrafa rukuni",gl_vieux:"Babu sadarwa: makin ƙarshe da aka sani.",gl_reessayer:"Sake gwadawa",
 fq_titre:"Tambayoyinmu",fq_sous:"Rubuta tambayoyinka ga iyali.",fq_nouv:["Tambaya {n} da za a gano","Tambayoyi {n} da za a gano"],fq_intro:"Ku ne kuka rubuta, domin ku. Ba a ƙidaya su a matsayi.",fq_ecrire:"Rubuta tambaya",fq_vide:"Babu tambaya tukuna. Ka fara!",
 fq_non:"Tambayoyin da iyali suka rubuta, Darsi bai duba su ba.",fq_de:"Daga {n}",fq_bonne:"Amsa daidai",fq_rate:"Ba wannan ba ne",fq_tienne:"Tambayarka",fq_retirer:"Cire",fq_retirerOk:"A cire wannan tambaya ga duk rukunin?",fq_q:"Tambayarka",fq_rep:"Amsa daidai",fq_leurre:"Amsa ba daidai ba {n}",fq_src:"Madogara (ba dole ba)",fq_envoyer:"Aika ga iyali",fq_ok:"An aika tambaya ga iyali",fq_source:"Madogarar da aka bayar: {s}",
 fq_grp:"Ƙirƙiri ko shiga rukuni don rubuta tambayoyinka.",gl_e_donnees:"Cika tambaya da amsoshi huɗu daban-daban.",gl_e_question:"Wannan tambaya ba ta nan kuma.",gl_e_bientot:"Nan ba da jimawa ba.",
 gl_e_hors_ligne:"Babu haɗin intanet.",gl_e_code:"Lambar da ba a sani ba. Duba ta tare da wanda ya gayyace ka.",gl_e_plein:"Wannan rukunin ya cika.",gl_e_plus:"Ba a iya tabbatar da Darsi Plus ba. Buɗe Darsi Plus ka taɓa « Dawo da sayayya », sannan ka sake gwadawa.",gl_e_pseudo:"An riga an ɗauki wannan laƙabi a rukunin.",gl_e_champs:"Rubuta aƙalla haruffa 2.",gl_e_jeton:"Ba ka cikin wannan rukunin kuma.",gl_e_trop:"Buƙatu sun yi yawa. Sake gwadawa daga baya.",gl_e_maj:"Sabunta Darsi don yin wannan wasan tambayoyi.",gl_e_autre:"Bai yi aiki ba. Sake gwadawa.",
});
Object.assign(I18N.sw,{
 gl_titre:"Chemsha bongo ya mbali",gl_txt:"Kila mtu kwenye simu yake, chemsha bongo ileile kila siku.",gl_ouvrir:"Cheza ukiwa mbali",gl_creer:"Unda kikundi",gl_rejoindre:"Jiunge na kikundi",
 gl_code:"Msimbo wa mwaliko",gl_pseudo:"Jina lako la utani",gl_pseudoInfo:"Linaonekana kwa kikundi. Jina la utani linatosha, si lazima jina lako halisi.",gl_nom:"Jina la kikundi",gl_inviter:"Alika kwa WhatsApp",gl_copier:"Nakili kiungo",gl_copie:"Kiungo kimenakiliwa",
 gl_jouer:"Cheza chemsha bongo ya leo",gl_fait:"Chemsha bongo ya leo imekamilika. Rudi kesho, in sha Allah.",gl_jour:"Leo",gl_semaine:"Siku 7",gl_total:"Jumla",gl_pasJoue:"Bado hajacheza",
 gl_quitter:"Ondoka kwenye kikundi",gl_quitterOk:"Uondoke kwenye kikundi? Jina lako la utani na alama zako zitafutwa.",gl_exclure:"Ondoa",gl_exclureOk:"Ondoa {n} kwenye kikundi? Msimbo utabadilika.",gl_nouveau:"Badilisha msimbo",
 gl_msg:"Jiunge na chemsha bongo yetu kwenye Darsi! Gusa kiungo hiki:\n{l}",gl_membres:"Wachezaji {n} / {m}",gl_actualiser:"Onyesha upya",gl_enAttente:"Alama imehifadhiwa kwenye simu yako: itatumwa mara utakapopata mtandao, leo tu.",gl_perdu:"Alama ya siku iliyopita haikuweza kutumwa.",gl_envoye:"Alama imetumwa kwa kikundi",gl_dejaEnvoye:"Alama yako ya kwanza ya leo tayari imehifadhiwa",
 gl_garder:"Hifadhi ufikiaji wangu",gl_garderInfo:"Simu mpya, au programu imefutwa? Maandishi haya ya siri yanakurudishia nafasi yako. Yaweke mwenyewe: yeyote aliye nayo anaweza kucheza, kuondoa wachezaji au kuondoka kwa niaba yako.",gl_copierAcces:"Nakili ufikiaji wangu wa siri",gl_accesCopie:"Ufikiaji umenakiliwa. Uhifadhi mahali salama.",
 gl_retrouver:"Rudisha nafasi yangu",gl_collerAcces:"Bandika ufikiaji wako wa siri",gl_e_acces:"Ufikiaji huu haufanyi kazi. Hakikisha umenakili wote.",
 gl_ontJoue:["Mchezaji {n} kati ya {m} amecheza leo","Wachezaji {n} kati ya {m} wamecheza leo"],gl_tonRang:"Kwa sasa wewe ni wa {r} kati ya {m}",gl_seul:"Wewe ndiye wa kwanza kucheza leo. Msimamo utabadilika wengine watakapocheza.",gl_mesRep:"Ona majibu yangu",gl_egalite:"Sare",
 gl_regle:"Kwanza majibu sahihi. Ikiwa ni sare, aliye mwepesi zaidi anatangulia. Muda unaendelea hata ukiondoka kwenye skrini.",gl_regleMoy:"Ikiwa ni sare, wastani wa muda kwa kila swali unaamua.",gl_parQ:"{s} kwa kila swali",
 tu_titre:"Inafanyaje kazi?",tu_q:"Maswali {n}",tu_qT:"Yaleyale kwa kikundi chote. Mchezo mmoja kwa siku.",tu_qL:"Kila mtu anacheza kwa zamu kwenye simu hii.",tu_juste:"Kwanza jibu sahihi",tu_justeT:"Kila jibu sahihi lina alama 1.",
 tu_vite:"Kisha jibu haraka",tu_viteT:"Alama zikiwa sawa, aliye mwepesi zaidi anatangulia.",tu_chrono:"Muda hausimami",tu_chronoT:"Unaanza kwenye swali la kwanza na unaendelea hata ukiondoka kwenye skrini.",tu_chronoL:"Unaanza kwenye swali la kwanza la zamu yako.",
 tu_podium:"Jukwaa mwishoni",tu_podiumT:"Utaona nafasi yako na masahihisho yako.",tu_go:"Bismillah, naanza",tu_goL:"Bismillah, tunaanza",tu_plus:"Baadaye",
 gl_heroT:"Chemsha bongo ya familia",gl_heroS:"Kila siku, maswali yaleyale kwa wote. Popote mlipo.",gl_et1:"Unda kikundi na utume kiungo",gl_et2:"Kila mtu anacheza kwenye simu yake",gl_et3:"Jukwaa linaamua mshindi",gl_jaiCode:"Nina msimbo",gl_retrouverT:"Simu mpya? Bandika ufikiaji wa siri uliouhifadhi.",
 gl_charge:"Tunaitafuta familia yako…",gl_duJour:"Chemsha bongo ya leo",gl_attend:"Maswali 10 yanakusubiri",gl_faitT:"Imekamilika kwa leo",gl_faitS:"Rudi kesho, in sha Allah.",gl_inviterT:"Alika familia",gl_gerer:"Simamia kikundi",gl_vieux:"Hakuna mtandao: alama za mwisho zinazojulikana.",gl_reessayer:"Jaribu tena",
 fq_titre:"Maswali yetu",fq_sous:"Andika maswali yako mwenyewe kwa ajili ya familia.",fq_nouv:["Swali {n} la kugundua","Maswali {n} ya kugundua"],fq_intro:"Yameandikwa na ninyi, kwa ajili yenu. Hayahesabiwi kwenye msimamo.",fq_ecrire:"Andika swali",fq_vide:"Bado hakuna maswali. Anza wewe!",
 fq_non:"Maswali yaliyoandikwa na familia, hayajakaguliwa na Darsi.",fq_de:"Kutoka kwa {n}",fq_bonne:"Jibu sahihi",fq_rate:"Si hilo",fq_tienne:"Swali lako",fq_retirer:"Ondoa",fq_retirerOk:"Uondoe swali hili kwa kikundi chote?",fq_q:"Swali lako",fq_rep:"Jibu sahihi",fq_leurre:"Jibu lisilo sahihi {n}",fq_src:"Chanzo (si lazima)",fq_envoyer:"Tuma kwa familia",fq_ok:"Swali limetumwa kwa familia",fq_source:"Chanzo kilichotajwa: {s}",
 fq_grp:"Unda au jiunge na kikundi ili kuandika maswali yako.",gl_e_donnees:"Jaza swali na majibu manne tofauti.",gl_e_question:"Swali hili halipo tena.",gl_e_bientot:"Inakuja hivi karibuni.",
 gl_e_hors_ligne:"Hakuna muunganisho wa intaneti.",gl_e_code:"Msimbo haujulikani. Hakiki na aliyekualika.",gl_e_plein:"Kikundi hiki kimejaa.",gl_e_plus:"Darsi Plus haikuweza kuthibitishwa. Fungua Darsi Plus, gusa « Rejesha ununuzi », kisha jaribu tena.",gl_e_pseudo:"Jina hili la utani tayari linatumika kwenye kikundi.",gl_e_champs:"Andika angalau herufi 2.",gl_e_jeton:"Wewe si mwanachama wa kikundi hiki tena.",gl_e_trop:"Maombi mengi mno. Jaribu tena baadaye.",gl_e_maj:"Sasisha Darsi ili kucheza chemsha bongo hii.",gl_e_autre:"Haikufanikiwa. Jaribu tena.",
});

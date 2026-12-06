/* Darsi — test de niveau au premier lancement (2026-11-29).
   Par thème : une question de la 1re leçon, puis du milieu, puis de la dernière ; on s'arrête au premier échec.
   Les leçons jusqu'au dernier repère réussi deviennent « acquises » : ouvertes et sautées par la prochaine leçon,
   mais jamais notées (le score d'une leçon ne vient que de son vrai quiz). */
'use strict';
const NV_TXT={
 fr:{nv_connue:"Déjà connue",ch_bientot:"D'autres leçons arrivent chaque semaine : reviens voir la suite.",nv_titre:"Ton point de départ",nv_intro:"Quelques questions pour adapter {app} à ce que tu sais déjà. Pas de points, pas de chrono : réponds seulement si tu sais.",nv_go:"Commencer le test",nv_passer:"Je débute, passer le test",nv_q:"Question {n}",nv_sais:"Je ne sais pas",nv_res:"Ton niveau : {n}",nv_d:"Débutant",nv_m:"Intermédiaire",nv_a:"Avancé",nv_resT:"Leçons déjà connues, ouvertes pour toi : {n}. Ton parcours commence plus loin.",nv_res0:"Ton parcours commence par les bases.",nv_fin:"Continuer",nv_refaire:"Refaire le test de niveau",nv_refaireT:"Tes scores restent. Seul le point de départ change."},
 en:{nv_connue:"Already known",ch_bientot:"New lessons arrive every week: come back for more.",nv_titre:"Your starting point",nv_intro:"A few questions to fit {app} to what you already know. No points, no timer: only answer if you know.",nv_go:"Start the test",nv_passer:"I'm a beginner, skip",nv_q:"Question {n}",nv_sais:"I don't know",nv_res:"Your level: {n}",nv_d:"Beginner",nv_m:"Intermediate",nv_a:"Advanced",nv_resT:"Lessons you already know, now open: {n}. Your path starts further on.",nv_res0:"Your path starts with the basics.",nv_fin:"Continue",nv_refaire:"Retake the level test",nv_refaireT:"Your scores stay. Only the starting point changes."},
 ar:{nv_connue:"معروف لديك",ch_bientot:"دروس جديدة تُضاف كل أسبوع: عُد لترى المزيد.",nv_titre:"نقطة انطلاقك",nv_intro:"بعض الأسئلة لتكييف {app} مع ما تعرفه. بلا نقاط ولا وقت: أجب فقط إن كنت تعرف.",nv_go:"ابدأ الاختبار",nv_passer:"أنا مبتدئ، تخطَّ",nv_q:"السؤال {n}",nv_sais:"لا أعرف",nv_res:"مستواك: {n}",nv_d:"مبتدئ",nv_m:"متوسط",nv_a:"متقدم",nv_resT:"دروس تعرفها وأصبحت مفتوحة لك: {n}. يبدأ مسارك من نقطة أبعد.",nv_res0:"يبدأ مسارك بالأساسيات.",nv_fin:"متابعة",nv_refaire:"إعادة اختبار المستوى",nv_refaireT:"تبقى نتائجك كما هي. تتغيّر نقطة الانطلاق فقط."},
 id:{nv_connue:"Sudah diketahui",ch_bientot:"Pelajaran baru hadir setiap minggu: kembali lagi untuk lanjutannya.",nv_titre:"Titik awalmu",nv_intro:"Beberapa pertanyaan untuk menyesuaikan {app} dengan yang sudah kamu ketahui. Tanpa poin, tanpa waktu: jawab hanya jika kamu tahu.",nv_go:"Mulai tes",nv_passer:"Saya pemula, lewati",nv_q:"Pertanyaan {n}",nv_sais:"Saya tidak tahu",nv_res:"Tingkatmu: {n}",nv_d:"Pemula",nv_m:"Menengah",nv_a:"Mahir",nv_resT:"Pelajaran yang sudah kamu ketahui, kini terbuka: {n}. Jalurmu dimulai lebih jauh.",nv_res0:"Jalurmu dimulai dari dasar.",nv_fin:"Lanjut",nv_refaire:"Ulangi tes tingkat",nv_refaireT:"Skormu tetap. Hanya titik awal yang berubah."},ms:{"nv_connue":"Sudah diketahui","ch_bientot":"Pelajaran baharu hadir setiap minggu: kembali lagi untuk yang seterusnya.","nv_titre":"Titik permulaan anda","nv_intro":"Beberapa soalan untuk menyesuaikan {app} dengan apa yang anda sudah tahu. Tanpa mata, tanpa masa: jawab hanya jika anda tahu.","nv_go":"Mulakan ujian","nv_passer":"Saya pemula, langkau","nv_q":"Soalan {n}","nv_sais":"Saya tidak tahu","nv_res":"Tahap anda: {n}","nv_d":"Pemula","nv_m":"Pertengahan","nv_a":"Mahir","nv_resT":"Pelajaran yang anda sudah tahu kini dibuka: {n}. Perjalanan anda bermula lebih jauh.","nv_res0":"Perjalanan anda bermula dari asas.","nv_fin":"Teruskan","nv_refaire":"Ulang ujian tahap","nv_refaireT":"Skor anda kekal. Hanya titik permulaan yang berubah."},
 tr:{nv_connue:"Zaten biliniyor",ch_bientot:"Her hafta yeni dersler geliyor: devamı için tekrar gel.",nv_titre:"Başlangıç noktan",nv_intro:"{app} uygulamasını bildiklerine göre ayarlamak için birkaç soru. Puan yok, süre yok: sadece biliyorsan cevap ver.",nv_go:"Teste başla",nv_passer:"Yeni başlıyorum, geç",nv_q:"Soru {n}",nv_sais:"Bilmiyorum",nv_res:"Seviyen: {n}",nv_d:"Başlangıç",nv_m:"Orta",nv_a:"İleri",nv_resT:"Zaten bildiğin ve açılan dersler: {n}. Yolun daha ileriden başlıyor.",nv_res0:"Yolun temel bilgilerle başlıyor.",nv_fin:"Devam",nv_refaire:"Seviye testini yeniden yap",nv_refaireT:"Puanların kalır. Yalnızca başlangıç noktası değişir."},
 de:{nv_connue:"Schon bekannt",ch_bientot:"Jede Woche kommen neue Lektionen dazu: schau wieder vorbei.",nv_titre:"Dein Startpunkt",nv_intro:"Ein paar Fragen, um {app} an dein Wissen anzupassen. Keine Punkte, keine Zeit: antworte nur, wenn du es weißt.",nv_go:"Test starten",nv_passer:"Ich fange an, überspringen",nv_q:"Frage {n}",nv_sais:"Ich weiß es nicht",nv_res:"Dein Niveau: {n}",nv_d:"Anfänger",nv_m:"Fortgeschritten",nv_a:"Erfahren",nv_resT:"Lektionen, die du schon kennst, jetzt offen: {n}. Dein Weg beginnt weiter vorne.",nv_res0:"Dein Weg beginnt mit den Grundlagen.",nv_fin:"Weiter",nv_refaire:"Einstufungstest wiederholen",nv_refaireT:"Deine Ergebnisse bleiben. Nur der Startpunkt ändert sich."},
 nl:{nv_connue:"Al bekend",ch_bientot:"Elke week komen er nieuwe lessen bij: kom terug voor meer.",nv_titre:"Je startpunt",nv_intro:"Een paar vragen om {app} aan te passen aan wat je al weet. Geen punten, geen tijd: antwoord alleen als je het weet.",nv_go:"Test starten",nv_passer:"Ik begin net, overslaan",nv_q:"Vraag {n}",nv_sais:"Ik weet het niet",nv_res:"Je niveau: {n}",nv_d:"Beginner",nv_m:"Gevorderd",nv_a:"Ervaren",nv_resT:"Lessen die je al kent, nu open: {n}. Je route begint verderop.",nv_res0:"Je route begint bij de basis.",nv_fin:"Doorgaan",nv_refaire:"Niveautest opnieuw doen",nv_refaireT:"Je scores blijven. Alleen het startpunt verandert."},
 es:{nv_connue:"Ya conocida",ch_bientot:"Cada semana llegan nuevas lecciones: vuelve para ver más.",nv_titre:"Tu punto de partida",nv_intro:"Unas preguntas para adaptar {app} a lo que ya sabes. Sin puntos ni tiempo: responde solo si lo sabes.",nv_go:"Empezar el test",nv_passer:"Soy principiante, saltar",nv_q:"Pregunta {n}",nv_sais:"No lo sé",nv_res:"Tu nivel: {n}",nv_d:"Principiante",nv_m:"Intermedio",nv_a:"Avanzado",nv_resT:"Lecciones que ya conoces, ahora abiertas: {n}. Tu camino empieza más adelante.",nv_res0:"Tu camino empieza por lo básico.",nv_fin:"Continuar",nv_refaire:"Repetir el test de nivel",nv_refaireT:"Tus puntuaciones se mantienen. Solo cambia el punto de partida."},
 it:{nv_connue:"Già conosciuta",ch_bientot:"Ogni settimana arrivano nuove lezioni: torna a vedere il seguito.",nv_titre:"Il tuo punto di partenza",nv_intro:"Qualche domanda per adattare {app} a ciò che sai già. Niente punti, niente tempo: rispondi solo se lo sai.",nv_go:"Inizia il test",nv_passer:"Sono principiante, salta",nv_q:"Domanda {n}",nv_sais:"Non lo so",nv_res:"Il tuo livello: {n}",nv_d:"Principiante",nv_m:"Intermedio",nv_a:"Avanzato",nv_resT:"Lezioni che conosci già, ora aperte: {n}. Il tuo percorso parte più avanti.",nv_res0:"Il tuo percorso parte dalle basi.",nv_fin:"Continua",nv_refaire:"Rifai il test di livello",nv_refaireT:"I tuoi punteggi restano. Cambia solo il punto di partenza."}
};
Object.keys(NV_TXT).forEach(l=>Object.assign(I18N[l],NV_TXT[l]));

// Leçons ajoutées après le test de niveau : jamais « déjà connues », sinon le bloc des acquis glisse sur elles (bug du 2026-11-30)

// 2026-12-02 : correction à la fin du test (score + erreurs), demandée par l"utilisateur
const NV_CORR={fr:{nv_score:"{ok} bonne(s) réponse(s) sur {n}",nv_corr:"Correction",nv_toi:"Ta réponse",nv_bonne:"Bonne réponse",nv_passe:"Tu as passé cette question"},en:{nv_score:"{ok} correct answer(s) out of {n}",nv_corr:"Answers",nv_toi:"Your answer",nv_bonne:"Correct answer",nv_passe:"You skipped this question"},ar:{nv_score:"{ok} إجابة صحيحة من {n}",nv_corr:"التصحيح",nv_toi:"إجابتك",nv_bonne:"الإجابة الصحيحة",nv_passe:"لم تُجب عن هذا السؤال"},id:{nv_score:"{ok} jawaban benar dari {n}",nv_corr:"Pembahasan",nv_toi:"Jawabanmu",nv_bonne:"Jawaban benar",nv_passe:"Kamu melewati pertanyaan ini"},ms:{"nv_score":"{ok} jawapan betul daripada {n}","nv_corr":"Pembetulan","nv_toi":"Jawapan anda","nv_bonne":"Jawapan betul","nv_passe":"Anda melangkau soalan ini"},tr:{nv_score:"{n} sorudan {ok} doğru cevap",nv_corr:"Düzeltme",nv_toi:"Senin cevabın",nv_bonne:"Doğru cevap",nv_passe:"Bu soruyu geçtin"},de:{nv_score:"{ok} von {n} richtig",nv_corr:"Auflösung",nv_toi:"Deine Antwort",nv_bonne:"Richtige Antwort",nv_passe:"Du hast diese Frage übersprungen"},nl:{nv_score:"{ok} van de {n} goed",nv_corr:"Correctie",nv_toi:"Jouw antwoord",nv_bonne:"Juiste antwoord",nv_passe:"Je hebt deze vraag overgeslagen"},es:{nv_score:"{ok} respuesta(s) correcta(s) de {n}",nv_corr:"Corrección",nv_toi:"Tu respuesta",nv_bonne:"Respuesta correcta",nv_passe:"Saltaste esta pregunta"},it:{nv_score:"{ok} risposte giuste su {n}",nv_corr:"Correzione",nv_toi:"La tua risposta",nv_bonne:"Risposta giusta",nv_passe:"Hai saltato questa domanda"}};
Object.keys(NV_CORR).forEach(l=>Object.assign(I18N[l],NV_CORR[l]));
const NV_HORS=new Set(['a-gagner','a-riba','a-depenser','a-commerce','n-intro','n-rahma','n-pardon','n-unique','q-asr','q-fil','q-kawthar','q-falaq']);
const nvThemes=()=>Object.keys(CATS).filter(k=>parTheme(k).length&&!parTheme(k).some(l=>NV_HORS.has(l.id)));
const nvReperes=k=>{const n=parTheme(k).length;return [...new Set([0,n>>1,n-1])]};
const nvQ=id=>lecon(id).quiz.find(q=>Array.isArray(q.c)&&typeof q.b==='number');
let NV=null;

function nvIntro(){
  $('e-niveau').innerHTML=`<div class="carte" style="text-align:center"><div class="pastille" style="margin:0 auto 10px">${ic('cible')}</div>
    <h2>${t('nv_titre')}</h2><p class="doux">${t('nv_intro',{app:NOM_APP})}</p></div>
    <button class="btn" onclick="nvLancer()">${t('nv_go')}</button>
    <button class="btn sec" style="margin-top:10px" onclick="nvPasser()">${t('nv_passer')}</button>`;
  aller('niveau');
}
function nvLancer(){NV={th:nvThemes(),ti:0,st:0,n:0,ok:0,max:{},rep:[]};nvQuestion()}
function nvQuestion(){
  const k=NV.th[NV.ti],r=nvReperes(k)[NV.st],q=nvQ(parTheme(k)[r].id);
  if(!q)return nvRepondre(-1);
  NV.q={k,r,bon:q.b,q};NV.n++;
  $('e-niveau').innerHTML=`<div class="surtitre">${ic(CATS[k],'sm')} ${esc(nomCat(k))}</div><div class="compteur">${t('nv_q',{n:NV.n})}</div>
    <div class="question" dir="auto">${esc(q.q)}</div>
    <div id="nv-choix">${melanger(q.c.map((_,i)=>i)).map((o,i)=>`<button class="choix" onclick="nvRepondre(${o},this)"><span class="lettre">${'ABCDEF'[i]}</span><span dir="auto">${esc(q.c[o])}</span></button>`).join('')}</div>
    <button class="btn sec" style="margin-top:16px" onclick="nvRepondre(-1,this)">${t('nv_sais')}</button>`;
  aller('niveau');
}
function nvRepondre(o,el){
  document.querySelectorAll('#e-niveau button').forEach(b=>b.disabled=true);
  if(el)el.classList.add('sel');   // pas de bonne réponse affichée : c'est un test, pas une leçon
  const k=NV.q?NV.q.k:NV.th[NV.ti];
  if(NV.q)NV.rep.push({q:NV.q.q,o});
  if(NV.q&&o===NV.q.bon){NV.ok++;NV.max[k]=NV.q.r;NV.st++}else NV.st=99;
  if(NV.st>=nvReperes(k).length){NV.ti++;NV.st=0}
  NV.q=null;setTimeout(NV.ti<NV.th.length?nvQuestion:nvFin,el?350:0);
}
function nvFin(){
  const tot=NV.th.reduce((s,k)=>s+nvReperes(k).length,0),p=NV.ok/tot,niv=p<.25?'d':p<.65?'m':'a',A={};
  Object.entries(NV.max).forEach(([k,r])=>parTheme(k).slice(0,r+1).forEach(l=>A[l.id]=true));
  const R=NV.rep||[],bons=R.filter(x=>x.o===x.q.b).length;
  S.acquis=nvBloc(A);S.niveau=niv;delete S.nvAFaire;sauver();NV=null;const n=Object.keys(A).length;
  $('e-niveau').innerHTML=`<div class="carte" style="text-align:center"><div class="pastille" style="margin:0 auto 10px">${ic('cible')}</div>
    <h2>${t('nv_res',{n:t('nv_'+niv)})}</h2><p class="nv-score">${t('nv_score',{ok:bons,n:R.length})}</p><p class="doux">${n?t('nv_resT',{n}):t('nv_res0')}</p></div>
    <button class="btn" onclick="aller('accueil')">${t('nv_fin')}</button>
    ${R.length?`<h3 class="nv-corr-t">${t('nv_corr')}</h3>${R.map(({q,o},i)=>{const ok=o===q.b;return `<div class="carte nv-corr ${ok?'ok':'ko'}">
      <div class="nv-corr-q"><span class="nv-ic">${ic(ok?'ok':'ko','sm')}</span><b dir="auto">${esc(q.q)}</b></div>
      ${ok?`<p class="vert" dir="auto">${esc(q.c[q.b])}</p>`:`<p class="rouge" dir="auto">${o<0?esc(t('nv_passe')):esc(t('nv_toi'))+' : '+esc(q.c[o])}</p><p class="vert" dir="auto">${esc(t('nv_bonne'))} : ${esc(q.c[q.b])}</p>`}
      ${q.e?`<p class="petit doux" dir="auto">${esc(q.e)}</p>`:''}</div>`}).join('')}<button class="btn" style="margin-top:6px" onclick="aller('accueil')">${t('nv_fin')}</button>`:''}`;
  aller('niveau');
}
// Le chemin mélange les thèmes : les leçons validées deviennent un seul bloc depuis le début du chemin
// (autant de leçons que le test en a validé), pour que le parcours reprenne d'un seul tenant là où est la personne.
function nvBloc(A){return Object.fromEntries(ORDRE.filter(id=>!NV_HORS.has(id)).slice(0,Object.keys(A).length).map(id=>[id,true]))}
function nvPasser(){S.niveau='d';S.acquis={};delete S.nvAFaire;sauver();aller('accueil')}

// Leçons acquises : ouvertes, et elles ouvrent la suivante du thème ; la prochaine leçon proposée les saute
const _nvOuverte=ouverte;
ouverte=function(id){if(_nvOuverte(id))return true;const A=S.acquis||{};if(A[id])return true;
  const arr=parTheme(LECONS.find(l=>l.id===id).cat),i=arr.findIndex(l=>l.id===id);return i>0&&!!A[arr[i-1].id]};
prochaineLecon=function(){const A=S.acquis||{};return ORDRE.find(id=>!fait(id)&&!A[id])||ORDRE.find(id=>!fait(id))||null};

const _nvCommencer=commencer;
commencer=function(){S.nvAFaire=true;_nvCommencer();nvIntro()};
const _nvParam=ouvrirParametres;
ouvrirParametres=function(s){_nvParam(s);const c=$('e-parametres').querySelector('.carte');
  if(c)c.insertAdjacentHTML('beforeend',`<label>${t('nv_titre')}${S.niveau?' · '+t('nv_'+S.niveau):''}</label>
    <button class="btn sec" onclick="nvIntro()">${t('nv_refaire')}</button><p class="petit">${t('nv_refaireT')}</p>`)};

if(S.acquis){const B=nvBloc(S.acquis);if(Object.keys(B).some(id=>!S.acquis[id])){S.acquis=B;sauver()}}   // anciens tests : remis en bloc
if(S.nvAFaire&&S.niveau===undefined)nvIntro();   // appli fermée pendant le test : on le reprend

/* Darsi Plus (2026-11-30) : l'appli est gratuite à découvrir, Darsi Plus débloque le reste (achat unique).
   Gratuit pour toujours : heures de prière, Qibla, lune, invocations et adhkar, Découvrir, la 1re leçon de chaque sujet,
   les 3 premiers jours du défi Ramadan, rejoindre le groupe de famille d'un proche.
   Darsi Plus : toutes les autres leçons, le défi Ramadan en entier (jours 4 à 30, quiz des semaines, grand quiz),
   créer un groupe de famille, les 8 couleurs, les questions de rappel dans le quiz d'une leçon.
   Chargé après app.js, groupes.js et reglages.js : il enveloppe leurs fonctions sans les modifier.
   Web : déblocage par code (liste privée dans outils/codes_darsi_plus.txt, ici seulement leurs empreintes SHA-256).
   Un verrou sur une web app reste contournable ; le vrai verrou viendra de l'achat intégré des stores. */
'use strict';
const PLUS_CLE='darsi-plus',PLUS_PRIX={fr:'9,99 €',en:'€9.99',ar:'9,99 €',id:'€9,99',tr:'9,99 €',de:'9,99 €',nl:'€ 9,99',es:'9,99 €',it:'9,99 €'};
const PLUS_EMPREINTES=['4caf77b74b07611adaa1092abe167a8254e053012a74c25694d254dc4e9519dd','0204623eca96247cb9d5c0a088c6dda87a0649d9242dd654891f2e83f42d63f0','11be88f2a9382d62879fc19c025d3bb3dcb481270f9c05975a4f3df0b390bcd1','b7a71babecc440b247c5043d0e5960e314f1f41b55cee40f8bec97717338561c','c621be08aefdf07a68d137abdb3a8e0ddcd7e3227e239a8e65a52d2a53aa54be'];
const PLUS_COULEURS=['auto','sable','figue'];   // couleurs gratuites
const PLUS_RAM_LIBRES=3;                          // jours du Ramadan gratuits

/* Textes : ordre des clés ci-dessous */
const PLUS_K=['titre','sous','lecon','ram','famille','couleurs','fin','l1','l2','l3','l4','l5','l6','acheter','bientot','code','codeLab','valider','faux','merci','plustard','voir','actif','actifT','finT'];
const PLUS_TXT={
fr:['Darsi Plus','Tout Darsi, pour toute la vie. Payée une seule fois.','Cette leçon fait partie de Darsi Plus.','La suite du défi du Ramadan fait partie de Darsi Plus.','Créer un groupe de famille fait partie de Darsi Plus. Rejoindre le groupe d\'un proche reste gratuit.','Cette couleur fait partie de Darsi Plus.','Vous avez fait les leçons gratuites. La suite vous attend.','Les {n} leçons et tous les sujets à venir','Le défi du Ramadan en entier','Créer le groupe et le quiz de la famille','Les 8 couleurs de l\'appli','Des questions de rappel dans chaque quiz','Sans publicité, pour toujours','Débloquer Darsi Plus · {p}','L\'achat sera possible dans l\'appli dès sa sortie dans les stores.','J\'ai un code','Code Darsi Plus','Valider','Ce code n\'est pas reconnu.','Darsi Plus est débloquée. Merci pour votre soutien !','Plus tard','Découvrir Darsi Plus','Darsi Plus est active','Merci de soutenir Darsi.','Toute la suite est dans Darsi Plus'],
en:['Darsi Plus','All of Darsi, for life. Paid only once.','This lesson is part of Darsi Plus.','The rest of the Ramadan challenge is part of Darsi Plus.','Creating a family group is part of Darsi Plus. Joining a relative\'s group stays free.','This colour is part of Darsi Plus.','You have done the free lessons. The rest is waiting for you.','All {n} lessons and every topic to come','The whole Ramadan challenge','Create the group and the family quiz','All 8 app colours','Review questions in every quiz','No ads, ever','Unlock Darsi Plus · {p}','Purchase will be available in the app when it launches in the stores.','I have a code','Darsi Plus code','Confirm','This code is not recognised.','Darsi Plus is unlocked. Thank you for your support!','Later','Discover Darsi Plus','Darsi Plus is active','Thank you for supporting Darsi.','Everything else is in Darsi Plus'],
ar:['درسي بلس','درسي كاملًا، مدى الحياة. تدفع مرة واحدة.','هذا الدرس جزء من درسي بلس.','بقية تحدي رمضان جزء من درسي بلس.','إنشاء مجموعة عائلية جزء من درسي بلس. الانضمام إلى مجموعة أحد الأقارب يبقى مجانيًا.','هذا اللون جزء من درسي بلس.','أنهيت الدروس المجانية. البقية في انتظارك.','الدروس الـ{n} وكل المواضيع القادمة','تحدي رمضان كاملًا','إنشاء المجموعة واختبار العائلة','ألوان التطبيق الثمانية','أسئلة مراجعة في كل اختبار','بلا إعلانات، دائمًا','افتح درسي بلس · {p}','سيكون الشراء متاحًا في التطبيق عند صدوره في المتاجر.','لدي رمز','رمز درسي بلس','تأكيد','هذا الرمز غير معروف.','تم فتح درسي بلس. شكرًا لدعمك!','لاحقًا','اكتشف درسي بلس','درسي بلس مفعّل','شكرًا لدعمك درسي.','كل البقية في درسي بلس'],
id:['Darsi Plus','Seluruh Darsi, seumur hidup. Bayar sekali saja.','Pelajaran ini bagian dari Darsi Plus.','Lanjutan tantangan Ramadan adalah bagian dari Darsi Plus.','Membuat grup keluarga adalah bagian dari Darsi Plus. Bergabung ke grup kerabat tetap gratis.','Warna ini bagian dari Darsi Plus.','Kamu sudah menyelesaikan pelajaran gratis. Selanjutnya menantimu.','Semua {n} pelajaran dan semua topik mendatang','Tantangan Ramadan secara penuh','Membuat grup dan kuis keluarga','8 warna aplikasi','Pertanyaan ulangan di setiap kuis','Tanpa iklan, selamanya','Buka Darsi Plus · {p}','Pembelian akan tersedia di aplikasi saat rilis di toko aplikasi.','Saya punya kode','Kode Darsi Plus','Konfirmasi','Kode ini tidak dikenali.','Darsi Plus sudah terbuka. Terima kasih atas dukunganmu!','Nanti','Kenali Darsi Plus','Darsi Plus aktif','Terima kasih telah mendukung Darsi.','Semua selanjutnya ada di Darsi Plus'],
tr:['Darsi Plus','Darsi\'nin tamamı, ömür boyu. Tek seferlik ödeme.','Bu ders Darsi Plus\'a dahildir.','Ramazan meydan okumasının devamı Darsi Plus\'a dahildir.','Aile grubu kurmak Darsi Plus\'a dahildir. Bir yakının grubuna katılmak ücretsiz kalır.','Bu renk Darsi Plus\'a dahildir.','Ücretsiz dersleri bitirdin. Devamı seni bekliyor.','{n} dersin tamamı ve gelecek tüm konular','Ramazan meydan okumasının tamamı','Grubu ve aile testini kurmak','Uygulamanın 8 rengi','Her testte tekrar soruları','Reklamsız, her zaman','Darsi Plus\'ı aç · {p}','Satın alma, uygulama mağazalarda çıktığında uygulamada mümkün olacak.','Kodum var','Darsi Plus kodu','Onayla','Bu kod tanınmadı.','Darsi Plus açıldı. Desteğin için teşekkürler!','Sonra','Darsi Plus\'ı keşfet','Darsi Plus etkin','Darsi\'yi desteklediğin için teşekkürler.','Devamın tamamı Darsi Plus\'ta'],
de:['Darsi Plus','Ganz Darsi, ein Leben lang. Nur einmal bezahlt.','Diese Lektion gehört zu Darsi Plus.','Der Rest der Ramadan-Challenge gehört zu Darsi Plus.','Eine Familiengruppe zu erstellen gehört zu Darsi Plus. Der Gruppe eines Angehörigen beizutreten bleibt kostenlos.','Diese Farbe gehört zu Darsi Plus.','Du hast die kostenlosen Lektionen geschafft. Der Rest wartet auf dich.','Alle {n} Lektionen und alle kommenden Themen','Die ganze Ramadan-Challenge','Gruppe und Familienquiz erstellen','Alle 8 Farben der App','Wiederholungsfragen in jedem Quiz','Ohne Werbung, für immer','Darsi Plus freischalten · {p}','Der Kauf ist in der App möglich, sobald sie in den Stores erscheint.','Ich habe einen Code','Darsi-Plus-Code','Bestätigen','Dieser Code wird nicht erkannt.','Darsi Plus ist freigeschaltet. Danke für deine Unterstützung!','Später','Darsi Plus entdecken','Darsi Plus ist aktiv','Danke, dass du Darsi unterstützt.','Alles Weitere gibt es in Darsi Plus'],
nl:['Darsi Plus','Heel Darsi, voor het leven. Eén keer betaald.','Deze les hoort bij Darsi Plus.','De rest van de Ramadan-uitdaging hoort bij Darsi Plus.','Een familiegroep maken hoort bij Darsi Plus. Lid worden van de groep van een familielid blijft gratis.','Deze kleur hoort bij Darsi Plus.','Je hebt de gratis lessen gedaan. De rest wacht op je.','Alle {n} lessen en alle komende onderwerpen','De hele Ramadan-uitdaging','De groep en de familiequiz maken','Alle 8 kleuren van de app','Herhalingsvragen in elke quiz','Zonder reclame, voor altijd','Darsi Plus ontgrendelen · {p}','Kopen kan in de app zodra die in de stores verschijnt.','Ik heb een code','Darsi Plus-code','Bevestigen','Deze code wordt niet herkend.','Darsi Plus is ontgrendeld. Bedankt voor je steun!','Later','Ontdek Darsi Plus','Darsi Plus is actief','Bedankt dat je Darsi steunt.','Al de rest zit in Darsi Plus'],
es:['Darsi Plus','Todo Darsi, para toda la vida. Se paga una sola vez.','Esta lección forma parte de Darsi Plus.','El resto del reto de Ramadán forma parte de Darsi Plus.','Crear un grupo familiar forma parte de Darsi Plus. Unirse al grupo de un familiar sigue siendo gratis.','Este color forma parte de Darsi Plus.','Has hecho las lecciones gratuitas. Lo demás te espera.','Las {n} lecciones y todos los temas que vendrán','El reto de Ramadán completo','Crear el grupo y el quiz familiar','Los 8 colores de la app','Preguntas de repaso en cada quiz','Sin publicidad, para siempre','Desbloquear Darsi Plus · {p}','La compra estará disponible en la app cuando salga en las tiendas.','Tengo un código','Código Darsi Plus','Confirmar','Este código no se reconoce.','Darsi Plus está desbloqueada. ¡Gracias por tu apoyo!','Más tarde','Descubrir Darsi Plus','Darsi Plus está activa','Gracias por apoyar Darsi.','Todo lo demás está en Darsi Plus'],
it:['Darsi Plus','Tutta Darsi, per tutta la vita. Si paga una volta sola.','Questa lezione fa parte di Darsi Plus.','Il resto della sfida del Ramadan fa parte di Darsi Plus.','Creare un gruppo di famiglia fa parte di Darsi Plus. Entrare nel gruppo di un parente resta gratis.','Questo colore fa parte di Darsi Plus.','Hai fatto le lezioni gratuite. Il resto ti aspetta.','Tutte le {n} lezioni e tutti gli argomenti in arrivo','La sfida del Ramadan completa','Creare il gruppo e il quiz di famiglia','Gli 8 colori dell\'app','Domande di ripasso in ogni quiz','Senza pubblicità, per sempre','Sblocca Darsi Plus · {p}','L\'acquisto sarà disponibile nell\'app all\'uscita negli store.','Ho un codice','Codice Darsi Plus','Conferma','Questo codice non è riconosciuto.','Darsi Plus è sbloccata. Grazie per il tuo sostegno!','Più tardi','Scopri Darsi Plus','Darsi Plus è attiva','Grazie per sostenere Darsi.','Tutto il resto è in Darsi Plus']};
for(const l in PLUS_TXT)if(I18N[l])PLUS_K.forEach((k,i)=>{I18N[l]['pl_'+k]=PLUS_TXT[l][i]});

const PLUS={
  actif(){if(DEMO)return true;try{return localStorage.getItem(PLUS_CLE)==='1'}catch(e){return false}},
  // 1re leçon de chaque sujet : gratuite
  libre(id){const m=LECONS.find(l=>l.id===id);return !!m&&parTheme(m.cat)[0].id===id},
  peut(id,ram){return this.actif()||this.libre(id)||!!(ram&&ram.jour<=PLUS_RAM_LIBRES)},
  couleurLibre(k){return this.actif()||PLUS_COULEURS.includes(k)},
  async essayer(code){
    const c=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length<8||!crypto.subtle)return false;
    const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(c)))].map(b=>b.toString(16).padStart(2,'0')).join('');
    if(!PLUS_EMPREINTES.includes(h))return false;
    try{localStorage.setItem(PLUS_CLE,'1')}catch(e){}return true;
  },
  // Fenêtre « Darsi Plus » : raison = lecon | ram | famille | couleurs | fin | null
  offre(raison){
    vibrer(12);const ancien=$('plus-offre');if(ancien)ancien.remove();
    const L=[['livre',t('pl_l1',{n:ORDRE.length})],['lanterne',t('pl_l2')],['famille',t('pl_l3')],['etoile',t('pl_l4')],['chemin',t('pl_l5')],['check',t('pl_l6')]];
    const z=document.createElement('div');z.id='plus-offre';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');z.setAttribute('aria-label',t('pl_titre'));
    z.innerHTML=`<div class="po-in">
      <img src="pwa/logo-darsi-plus.png" alt="${t('pl_titre')}" class="po-logo">
      ${raison?`<p class="po-raison">${ic('cadenas','sm')} ${esc(t('pl_'+raison))}</p>`:''}
      <p class="po-sous">${esc(t('pl_sous'))}</p>
      <ul class="po-liste">${L.map(([i,x],k)=>`<li style="--k:${k}"><span>${ic(i,'sm')}</span>${esc(x)}</li>`).join('')}</ul>
      <button class="po-btn" id="po-acheter">${esc(t('pl_acheter',{p:PLUS_PRIX[S.langue]||PLUS_PRIX.fr}))}</button>
      <p class="po-info" id="po-info" hidden>${esc(t('pl_bientot'))}</p>
      <div class="po-code" id="po-code" hidden><label for="po-saisie">${esc(t('pl_codeLab'))}</label>
        <div class="po-rangee"><input id="po-saisie" dir="ltr" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="PLUS-XXXX-XXXX"><button id="po-valider">${esc(t('pl_valider'))}</button></div>
        <p class="po-faux" id="po-faux" hidden>${esc(t('pl_faux'))}</p></div>
      <button class="po-lien" id="po-jai">${esc(t('pl_code'))}</button>
      <button class="po-lien" id="po-fermer">${esc(t('pl_plustard'))}</button></div>`;
    document.body.appendChild(z);
    const fermer=()=>{z.classList.add('sort');setTimeout(()=>z.remove(),250)};
    z.querySelector('#po-fermer').onclick=fermer;
    z.onclick=e=>{if(e.target===z)fermer()};
    const montrerCode=()=>{$('po-code').hidden=false;$('po-jai').hidden=true;$('po-saisie').focus()};
    // Achat intégré (stores) : branché plus tard ; pour l'instant on explique et on propose le code
    z.querySelector('#po-acheter').onclick=()=>{$('po-info').hidden=false;montrerCode()};
    z.querySelector('#po-jai').onclick=montrerCode;
    const valider=async()=>{const ok=await PLUS.essayer($('po-saisie').value);
      if(!ok){$('po-faux').hidden=false;vibrer([20,60,20]);return}
      fermer();toast(t('pl_merci'));if(typeof pluie==='function')pluie();
      const a=document.querySelector('.ecran.actif');if(a&&a.id==='e-accueil')dessinerAccueil();else if(a&&a.id==='e-parametres')ouvrirParametres();};
    z.querySelector('#po-valider').onclick=valider;
    z.querySelector('#po-saisie').addEventListener('keydown',e=>{if(e.key==='Enter')valider()});
    return false;
  }
};

/* ---------- Leçons ---------- */
const _plOuvrirLecon=ouvrirLecon;
ouvrirLecon=function(id,ram=null,retour=null){if(!PLUS.peut(id,ram))return PLUS.offre(ram?'ram':'lecon');return _plOuvrirLecon(id,ram,retour)};
const _plRappelsDe=rappelsDe;
rappelsDe=function(id,ram,neuf){return PLUS.actif()?_plRappelsDe(id,ram,neuf):[]};
// Leçon du jour : sans Darsi Plus, la prochaine leçon gratuite
const _plProchaine=prochaineLecon;
prochaineLecon=function(){return PLUS.actif()?_plProchaine():(ORDRE.find(id=>!fait(id)&&PLUS.libre(id))||null)};
const _plAccueil=dessinerAccueil;
dessinerAccueil=function(){_plAccueil();
  if(PLUS.actif()||prochaineLecon()||!_plProchaine())return;
  const c=document.querySelector('#e-accueil .jour-court');if(!c)return;
  c.classList.add('plus-carte');c.onclick=()=>PLUS.offre('fin');
  c.innerHTML=`<div class="pastille grande">${ic('cadenas','lg')}</div><div class="milieu"><div class="surtitre">${esc(t('pl_titre'))}</div><b>${esc(t('pl_finT'))}</b><div class="petit">${esc(t('pl_fin'))}</div></div><span class="jouer">${ic('droite')}</span>`;
};
const PL_CADENAS=()=>`<span class="pl-cad" aria-hidden="true">${ic('cadenas','sm')}</span>`;
const _plChemin=ouvrirChemin;
ouvrirChemin=function(){_plChemin();if(PLUS.actif())return;
  const ORD=[...ORDRE.filter(connu),...ORDRE.filter(id=>!connu(id))];
  document.querySelectorAll('#e-parcours .ch-etape').forEach((b,i)=>{const id=ORD[i];if(!id||PLUS.libre(id)||b.classList.contains('courante'))return;
    b.classList.add('pl-verrou');if(!connu(id))b.innerHTML=ic('cadenas','sm');b.disabled=false;b.onclick=()=>PLUS.offre('lecon')});
};
const _plTheme=ouvrirTheme;
ouvrirTheme=function(k){_plTheme(k);if(PLUS.actif())return;
  const arr=parTheme(k);
  document.querySelectorAll('#e-theme .ligne-lecon').forEach((b,i)=>{const l=arr[i];if(!l||PLUS.libre(l.id))return;
    b.classList.remove('verrou');b.classList.add('pl-verrou');b.onclick=()=>PLUS.offre('lecon');
    if(!connu(l.id)){const n=b.querySelector('.num');if(n)n.innerHTML=ic('cadenas','sm')}
    if(!b.querySelector('.pl-badge'))b.insertAdjacentHTML('beforeend',`<span class="pl-badge">Plus</span>`)});
};

/* ---------- Ramadan : 3 premiers jours gratuits ---------- */
const _plRamadan=ouvrirRamadan;
ouvrirRamadan=function(){_plRamadan();if(PLUS.actif())return;
  document.querySelectorAll('#grille .case').forEach((b,i)=>{const n=i+1;if(n<=PLUS_RAM_LIBRES||(n<30&&PLUS.libre(PROG_RAMADAN[n-1])))return;
    b.classList.add('pl-verrou');if(n===30)b.onclick=()=>PLUS.offre('ram')});
};
const _plSemaine=ouvrirSemaine;ouvrirSemaine=function(w){return PLUS.actif()?_plSemaine(w):PLUS.offre('ram')};
const _plFinale=ouvrirRevisionFinale;ouvrirRevisionFinale=function(){return PLUS.actif()?_plFinale():PLUS.offre('ram')};

/* ---------- Famille : créer = Darsi Plus ; rejoindre le groupe d'un proche = gratuit ---------- */
const _plGlForm=glFormulaire;
glFormulaire=function(mode){
  if(mode==='creer'&&!PLUS.actif())return PLUS.offre('famille');
  _plGlForm(mode);
  if(mode==='choix'&&!PLUS.actif()){const b=$('gl-creer');if(b&&!b.querySelector('.pl-badge'))b.insertAdjacentHTML('beforeend',`<span class="pl-badge">Plus</span>`)}
};

/* ---------- Couleurs ---------- */
const _plChoisirTheme=choisirTheme;
choisirTheme=function(k){if(!PLUS.couleurLibre(k))return PLUS.offre('couleurs');return _plChoisirTheme(k)};

/* ---------- Paramètres : carte Darsi Plus + cadenas sur les couleurs ---------- */
const _plParam=ouvrirParametres;
ouvrirParametres=function(section){_plParam(section);
  const a=PLUS.actif(),carte=`<div class="carte pl-param ${a?'ok':''}" id="p-plus"><img src="pwa/logo-darsi-plus.png" alt="${t('pl_titre')}" class="pl-param-logo">
    ${a?`<p><b>${esc(t('pl_actif'))}</b><br><span class="petit">${esc(t('pl_actifT'))}</span></p>`
       :`<p class="petit">${esc(t('pl_sous'))}</p><button class="btn" onclick="PLUS.offre(null)">${esc(t('pl_voir'))}</button>`}</div>`;
  const prof=document.querySelector('#e-parametres .carte');if(prof)prof.insertAdjacentHTML('afterend',carte);
  if(!a)document.querySelectorAll('#choix-theme button').forEach(b=>{if(!PLUS.couleurLibre(b.dataset.th)&&!b.querySelector('.pl-cad')){b.classList.add('pl-verrou');b.querySelector('.th-rond').insertAdjacentHTML('beforeend',PL_CADENAS())}});
};

// L'accueil a déjà été dessiné par app.js : on le redessine avec les règles Darsi Plus
if($('e-accueil').classList.contains('actif'))dessinerAccueil();

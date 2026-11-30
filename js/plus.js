/* Darsi Plus (2026-11-30, modèle revu le même jour à la demande de l'utilisateur : « pas payante dès le début »).
   GRATUIT : les 41 leçons de départ (LECONS_GRATUITES, liste figée), le défi Ramadan entier, les rappels dans le quiz,
   Découvrir, invocations/adhkar, Qibla, lune, rejoindre le groupe de famille d'un proche.
   DARSI PLUS (achat unique, gardé à vie et restaurable même si le prix augmente) : créer un groupe de famille,
   les 10 couleurs, les 6 miniatures, et toutes les leçons ajoutées APRÈS le lancement.
   Chargé après app.js, groupes.js et reglages.js : il enveloppe leurs fonctions sans les modifier.
   Web : déblocage par code (liste privée dans outils/codes_darsi_plus.txt, ici seulement leurs empreintes SHA-256).
   Un verrou sur une web app reste contournable ; le vrai verrou viendra de l'achat intégré des stores. */
'use strict';
const PLUS_CLE='darsi-plus',PLUS_PRIX={fr:'9,99 €',en:'€9.99',ar:'9,99 €',id:'€9,99',tr:'9,99 €',de:'9,99 €',nl:'€ 9,99',es:'9,99 €',it:'9,99 €'};
const PLUS_EMPREINTES=['4caf77b74b07611adaa1092abe167a8254e053012a74c25694d254dc4e9519dd','0204623eca96247cb9d5c0a088c6dda87a0649d9242dd654891f2e83f42d63f0','11be88f2a9382d62879fc19c025d3bb3dcb481270f9c05975a4f3df0b390bcd1','b7a71babecc440b247c5043d0e5960e314f1f41b55cee40f8bec97717338561c','c621be08aefdf07a68d137abdb3a8e0ddcd7e3227e239a8e65a52d2a53aa54be'];
const PLUS_COULEURS=['auto','sable','figue','sablefigue'];   // couleurs gratuites
const PLUS_MINIS=['figue'];                        // miniature gratuite
// Les 41 leçons du lancement restent gratuites pour toujours. Une leçon ajoutée plus tard (absente d'ici) = Darsi Plus.
const LECONS_GRATUITES=new Set(['r-bienvenue','r-jeuner','r-rompt','r-suhur','r-merites','r-nuits','r-qadr','r-aid','p-piliers','p-shahada','p-priere','p-ablutions','p-zakat','p-hajj','c-coran','c-sourates','c-ikhlas','pr-adam','pr-ibrahim','pr-yunus','pr-musa','pr-isa','pr-muhammad','pr-livres','h-khadija','h-hegire','h-badr','h-fath','h-califes','f-iman','f-tawhid','f-anges','f-dernier','m-parents','m-parole','m-autres','m-colere','a-gagner','a-riba','a-depenser','a-commerce']);

/* Textes : ordre des clés ci-dessous */
const PLUS_K=['titre','sous','lecon','miniature','famille','couleurs','fin','l1','l2','l3','l4','l5','l6','acheter','bientot','code','codeLab','valider','faux','merci','plustard','voir','actif','actifT','finT'];
const PLUS_TXT={
fr:['Darsi Plus','Darsi est gratuite. Darsi Plus, c\'est un petit plus pour ceux qui veulent aller plus loin et soutenir l\'appli.','Cette nouvelle leçon fait partie de Darsi Plus.','Cette miniature fait partie de Darsi Plus.','Créer un groupe de famille fait partie de Darsi Plus. Rejoindre le groupe d\'un proche reste gratuit.','Cette couleur fait partie de Darsi Plus.','Vous avez fait toutes les leçons gratuites. Les nouveautés vous attendent.','Toutes les nouvelles leçons et les sujets à venir','Créer votre groupe et le quiz de la famille','Les 10 couleurs de l\'appli','Les 6 miniatures de l\'icône','Acheté une fois, gardé à vie : votre prix ne change jamais','Vous soutenez une petite équipe et une science utile','Débloquer Darsi Plus · {p}','L\'achat sera possible dans l\'appli dès sa sortie dans les stores.','J\'ai un code','Code Darsi Plus','Valider','Ce code n\'est pas reconnu.','Darsi Plus est débloquée. Merci pour votre soutien !','Plus tard','Découvrir Darsi Plus','Darsi Plus est active','Merci de soutenir Darsi.','Toute la suite est dans Darsi Plus'],
en:['Darsi Plus','Darsi is free. Darsi Plus is a little extra for those who want to go further and support the app.','This new lesson is part of Darsi Plus.','This icon is part of Darsi Plus.','Creating a family group is part of Darsi Plus. Joining a relative\'s group stays free.','This colour is part of Darsi Plus.','You have done all the free lessons. New content is waiting for you.','All new lessons and topics to come','Create your group and the family quiz','All 10 app colours','All 6 app icons','Bought once, kept for life: your price never changes','You support a small team and beneficial knowledge','Unlock Darsi Plus · {p}','Purchase will be available in the app when it launches in the stores.','I have a code','Darsi Plus code','Confirm','This code is not recognised.','Darsi Plus is unlocked. Thank you for your support!','Later','Discover Darsi Plus','Darsi Plus is active','Thank you for supporting Darsi.','Everything else is in Darsi Plus'],
ar:['درسي بلس','درسي مجاني. درسي بلس إضافة صغيرة لمن يريد التعمق ودعم التطبيق.','هذا الدرس الجديد جزء من درسي بلس.','هذه الأيقونة جزء من درسي بلس.','إنشاء مجموعة عائلية جزء من درسي بلس. الانضمام إلى مجموعة أحد الأقارب يبقى مجانيًا.','هذا اللون جزء من درسي بلس.','أنهيت كل الدروس المجانية. الجديد في انتظارك.','كل الدروس الجديدة والمواضيع القادمة','إنشاء مجموعتك واختبار العائلة','ألوان التطبيق العشرة','أيقونات التطبيق الست','تشتريه مرة وتحتفظ به مدى الحياة: سعرك لا يتغير أبدًا','تدعم فريقًا صغيرًا وعلمًا نافعًا','افتح درسي بلس · {p}','سيكون الشراء متاحًا في التطبيق عند صدوره في المتاجر.','لدي رمز','رمز درسي بلس','تأكيد','هذا الرمز غير معروف.','تم فتح درسي بلس. شكرًا لدعمك!','لاحقًا','اكتشف درسي بلس','درسي بلس مفعّل','شكرًا لدعمك درسي.','كل البقية في درسي بلس'],
id:['Darsi Plus','Darsi gratis. Darsi Plus adalah tambahan kecil bagi yang ingin lebih jauh dan mendukung aplikasi.','Pelajaran baru ini bagian dari Darsi Plus.','Ikon ini bagian dari Darsi Plus.','Membuat grup keluarga adalah bagian dari Darsi Plus. Bergabung ke grup kerabat tetap gratis.','Warna ini bagian dari Darsi Plus.','Kamu sudah menyelesaikan semua pelajaran gratis. Hal baru menantimu.','Semua pelajaran baru dan topik mendatang','Membuat grupmu dan kuis keluarga','10 warna aplikasi','6 ikon aplikasi','Beli sekali, milikmu seumur hidup: harganya tak pernah berubah','Kamu mendukung tim kecil dan ilmu yang bermanfaat','Buka Darsi Plus · {p}','Pembelian akan tersedia di aplikasi saat rilis di toko aplikasi.','Saya punya kode','Kode Darsi Plus','Konfirmasi','Kode ini tidak dikenali.','Darsi Plus sudah terbuka. Terima kasih atas dukunganmu!','Nanti','Kenali Darsi Plus','Darsi Plus aktif','Terima kasih telah mendukung Darsi.','Semua selanjutnya ada di Darsi Plus'],
tr:['Darsi Plus','Darsi ücretsiz. Darsi Plus, daha ileri gitmek ve uygulamayı desteklemek isteyenler için küçük bir ekstra.','Bu yeni ders Darsi Plus\'a dahildir.','Bu simge Darsi Plus\'a dahildir.','Aile grubu kurmak Darsi Plus\'a dahildir. Bir yakının grubuna katılmak ücretsiz kalır.','Bu renk Darsi Plus\'a dahildir.','Tüm ücretsiz dersleri bitirdin. Yenilikler seni bekliyor.','Tüm yeni dersler ve gelecek konular','Grubunu ve aile testini kurmak','Uygulamanın 10 rengi','Uygulamanın 6 simgesi','Bir kez al, ömür boyu senin: fiyatın hiç değişmez','Küçük bir ekibi ve faydalı ilmi destekliyorsun','Darsi Plus\'ı aç · {p}','Satın alma, uygulama mağazalarda çıktığında uygulamada mümkün olacak.','Kodum var','Darsi Plus kodu','Onayla','Bu kod tanınmadı.','Darsi Plus açıldı. Desteğin için teşekkürler!','Sonra','Darsi Plus\'ı keşfet','Darsi Plus etkin','Darsi\'yi desteklediğin için teşekkürler.','Devamın tamamı Darsi Plus\'ta'],
de:['Darsi Plus','Darsi ist kostenlos. Darsi Plus ist ein kleines Extra für alle, die weitergehen und die App unterstützen möchten.','Diese neue Lektion gehört zu Darsi Plus.','Dieses Symbol gehört zu Darsi Plus.','Eine Familiengruppe zu erstellen gehört zu Darsi Plus. Der Gruppe eines Angehörigen beizutreten bleibt kostenlos.','Diese Farbe gehört zu Darsi Plus.','Du hast alle kostenlosen Lektionen geschafft. Neues wartet auf dich.','Alle neuen Lektionen und kommenden Themen','Deine Gruppe und das Familienquiz erstellen','Alle 10 Farben der App','Alle 6 App-Symbole','Einmal gekauft, für immer behalten: dein Preis ändert sich nie','Du unterstützt ein kleines Team und nützliches Wissen','Darsi Plus freischalten · {p}','Der Kauf ist in der App möglich, sobald sie in den Stores erscheint.','Ich habe einen Code','Darsi-Plus-Code','Bestätigen','Dieser Code wird nicht erkannt.','Darsi Plus ist freigeschaltet. Danke für deine Unterstützung!','Später','Darsi Plus entdecken','Darsi Plus ist aktiv','Danke, dass du Darsi unterstützt.','Alles Weitere gibt es in Darsi Plus'],
nl:['Darsi Plus','Darsi is gratis. Darsi Plus is een kleine extra voor wie verder wil gaan en de app wil steunen.','Deze nieuwe les hoort bij Darsi Plus.','Dit pictogram hoort bij Darsi Plus.','Een familiegroep maken hoort bij Darsi Plus. Lid worden van de groep van een familielid blijft gratis.','Deze kleur hoort bij Darsi Plus.','Je hebt alle gratis lessen gedaan. Nieuwe lessen wachten op je.','Alle nieuwe lessen en komende onderwerpen','Je groep en de familiequiz maken','Alle 10 kleuren van de app','Alle 6 app-pictogrammen','Eén keer gekocht, voor altijd van jou: je prijs verandert nooit','Je steunt een klein team en nuttige kennis','Darsi Plus ontgrendelen · {p}','Kopen kan in de app zodra die in de stores verschijnt.','Ik heb een code','Darsi Plus-code','Bevestigen','Deze code wordt niet herkend.','Darsi Plus is ontgrendeld. Bedankt voor je steun!','Later','Ontdek Darsi Plus','Darsi Plus is actief','Bedankt dat je Darsi steunt.','Al de rest zit in Darsi Plus'],
es:['Darsi Plus','Darsi es gratis. Darsi Plus es un pequeño extra para quien quiere ir más lejos y apoyar la app.','Esta nueva lección forma parte de Darsi Plus.','Este icono forma parte de Darsi Plus.','Crear un grupo familiar forma parte de Darsi Plus. Unirse al grupo de un familiar sigue siendo gratis.','Este color forma parte de Darsi Plus.','Has hecho todas las lecciones gratuitas. Las novedades te esperan.','Todas las nuevas lecciones y temas que vendrán','Crear tu grupo y el quiz familiar','Los 10 colores de la app','Los 6 iconos de la app','Comprado una vez, tuyo para siempre: tu precio nunca cambia','Apoyas a un pequeño equipo y un saber útil','Desbloquear Darsi Plus · {p}','La compra estará disponible en la app cuando salga en las tiendas.','Tengo un código','Código Darsi Plus','Confirmar','Este código no se reconoce.','Darsi Plus está desbloqueada. ¡Gracias por tu apoyo!','Más tarde','Descubrir Darsi Plus','Darsi Plus está activa','Gracias por apoyar Darsi.','Todo lo demás está en Darsi Plus'],
it:['Darsi Plus','Darsi è gratuita. Darsi Plus è un piccolo extra per chi vuole andare oltre e sostenere l\'app.','Questa nuova lezione fa parte di Darsi Plus.','Questa icona fa parte di Darsi Plus.','Creare un gruppo di famiglia fa parte di Darsi Plus. Entrare nel gruppo di un parente resta gratis.','Questo colore fa parte di Darsi Plus.','Hai fatto tutte le lezioni gratuite. Le novità ti aspettano.','Tutte le nuove lezioni e gli argomenti in arrivo','Creare il tuo gruppo e il quiz di famiglia','I 10 colori dell\'app','Le 6 icone dell\'app','Comprato una volta, tuo per sempre: il prezzo non cambia mai','Sostieni una piccola squadra e un sapere utile','Sblocca Darsi Plus · {p}','L\'acquisto sarà disponibile nell\'app all\'uscita negli store.','Ho un codice','Codice Darsi Plus','Conferma','Questo codice non è riconosciuto.','Darsi Plus è sbloccata. Grazie per il tuo sostegno!','Più tardi','Scopri Darsi Plus','Darsi Plus è attiva','Grazie per sostenere Darsi.','Tutto il resto è in Darsi Plus']};
for(const l in PLUS_TXT)if(I18N[l])PLUS_K.forEach((k,i)=>{I18N[l]['pl_'+k]=PLUS_TXT[l][i]});

const PLUS={
  actif(){if(DEMO)return true;try{return localStorage.getItem(PLUS_CLE)==='1'}catch(e){return false}},
  libre(id){return LECONS_GRATUITES.has(id)},
  peut(id){return this.actif()||this.libre(id)},
  miniLibre(k){return this.actif()||PLUS_MINIS.includes(k)},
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
    const L=[['livre',t('pl_l1')],['famille',t('pl_l2')],['etoile',t('pl_l3')],['grille',t('pl_l4')],['cle',t('pl_l5')],['coeur',t('pl_l6')]];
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
ouvrirLecon=function(id,ram=null,retour=null){if(!PLUS.peut(id))return PLUS.offre('lecon');return _plOuvrirLecon(id,ram,retour)};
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

/* ---------- Miniatures ---------- */
const _plChoisirIcone=choisirIcone;
choisirIcone=function(k){if(!PLUS.miniLibre(k))return PLUS.offre('miniature');return _plChoisirIcone(k)};

/* ---------- Paramètres : carte Darsi Plus + cadenas sur les couleurs ---------- */
const _plParam=ouvrirParametres;
ouvrirParametres=function(section){_plParam(section);
  const a=PLUS.actif(),carte=`<div class="carte pl-param ${a?'ok':''}" id="p-plus"><img src="pwa/logo-darsi-plus.png" alt="${t('pl_titre')}" class="pl-param-logo">
    ${a?`<p><b>${esc(t('pl_actif'))}</b><br><span class="petit">${esc(t('pl_actifT'))}</span></p>`
       :`<p class="petit">${esc(t('pl_sous'))}</p><button class="btn" onclick="PLUS.offre(null)">${esc(t('pl_voir'))}</button>`}</div>`;
  const prof=document.querySelector('#e-parametres .carte');if(prof)prof.insertAdjacentHTML('afterend',carte);
  if(!a)document.querySelectorAll('#choix-theme button').forEach(b=>{if(!PLUS.couleurLibre(b.dataset.th)&&!b.querySelector('.pl-cad')){b.classList.add('pl-verrou');b.querySelector('.th-rond').insertAdjacentHTML('beforeend',PL_CADENAS())}});
  if(!a)document.querySelectorAll('#choix-icone button').forEach(b=>{if(!PLUS.miniLibre(b.dataset.ic)&&!b.querySelector('.pl-cad')){b.classList.add('pl-verrou');b.style.position='relative';b.insertAdjacentHTML('beforeend',PL_CADENAS())}});
};

// L'accueil a déjà été dessiné par app.js : on le redessine avec les règles Darsi Plus
if($('e-accueil').classList.contains('actif'))dessinerAccueil();

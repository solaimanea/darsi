/* Nour — structure commune à toutes les langues (ne contient aucun texte affiché). */
'use strict';

// Nom de l'application : à changer ici seulement
const NOM_APP='Darsi';

// Débuts du Ramadan : estimations astronomiques, à confirmer chaque année selon le croissant
const RAMADANS=[{an:1448,debut:'2027-02-08'},{an:1449,debut:'2028-01-28'},{an:1450,debut:'2029-01-16'}];

const LANGUES=[
  {code:'fr',nom:'Français'},{code:'ar',nom:'العربية',rtl:true},{code:'en',nom:'English'},
  {code:'id',nom:'Bahasa Indonesia'},{code:'ms',nom:'Bahasa Melayu'},{code:'tr',nom:'Türkçe'},{code:'de',nom:'Deutsch'},
  {code:'nl',nom:'Nederlands'},{code:'es',nom:'Español'},{code:'it',nom:'Italiano'},
  // 2026-12-07 : 6 nouvelles langues
  {code:'ur',nom:'اردو',rtl:true},{code:'bn',nom:'বাংলা'},{code:'fa',nom:'فارسی',rtl:true},{code:'ru',nom:'Русский'},{code:'ha',nom:'Hausa'},{code:'sw',nom:'Kiswahili'}
];

// Thèmes : clé → icône
const CATS={foi:'foi',piliers:'mosquee',coran:'livre',prophetes:'etoile8',histoire:'parchemin',comportement:'coeur',argent:'piece',ramadan:'lune',noms:'etoile',sourates:'plume'};   // 2026-11-24 : foi et comportement ajoutés ; le Ramadan n'est plus en tête

// Leçons : identifiant + thème, dans l'ordre du parcours de chaque thème
const LECONS=[
  ['r-bienvenue','ramadan'],['r-jeuner','ramadan'],['r-rompt','ramadan'],['r-suhur','ramadan'],
  ['r-merites','ramadan'],['r-nuits','ramadan'],['r-qadr','ramadan'],['r-aid','ramadan'],
  ['p-piliers','piliers'],['p-shahada','piliers'],['p-priere','piliers'],['p-ablutions','piliers'],['p-zakat','piliers'],['p-hajj','piliers'],
  ['c-coran','coran'],['c-sourates','coran'],['c-ikhlas','coran'],
  ['pr-adam','prophetes'],['pr-ibrahim','prophetes'],['pr-yunus','prophetes'],['pr-musa','prophetes'],
  ['pr-isa','prophetes'],['pr-muhammad','prophetes'],['pr-livres','prophetes'],
  ['h-khadija','histoire'],['h-hegire','histoire'],['h-badr','histoire'],['h-fath','histoire'],['h-califes','histoire'],
  ['f-iman','foi'],['f-tawhid','foi'],['f-anges','foi'],['f-dernier','foi'],
  ['m-parents','comportement'],['m-parole','comportement'],['m-autres','comportement'],['m-colere','comportement'],
  ['a-gagner','argent'],['a-riba','argent'],['a-depenser','argent'],['a-commerce','argent'],
  // Darsi Plus (2026-12-02) : premiers sujets ajoutés après les 41 leçons de départ
  ['n-intro','noms'],['n-rahma','noms'],['n-pardon','noms'],['n-unique','noms'],
  ['q-asr','sourates'],['q-fil','sourates'],['q-kawthar','sourates'],['q-falaq','sourates'],
  // 2026-12-15 : 5 leçons ajoutées (thèmes les plus courts)
  ['f-qadar','foi'],['c-revelation','coran'],['c-fatiha','coran'],['m-verite','comportement'],['m-voisin','comportement']
].map(([id,cat])=>({id,cat}));

// Ordre de la « leçon du jour » toute l'année (thèmes alternés, ordre interne respecté)
const ORDRE=['f-iman','p-piliers','m-parents','c-coran','pr-adam','f-tawhid','h-khadija','p-shahada','m-parole','a-gagner','r-bienvenue',
  'pr-ibrahim','f-anges','h-hegire','p-priere','m-autres','c-sourates','r-jeuner','pr-yunus','f-dernier','h-badr','p-ablutions','m-colere','a-riba',
  'r-rompt','pr-musa','c-ikhlas','h-fath','r-suhur','p-zakat','r-merites','a-depenser','pr-isa','h-califes','p-hajj','r-nuits','pr-muhammad','a-commerce','r-qadr','pr-livres','r-aid','n-intro','q-asr','n-rahma','q-fil','n-pardon','q-kawthar','n-unique','q-falaq','f-qadar','c-revelation','m-verite','c-fatiha','m-voisin'];   // 2026-11-24 : la foi d'abord, le Ramadan n'ouvre plus le parcours

// Programme des 29 premiers jours du Ramadan (jour 30 = Grand Quiz)
const PROG_RAMADAN=['r-bienvenue','r-jeuner','r-rompt','r-suhur','r-merites','p-piliers','p-shahada','p-priere','p-ablutions',
  'c-coran','c-sourates','c-ikhlas','pr-adam','pr-ibrahim','pr-yunus','pr-musa','h-badr','pr-isa','pr-muhammad',
  'r-nuits','r-qadr','h-khadija','h-hegire','p-zakat','p-hajj','h-fath','pr-livres','h-califes','r-aid'];

// Hadiths : références (recueil, numéro officiel). Le premier sert pour le texte affiché.
// Numérotation : Bukhari (Fath al-Bârî), Muslim (Fuad ʿAbd al-Bâqî), Abû Dâwûd et Tirmidhî (numérotation courante).
const HADITHS_REFS={
  // 2026-12-15 : leçons f-qadar, c-revelation, c-fatiha, m-verite, m-voisin
  qadar_ecrit:[['muslim',2653]], qadar_agir:[['bukhari',6605],['muslim',2647]], croyant_fort:[['muslim',2664]], croyant_affaire:[['muslim',2999]], jibril_ramadan:[['bukhari',6]], fatiha_mere:[['bukhari',4704]], fatiha_grande:[['bukhari',4474]], fatiha_rakaat:[['bukhari',776]], fatiha_partage:[['muslim',395]], hypocrite:[['bukhari',33],['muslim',59]], voisin_securite:[['bukhari',6016],['muslim',46]], voisin_cadeau:[['bukhari',6017]], voisin_porte:[['bukhari',6020]],
  piliers:[['bukhari',8],['muslim',16]], croissant:[['bukhari',1909],['muslim',1081]], cinq:[['bukhari',349],['muslim',162]],
  enfants:[['bukhari',1960]], regles:[['muslim',335]], coucher:[['bukhari',1954],['muslim',1100]], oubli:[['bukhari',1933],['muslim',1155]],
  suhur:[['bukhari',1923],['muslim',1095]], dattes:[['abudawud',2356],['tirmidhi',696]], hater:[['bukhari',1957],['muslim',1098]],
  hira:[['bukhari',3]], qadr:[['bukhari',2017]], pardon:[['bukhari',38],['muslim',760]], fitr:[['bukhari',1503],['muslim',984]],
  fitr_but:[['abudawud',1609]], fatiha:[['bukhari',756],['muslim',394]], adhan:[['abudawud',499]],
  qiyam:[['bukhari',37],['muslim',759]], dixnuits:[['bukhari',2024],['muslim',1174]], itikaf:[['bukhari',2026],['muslim',1172]],
  tarawih:[['bukhari',2012],['muslim',761]], aid_dattes:[['bukhari',953]], shawwal:[['muslim',1164]], afw:[['tirmidhi',3513]],
  ikhlas:[['bukhari',5013]], kursi:[['muslim',810]], wudu:[['bukhari',135],['muslim',225]], hajj_une:[['muslim',1337]],
  hajj_pardon:[['bukhari',1521],['muslim',1350]], arafa:[['abudawud',1949],['tirmidhi',889]], jibril:[['muslim',8]],
  vie:[['bukhari',3902]], idoles:[['bukhari',4287],['muslim',1781]], compilation:[['bukhari',4986]], copies:[['bukhari',4987]],
  arafa_achoura:[['muslim',1162]], tasua:[['muslim',1134]], tachriq:[['muslim',1141]], dix_dhulhijja:[['bukhari',969]],
  aid_interdit:[['bukhari',1990]], blancs:[['tirmidhi',761]], lundi_jeudi:[['tirmidhi',747]],
  // Invocations
  inv_manger:[['bukhari',5376]], inv_oubli_manger:[['abudawud',3767]], inv_apres_repas:[['abudawud',4023]], inv_apres_repas2:[['bukhari',5458]], inv_sommeil:[['bukhari',6324]],
  inv_toilettes:[['bukhari',142],['muslim',375]], inv_sortir:[['abudawud',5095]], inv_mosquee:[['muslim',713]], inv_wudu:[['muslim',234]],
  inv_eternuement:[['bukhari',6224]], inv_toilettes_sortie:[['abudawud',30],['tirmidhi',7]], inv_maison:[['muslim',2018]], inv_maison_salam:[['bukhari',4793]], inv_pluie:[['bukhari',1032]], inv_rupture:[['abudawud',2357]], inv_istighfar:[['bukhari',6306]],
  inv_detresse:[['bukhari',6346]], inv_tasbih:[['bukhari',6405]],
  dh_priere:[['muslim',597]], dh_quatre:[['muslim',2695]], dh_tahlil:[['bukhari',3293],['muslim',2691]], dh_matinsoir:[['muslim',2692]], dh_istighfar:[['bukhari',6307]], dh_istighfar100:[['muslim',2702]],
  dh_hawla:[['bukhari',6384]], dh_deux:[['bukhari',6406]], dh_salat:[['bukhari',3370]], dh_salat10:[['muslim',408]], dh_coucher:[['bukhari',3113]], dh_nuit:[['abudawud',5088]],
  dh_quls:[['abudawud',5082]], dh_mulk:[['muslim',2723]], dh_bika:[['abudawud',5068]], dh_bika_soir:[['ibnmajah',3868]], dh_afwa:[['ibnmajah',3871]], dh_ghayb:[['abudawud',5067]], dh_afini:[['abudawud',5090]], dh_adada:[['muslim',2726]], dh_tahlil1:[['abudawud',5077]], dh_kalimat:[['muslim',2709],['tirmidhi',3604]],
  dh_salam:[['muslim',591]], dh_salam_ya:[['abudawud',1512]], dh_mani:[['bukhari',844]], dh_aini:[['abudawud',1522]], dh_quls_priere:[['abudawud',1523]], dh_ilm:[['ibnmajah',925]], dh_raditu:[['abudawud',1529]],
  dh_kursi:[['bukhari',2311]], dh_kursi_priere:[['nasaikubra',9848]], dh_kursi_jour:[['nasaikubra',10730],['ibnhibban',784]], dh_quls_nuit:[['bukhari',5017]], dh_baqara:[['bukhari',5009]], dh_janbi:[['bukhari',6320]], dh_qini:[['abudawud',5045]], dh_kafirun:[['abudawud',5055]], dh_aslamtu:[['bukhari',6313]],
  inv_yunus:[['tirmidhi',3505]],
  // Rappels « pourquoi j'apprends » (fil Découvrir, chemin, fin de quiz)
  sav_chemin:[['muslim',2699]], sav_trois:[['muslim',1631]], sav_fiqh:[['bukhari',71],['muslim',1037]], sav_coran:[['bukhari',5027]],
  sav_indiquer:[['muslim',1893]], sav_appeler:[['muslim',2674]],
  // Foi & comportement (2026-11-24)
  noms99:[['bukhari',2736],['muslim',2677]], anges_lumiere:[['muslim',2996]], mere:[['bukhari',5971],['muslim',2548]],
  parler_bien:[['muslim',47],['bukhari',6018]], verite:[['bukhari',6094],['muslim',2607]], ghiba:[['muslim',2589]],
  voisin:[['muslim',2624],['bukhari',6014]], frere_aime:[['bukhari',13],['muslim',45]], sourire:[['tirmidhi',1956]],
  misericorde:[['abudawud',4941],['tirmidhi',1924]], caractere:[['tirmidhi',1162],['abudawud',4682]],
  colere:[['bukhari',6116]], fort:[['bukhari',6114],['muslim',2609]], intention:[['bukhari',1],['muslim',1907]],
  // Argent & halal (2026-11-30)
  travail_mains:[['bukhari',2072]], corde:[['bukhari',1471]], tayyib:[['muslim',1015]], biens_question:[['tirmidhi',2417]],
  riba_maudits:[['muslim',1598]], sept_peches:[['bukhari',2766],['muslim',89]], aumone_diminue:[['muslim',2588]], deux_anges:[['bukhari',1442],['muslim',1010]],
  bouchee:[['bukhari',56]], tromper:[['muslim',102]], vente_verite:[['bukhari',2079],['muslim',1532]], facile_vente:[['bukhari',2076]], dette_martyr:[['muslim',1886]],
  // Noms d'Allah & courtes sourates (2026-12-02)
  rahma100:[['bukhari',6000],['muslim',2752]], repentants:[['muslim',2749]], kawthar:[['muslim',400]], nasr:[['bukhari',4970]], muawwidhatan:[['muslim',814]]
};
const RECUEILS={bukhari:'Sahih al-Bukhari',muslim:'Sahih Muslim',abudawud:'Sunan Abî Dâwûd',tirmidhi:'Sunan at-Tirmidhî',ibnmajah:'Sunan Ibn Mâjah',nasaikubra:'As-Sunan al-Kubrâ (an-Nasâ\'î)',ibnhibban:'Sahîh Ibn Hibbân'};

/* Semaines du défi Ramadan : révision + quiz chaque fin de semaine (jours 1-7, 8-14, 15-21, 22-28) */
const SEMAINES_RAM=[[1,7],[8,14],[15,21],[22,28]];

/* Calendrier : dates hégiriennes {m: mois, j: jour, d: durée en jours}. Calculées selon Umm al-Qura.
   type : jeune (jeûne recommandé), fete, interdit (jeûne interdit), periode (période bénie), repere.
   src : clés de sources ('h:nom' = HADITHS_REFS, 'q:S:V' = verset), comme dans les leçons. */
const FETES=[
  {id:'nouvelAn',m:1,j:1,d:1,type:'repere',ic:'lune'},
  {id:'tasua',m:1,j:9,d:1,type:'jeune',ic:'etoile',src:['h:tasua']},
  {id:'achoura',m:1,j:10,d:1,type:'jeune',ic:'etoile',src:['h:arafa_achoura']},
  {id:'ramadan',m:9,j:1,d:30,type:'periode',ic:'lanterne',src:['q:2:185']},
  {id:'dixNuits',m:9,j:21,d:10,type:'periode',ic:'etoile8',src:['h:qadr']},
  {id:'aidFitr',m:10,j:1,d:1,type:'fete',ic:'trophee',src:['h:aid_interdit']},
  {id:'sixChawwal',m:10,j:2,d:29,type:'jeune',ic:'etoile',src:['h:shawwal']},
  {id:'dixDhulHijja',m:12,j:1,d:10,type:'periode',ic:'etoile8',src:['h:dix_dhulhijja']},
  {id:'tarwiya',m:12,j:8,d:1,type:'repere',ic:'mosquee'},
  {id:'arafa',m:12,j:9,d:1,type:'jeune',ic:'mosquee',src:['h:arafa_achoura']},
  {id:'aidAdha',m:12,j:10,d:1,type:'fete',ic:'trophee',src:['h:aid_interdit']},
  {id:'tachriq',m:12,j:11,d:3,type:'interdit',ic:'cadenas',src:['h:tachriq']},
  // Jours blancs : 13, 14 et 15 de chaque mois, sauf Ramadan (déjà jeûné) et Dhul-Hijja (le 13 est un jour de Tashrîq)
  ...[1,2,3,4,5,6,7,8,10,11].map(m=>({id:'blancs',m,j:13,d:3,type:'jeune',ic:'lune',src:['h:blancs']}))
];
const FETES_SEMAINE=[{id:'lundiJeudi',ic:'etoile',src:['h:lundi_jeudi']},{id:'jumua',ic:'mosquee',src:['q:62:9']}];

// Documents d'information traduits : contenu/legal-<langue>.js remplit DOCS_LG.<langue> (le français est dans DOCS)
const DOCS_LG={};

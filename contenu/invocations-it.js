/* {APP} — invocazioni (italiano, tradotto dal francese).
   Hadith: il testo arabo è copiato parola per parola dalla fonte citata (verificato da outils/verifier.js).
   «sens» = traduzione del senso da parte del team, da far rileggere. */
'use strict';
CONTENU.it.invocations=[
{cat:'quotidien',liste:[
 {id:'reveil',titre:"Al risveglio",ar:"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ",
  ph:"Al-ḥamdu lillâhi lladhî aḥyânâ baʿda mâ amâtanâ, wa ilayhi n-nushûr.",
  sens:"Lode ad Allah che ci ha ridato la vita dopo averci fatto morire, ed è verso di Lui la resurrezione.",src:['h:inv_sommeil']},
 {id:'sommeil',titre:"Prima di dormire",ar:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
  ph:"Bismika llâhumma amûtu wa aḥyâ.",sens:"È nel Tuo nome, o Allah, che muoio e che vivo.",src:['h:inv_sommeil']},
 {id:'manger',titre:"Prima di mangiare",ar:"بِسْمِ اللَّهِ",ph:"Bismillâh.",sens:"Nel nome di Allah.",
  note:"Il Profeta ﷺ disse a un bambino: «Menziona il nome di Allah, mangia con la mano destra e mangia da ciò che hai davanti.»",src:['h:inv_manger','h:inv_oubli_manger']},
 {id:'oubli_manger',titre:"Se si è dimenticato di dire Bismillâh",ar:"بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ",ph:"Bismillâhi awwalahu wa âkhirahu.",
  sens:"Nel nome di Allah, all'inizio e alla fine.",src:['h:inv_oubli_manger']},
 {id:'apres_repas',titre:"Dopo il pasto",ar:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا الطَّعَامَ، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ\nالْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ، وَلاَ مُوَدَّعٍ وَلاَ مُسْتَغْنًى عَنْهُ، رَبَّنَا",
  ph:"Al-ḥamdu lillâhi lladhî aṭʿamanî hâdha ṭ-ṭaʿâma, wa razaqanîhi min ghayri ḥawlin minnî wa lâ quwwa. — Al-ḥamdu lillâhi kathîran ṭayyiban mubârakan fîh, ghayra makfiyyin, wa lâ muwaddaʿin wa lâ mustaghnan ʿanhu, rabbanâ.",
  sens:"Lode ad Allah che mi ha nutrito con questo cibo e me lo ha concesso, senza forza né potenza da parte mia. Oppure (al-Bukhari): «Lode ad Allah, una lode abbondante, buona e benedetta; una lode mai sufficiente, mai abbandonata e di cui non possiamo mai fare a meno, Signore nostro.»",src:['h:inv_apres_repas','h:inv_apres_repas2']},
 {id:'toilettes',titre:"Bagno: entrando e uscendo",ar:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ\nغُفْرَانَكَ",
  ph:"Allâhumma innî aʿûdhu bika mina l-khubuthi wa l-khabâ'ith. — Ghufrânak.",sens:"Entrando: «O Allah, mi rifugio in Te dai demoni maschi e femmine.» Uscendo: «(Chiedo) il Tuo perdono.»",src:['h:inv_toilettes','h:inv_toilettes_sortie']},
 {id:'sortir',titre:"Uscendo di casa",ar:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ",
  ph:"Bismillâh, tawakkaltu ʿala llâh, lâ ḥawla wa lâ quwwata illâ billâh.",
  sens:"Nel nome di Allah, ripongo la mia fiducia in Allah; non c'è forza né potenza se non in Allah.",src:['h:inv_sortir']},
 {id:'maison',titre:"Entrando in casa",ar:"السَّلاَمُ عَلَيْكُمْ أَهْلَ الْبَيْتِ وَرَحْمَةُ اللَّهِ",
  ph:"As-salâmu ʿalaykum ahla l-bayti wa raḥmatu llâh.",
  sens:"Entrando si menziona il nome di Allah, poi si salutano quelli di casa. Il Profeta ﷺ disse che se si menziona Allah entrando in casa e durante il pasto, il diavolo dice: «Qui non c'è per voi né alloggio né cena.»",src:['h:inv_maison','h:inv_maison_salam','q:24:61']},
 {id:'wudu',titre:"Dopo l'abluzione",ar:"أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ، وَأَنَّ مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ",
  ph:"Ash-hadu an lâ ilâha illa llâhu, wa anna Muḥammadan ʿabdu llâhi wa rasûluh.",
  sens:"Attesto che non c'è divinità all'infuori di Allah, e che Muhammad è il servo di Allah e il Suo messaggero.",
  note:"Secondo l'hadith, le otto porte del Paradiso si aprono per chi fa bene l'abluzione e poi pronuncia questa frase.",src:['h:inv_wudu']},
 {id:'mosquee_entree',titre:"Entrando in moschea",ar:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
  ph:"Allâhumma ftaḥ lî abwâba raḥmatik.",sens:"O Allah, aprimi le porte della Tua misericordia.",src:['h:inv_mosquee']},
 {id:'mosquee_sortie',titre:"Uscendo dalla moschea",ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
  ph:"Allâhumma innî as'aluka min faḍlik.",sens:"O Allah, Ti chiedo della Tua grazia.",src:['h:inv_mosquee']},
 {id:'eternuement',titre:"Quando si starnutisce",ar:"الْحَمْدُ لِلَّهِ\nيَرْحَمُكَ اللَّهُ\nيَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
  ph:"Al-ḥamdu lillâh. — Yarḥamuka llâh / Yarḥamuki llâh. — Yahdîkumu llâhu wa yuṣliḥu bâlakum.",
  sens:"Chi starnutisce dice: «Lode ad Allah.» Chi lo sente risponde: «Che Allah abbia misericordia di te.» E il primo risponde: «Che Allah vi guidi e migliori la vostra condizione.» A un uomo: «Yarḥamuka llâh»; a una donna: «Yarḥamuki llâh».",src:['h:inv_eternuement']},
 {id:'pluie',titre:"Quando piove",ar:"صَيِّبًا نَافِعًا",ph:"Ṣayyiban nâfiʿâ.",sens:"Una pioggia abbondante e benefica.",src:['h:inv_pluie']}
]},
{cat:'ramadan',liste:[
 {id:'rupture',titre:"Alla rottura del digiuno",ar:"ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ",
  ph:"Dhahaba ḍh-ḍhama'u, wa btallati l-ʿurûqu, wa thabata l-ajru in shâ' Allâh.",
  sens:"La sete se n'è andata, le vene sono inumidite, e la ricompensa è acquisita, se Allah vuole.",src:['h:inv_rupture']},
 {id:'qadr',titre:"Durante la Notte del Destino",ar:"اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ، فَاعْفُ عَنِّي",
  ph:"Allâhumma innaka ʿafuwwun karîmun tuḥibbu l-ʿafwa, fa-ʿfu ʿannî.",
  sens:"O Allah, Tu sei Colui che perdona, il Generoso, Tu ami perdonare: perdonami.",
  note:"ʿÂ'isha aveva chiesto al Profeta ﷺ che cosa dire se avesse saputo quale notte è Laylat al-Qadr.",src:['h:afw']}
]},
{cat:'pardon',liste:[
 {id:'istighfar',titre:"La migliore richiesta di perdono",ar:"اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ",
  ph:"Allâhumma anta rabbî, lâ ilâha illâ ant, khalaqtanî wa ana ʿabduk, wa ana ʿalâ ʿahdika wa waʿdika mâ staṭaʿt, aʿûdhu bika min sharri mâ ṣanaʿt, abû'u laka bi-niʿmatika ʿalayya, wa abû'u laka bi-dhanbî, fa-ghfir lî, fa-innahu lâ yaghfiru dh-dhunûba illâ ant.",
  sens:"O Allah, Tu sei il mio Signore, non c'è divinità all'infuori di Te. Tu mi hai creato e io sono il Tuo servo. Mantengo il mio impegno e la mia promessa verso di Te per quanto posso. Cerco rifugio presso di Te dal male che ho commesso. Riconosco il Tuo favore verso di me e riconosco il mio peccato: perdonami, perché nessuno perdona i peccati all'infuori di Te.",
  note:"Secondo l'hadith, chi la dice di giorno con convinzione e muore prima di sera entra in Paradiso; lo stesso vale per la notte.",src:['h:inv_istighfar']},
 {id:'yunus',titre:"L'invocazione di Yûnus (Giona)",ar:"لَآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ",
  ph:"Lâ ilâha illâ anta, subḥânaka, innî kuntu mina ḍh-ḍhâlimîn.",
  sens:"Non c’è divinità all’infuori di Te. Gloria Tua! Sono stato, in verità, tra gli ingiusti!",coran:true,
  note:"Yûnus la pronunciò nel ventre del pesce. Secondo l'hadith, nessun musulmano la pronuncia per una cosa senza che Allah gli risponda.",src:['q:21:87','h:inv_yunus']},
 {id:'detresse',titre:"Nell'angoscia o nella difficoltà",ar:"لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ السَّمَوَاتِ، وَرَبُّ الأَرْضِ، وَرَبُّ الْعَرْشِ الْكَرِيمِ",
  ph:"Lâ ilâha illa llâhu l-ʿaḍhîmu l-ḥalîm, lâ ilâha illa llâhu rabbu l-ʿarshi l-ʿaḍhîm, lâ ilâha illa llâhu rabbu s-samâwâti wa rabbu l-arḍi wa rabbu l-ʿarshi l-karîm.",
  sens:"Non c'è divinità all'infuori di Allah, l'Immenso, il Clemente. Non c'è divinità all'infuori di Allah, Signore del Trono immenso. Non c'è divinità all'infuori di Allah, Signore dei cieli, Signore della terra e Signore del nobile Trono.",src:['h:inv_detresse']},
 {id:'tasbih',titre:"Gloria e lode ad Allah",ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",ph:"Subḥâna llâhi wa bi-ḥamdih.",sens:"Gloria e lode ad Allah.",
  note:"Pronunciata cento volte nella giornata, cancella i peccati, anche se sono numerosi come la schiuma del mare.",src:['h:inv_tasbih']}
]},
{cat:'coran',liste:[
 {id:'c2_201',titre:"Il bene in questo mondo e nell'aldilà",v:'q:2:201'},
 {id:'c2_127',titre:"Perché Allah accetti le nostre opere",v:'q:2:127'},
 {id:'c3_8',titre:"Per mantenere un cuore retto",v:'q:3:8'},
 {id:'c7_23',titre:"Chiedere perdono, come Adamo ed Eva",v:'q:7:23'},
 {id:'c14_41',titre:"Per sé, i propri genitori e i credenti",v:'q:14:41'},
 {id:'c17_24',titre:"Per i propri genitori",v:'q:17:24'},
 {id:'c20_114',titre:"Per crescere nella scienza",v:'q:20:114'},
 {id:'c25_74',titre:"Per la propria famiglia",v:'q:25:74'}
]}
];

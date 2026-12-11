/* {APP} — Bittgebete (Deutsch, übersetzt aus dem Französischen).
   Arabischer Text, Umschrift (ph) und Quellen unverändert aus der französischen Fassung übernommen.
   „sens“ = Übersetzung der Bedeutung, von einer kompetenten Person prüfen lassen. */
'use strict';
CONTENU.de.invocations=[
{cat:'quotidien',liste:[
 {id:'reveil',titre:"Beim Aufwachen",ar:"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ",
  ph:"Al-ḥamdu lillâhi lladhî aḥyânâ baʿda mâ amâtanâ, wa ilayhi n-nushûr.",
  sens:"Lob sei Allah, der uns wieder lebendig gemacht hat, nachdem Er uns hatte sterben lassen, und zu Ihm ist die Auferstehung.",src:['h:inv_sommeil']},
 {id:'sommeil',titre:"Vor dem Schlafen",ar:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
  ph:"Bismika llâhumma amûtu wa aḥyâ.",sens:"In Deinem Namen, o Allah, sterbe ich und lebe ich.",src:['h:inv_sommeil']},
 {id:'manger',titre:"Vor dem Essen",ar:"بِسْمِ اللَّهِ",ph:"Bismillâh.",sens:"Im Namen Allahs.",
  note:"Der Prophet ﷺ sagte zu einem Kind: „Nenne den Namen Allahs, iss mit deiner rechten Hand und iss von dem, was vor dir ist.“",src:['h:inv_manger','h:inv_oubli_manger']},
 {id:'oubli_manger',titre:"Wenn man vergessen hat, Bismillah zu sagen",ar:"بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ",ph:"Bismillâhi awwalahu wa âkhirahu.",
  sens:"Im Namen Allahs, am Anfang und am Ende.",src:['h:inv_oubli_manger']},
 {id:'apres_repas',titre:"Nach dem Essen",ar:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا الطَّعَامَ، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ\nالْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ، وَلاَ مُوَدَّعٍ وَلاَ مُسْتَغْنًى عَنْهُ، رَبَّنَا",
  ph:"Al-ḥamdu lillâhi lladhî aṭʿamanî hâdha ṭ-ṭaʿâma, wa razaqanîhi min ghayri ḥawlin minnî wa lâ quwwa. — Al-ḥamdu lillâhi kathîran ṭayyiban mubârakan fîh, ghayra makfiyyin, wa lâ muwaddaʿin wa lâ mustaghnan ʿanhu, rabbanâ.",
  sens:"Lob sei Allah, der mich mit dieser Speise gespeist und sie mir gewährt hat, ohne Kraft und Macht von meiner Seite. Oder (al-Buchari): „Lob sei Allah, reichliches, gutes und gesegnetes Lob; ein Lob, das nie genügt, nie aufgegeben wird und auf das wir nie verzichten können, unser Herr.“",src:['h:inv_apres_repas','h:inv_apres_repas2']},
 {id:'toilettes',titre:"Toilette: beim Betreten und Verlassen",ar:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ\nغُفْرَانَكَ",
  ph:"Allâhumma innî aʿûdhu bika mina l-khubuthi wa l-khabâ'ith. — Ghufrânak.",sens:"Beim Betreten: „O Allah, ich suche Zuflucht bei Dir vor den männlichen und weiblichen Teufeln.“ Beim Verlassen: „(Ich bitte um) Deine Vergebung.“",src:['h:inv_toilettes','h:inv_toilettes_sortie']},
 {id:'sortir',titre:"Beim Verlassen des Hauses",ar:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ",
  ph:"Bismillâh, tawakkaltu ʿala llâh, lâ ḥawla wa lâ quwwata illâ billâh.",
  sens:"Im Namen Allahs, ich vertraue auf Allah; es gibt keine Kraft und keine Macht außer bei Allah.",src:['h:inv_sortir']},
 {id:'maison',titre:"Beim Betreten des Hauses",ar:"السَّلاَمُ عَلَيْكُمْ أَهْلَ الْبَيْتِ وَرَحْمَةُ اللَّهِ",
  ph:"As-salâmu ʿalaykum ahla l-bayti wa raḥmatu llâh.",
  sens:"Beim Eintreten erwähnt man den Namen Allahs und grüßt dann die Anwesenden. Der Prophet ﷺ sagte: Wenn man Allah beim Betreten des Hauses und beim Essen erwähnt, sagt der Teufel: „Hier gibt es für euch weder Übernachtung noch Abendessen.“",src:['h:inv_maison','h:inv_maison_salam','q:24:61']},
 {id:'wudu',titre:"Nach der rituellen Waschung",ar:"أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ، وَأَنَّ مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ",
  ph:"Ash-hadu an lâ ilâha illa llâhu, wa anna Muḥammadan ʿabdu llâhi wa rasûluh.",
  sens:"Ich bezeuge, dass es keinen Gott gibt außer Allah, und dass Muhammad der Diener Allahs und Sein Gesandter ist.",
  note:"Laut dem Hadith öffnen sich die acht Tore des Paradieses für den, der die rituelle Waschung gut verrichtet und dann diesen Satz spricht.",src:['h:inv_wudu']},
 {id:'mosquee_entree',titre:"Beim Betreten der Moschee",ar:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
  ph:"Allâhumma ftaḥ lî abwâba raḥmatik.",sens:"O Allah, öffne mir die Tore Deiner Barmherzigkeit.",src:['h:inv_mosquee']},
 {id:'mosquee_sortie',titre:"Beim Verlassen der Moschee",ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
  ph:"Allâhumma innî as'aluka min faḍlik.",sens:"O Allah, ich bitte Dich um Deine Huld.",src:['h:inv_mosquee']},
 {id:'eternuement',titre:"Beim Niesen",ar:"الْحَمْدُ لِلَّهِ\nيَرْحَمُكَ اللَّهُ\nيَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
  ph:"Al-ḥamdu lillâh. — Yarḥamuka llâh / Yarḥamuki llâh. — Yahdîkumu llâhu wa yuṣliḥu bâlakum.",
  sens:"Wer niest, sagt: „Lob sei Allah.“ Wer es hört, antwortet: „Möge Allah dir barmherzig sein.“ Und der Erste antwortet: „Möge Allah euch rechtleiten und euren Zustand verbessern.“ Zu einem Mann: „Yarḥamuka llâh“; zu einer Frau: „Yarḥamuki llâh“.",src:['h:inv_eternuement']},
 {id:'pluie',titre:"Wenn es regnet",ar:"صَيِّبًا نَافِعًا",ph:"Ṣayyiban nâfiʿâ.",sens:"Ein reichlicher und nützlicher Regen.",src:['h:inv_pluie']}
]},
{cat:'ramadan',liste:[
 {id:'rupture',titre:"Beim Fastenbrechen",ar:"ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ",
  ph:"Dhahaba ḍh-ḍhama'u, wa btallati l-ʿurûqu, wa thabata l-ajru in shâ' Allâh.",
  sens:"Der Durst ist vergangen, die Adern sind befeuchtet, und die Belohnung ist sicher, so Allah will.",src:['h:inv_rupture']},
 {id:'qadr',titre:"In der Nacht der Bestimmung",ar:"اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ، فَاعْفُ عَنِّي",
  ph:"Allâhumma innaka ʿafuwwun karîmun tuḥibbu l-ʿafwa, fa-ʿfu ʿannî.",
  sens:"O Allah, Du bist der Vergebende, der Großzügige, Du liebst das Vergeben: so vergib mir.",
  note:"Aischa hatte den Propheten ﷺ gefragt, was sie sagen solle, wenn sie wüsste, welche Nacht Laylat al-Qadr ist.",src:['h:afw']}
]},
{cat:'pardon',liste:[
 {id:'istighfar',titre:"Das beste Bittgebet um Vergebung",ar:"اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ",
  ph:"Allâhumma anta rabbî, lâ ilâha illâ ant, khalaqtanî wa ana ʿabduk, wa ana ʿalâ ʿahdika wa waʿdika mâ staṭaʿt, aʿûdhu bika min sharri mâ ṣanaʿt, abû'u laka bi-niʿmatika ʿalayya, wa abû'u laka bi-dhanbî, fa-ghfir lî, fa-innahu lâ yaghfiru dh-dhunûba illâ ant.",
  sens:"O Allah, Du bist mein Herr, es gibt keinen Gott außer Dir. Du hast mich erschaffen, und ich bin Dein Diener. Ich halte mich an meinen Bund und mein Versprechen Dir gegenüber, so gut ich kann. Ich suche Zuflucht bei Dir vor dem Übel, das ich getan habe. Ich bekenne Deine Gnade mir gegenüber, und ich bekenne meine Sünde: So vergib mir, denn niemand vergibt die Sünden außer Dir.",
  note:"Laut dem Hadith kommt ins Paradies, wer es am Tag mit Überzeugung spricht und vor dem Abend stirbt; ebenso für die Nacht.",src:['h:inv_istighfar']},
 {id:'yunus',titre:"Das Bittgebet von Yunus (Jona)",ar:"لَآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ",
  ph:"Lâ ilâha illâ anta, subḥânaka, innî kuntu mina ḍh-ḍhâlimîn.",
  sens:"Es gibt keinen Gott außer Dir! Preis sei Dir! Gewiß, ich gehöre zu den Ungerechten.",coran:true,
  note:"Yunus sprach es im Bauch des Fisches. Laut dem Hadith spricht es kein Muslim für eine Angelegenheit, ohne dass Allah ihn erhört.",src:['q:21:87','h:inv_yunus']},
 {id:'detresse',titre:"In Angst oder Bedrängnis",ar:"لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ السَّمَوَاتِ، وَرَبُّ الأَرْضِ، وَرَبُّ الْعَرْشِ الْكَرِيمِ",
  ph:"Lâ ilâha illa llâhu l-ʿaḍhîmu l-ḥalîm, lâ ilâha illa llâhu rabbu l-ʿarshi l-ʿaḍhîm, lâ ilâha illa llâhu rabbu s-samâwâti wa rabbu l-arḍi wa rabbu l-ʿarshi l-karîm.",
  sens:"Es gibt keinen Gott außer Allah, dem Gewaltigen, dem Nachsichtigen. Es gibt keinen Gott außer Allah, dem Herrn des gewaltigen Throns. Es gibt keinen Gott außer Allah, dem Herrn der Himmel, dem Herrn der Erde und dem Herrn des edlen Throns.",src:['h:inv_detresse']},
 {id:'tasbih',titre:"Preis und Lob sei Allah",ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",ph:"Subḥâna llâhi wa bi-ḥamdih.",sens:"Gepriesen sei Allah, und Lob sei Ihm.",
  note:"Wer es hundertmal am Tag spricht, dem werden die Sünden getilgt, selbst wenn sie so zahlreich wären wie der Schaum des Meeres.",src:['h:inv_tasbih']}
]},
{cat:'coran',liste:[
 {id:'c2_201',titre:"Das Gute im Diesseits und im Jenseits",v:'q:2:201'},
 {id:'c2_127',titre:"Damit Allah unsere Taten annimmt",v:'q:2:127'},
 {id:'c3_8',titre:"Um ein aufrechtes Herz zu bewahren",v:'q:3:8'},
 {id:'c7_23',titre:"Um Vergebung bitten, wie Adam und Eva",v:'q:7:23'},
 {id:'c14_41',titre:"Für sich, seine Eltern und die Gläubigen",v:'q:14:41'},
 {id:'c17_24',titre:"Für seine Eltern",v:'q:17:24'},
 {id:'c20_114',titre:"Um an Wissen zu wachsen",v:'q:20:114'},
 {id:'c25_74',titre:"Für seine Familie",v:'q:25:74'}
]}
];

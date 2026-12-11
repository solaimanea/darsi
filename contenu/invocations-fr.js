/* {APP} — invocations (français, langue de référence).
   Hadiths : le texte arabe est recopié mot pour mot depuis la source citée (vérifié par outils/verifier.js).
   « sens » = traduction du sens par l'équipe, à faire relire. Versets : arabe, phonétique et traduction reconnue tirés de js/sources.js. */
'use strict';
CONTENU.fr.invocations=[
{cat:'quotidien',liste:[
 {id:'reveil',titre:"Au réveil",ar:"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ",
  ph:"Al-ḥamdu lillâhi lladhî aḥyânâ baʿda mâ amâtanâ, wa ilayhi n-nushûr.",
  sens:"Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c'est vers Lui que sera la résurrection.",src:['h:inv_sommeil']},
 {id:'sommeil',titre:"Avant de dormir",ar:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
  ph:"Bismika llâhumma amûtu wa aḥyâ.",sens:"C'est en Ton nom, ô Allah, que je meurs et que je vis.",src:['h:inv_sommeil']},
 {id:'manger',titre:"Avant de manger",ar:"بِسْمِ اللَّهِ",ph:"Bismillâh.",sens:"Au nom d'Allah.",
  note:"Le Prophète ﷺ a dit à un enfant : « Mentionne le nom d'Allah, mange de ta main droite et mange de ce qui est devant toi. »",src:['h:inv_manger','h:inv_oubli_manger']},
 {id:'oubli_manger',titre:"Si on a oublié de dire Bismillâh",ar:"بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ",ph:"Bismillâhi awwalahu wa âkhirahu.",
  sens:"Au nom d'Allah, au début et à la fin.",src:['h:inv_oubli_manger']},
 {id:'apres_repas',titre:"Après le repas",ar:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا الطَّعَامَ، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ\nالْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ، وَلاَ مُوَدَّعٍ وَلاَ مُسْتَغْنًى عَنْهُ، رَبَّنَا",
  ph:"Al-ḥamdu lillâhi lladhî aṭʿamanî hâdha ṭ-ṭaʿâma, wa razaqanîhi min ghayri ḥawlin minnî wa lâ quwwa. — Al-ḥamdu lillâhi kathîran ṭayyiban mubârakan fîh, ghayra makfiyyin, wa lâ muwaddaʿin wa lâ mustaghnan ʿanhu, rabbanâ.",
  sens:"Louange à Allah qui m'a nourri de ce repas et me l'a accordé, sans force ni puissance de ma part. Ou encore (al-Bukhârî) : « Louange à Allah, une louange abondante, pure et bénie ; une louange qui ne suffit jamais, qu'on n'abandonne jamais et dont on ne peut jamais se passer, notre Seigneur. »",src:['h:inv_apres_repas','h:inv_apres_repas2']},
 {id:'toilettes',titre:"Toilettes : en entrant et en sortant",ar:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ\nغُفْرَانَكَ",
  ph:"Allâhumma innî aʿûdhu bika mina l-khubuthi wa l-khabâ'ith. — Ghufrânak.",sens:"En entrant : « Ô Allah, je cherche refuge auprès de Toi contre les démons, mâles et femelles. » En sortant : « (Je Te demande) Ton pardon. »",src:['h:inv_toilettes','h:inv_toilettes_sortie']},
 {id:'sortir',titre:"En sortant de la maison",ar:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ",
  ph:"Bismillâh, tawakkaltu ʿala llâh, lâ ḥawla wa lâ quwwata illâ billâh.",
  sens:"Au nom d'Allah, je place ma confiance en Allah ; il n'y a de force ni de puissance qu'en Allah.",src:['h:inv_sortir']},
 {id:'maison',titre:"En entrant à la maison",ar:"السَّلاَمُ عَلَيْكُمْ أَهْلَ الْبَيْتِ وَرَحْمَةُ اللَّهِ",
  ph:"As-salâmu ʿalaykum ahla l-bayti wa raḥmatu llâh.",
  sens:"En entrant, on mentionne le nom d'Allah, puis on salue ceux qui sont là. Le Prophète ﷺ a dit que si l'on mentionne Allah en entrant chez soi et au repas, le diable dit aux siens : « Pas de nuit ni de dîner pour vous ici. »",src:['h:inv_maison','h:inv_maison_salam','q:24:61']},
 {id:'wudu',titre:"Après les ablutions",ar:"أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ، وَأَنَّ مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ",
  ph:"Ash-hadu an lâ ilâha illa llâhu, wa anna Muḥammadan ʿabdu llâhi wa rasûluh.",
  sens:"J'atteste qu'il n'y a de divinité qu'Allah, et que Muhammad est le serviteur d'Allah et Son messager.",
  note:"Selon le hadith, les huit portes du Paradis s'ouvrent pour celui qui fait bien ses ablutions puis dit cette phrase.",src:['h:inv_wudu']},
 {id:'mosquee_entree',titre:"En entrant à la mosquée",ar:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
  ph:"Allâhumma ftaḥ lî abwâba raḥmatik.",sens:"Ô Allah, ouvre-moi les portes de Ta miséricorde.",src:['h:inv_mosquee']},
 {id:'mosquee_sortie',titre:"En sortant de la mosquée",ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
  ph:"Allâhumma innî as'aluka min faḍlik.",sens:"Ô Allah, je Te demande de Ta grâce.",src:['h:inv_mosquee']},
 {id:'eternuement',titre:"Quand on éternue",ar:"الْحَمْدُ لِلَّهِ\nيَرْحَمُكَ اللَّهُ\nيَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
  ph:"Al-ḥamdu lillâh. — Yarḥamuka llâh / Yarḥamuki llâh. — Yahdîkumu llâhu wa yuṣliḥu bâlakum.",
  sens:"Celui qui éternue dit : « Louange à Allah. » Celui qui l'entend répond : « Qu'Allah te fasse miséricorde. » Et le premier répond : « Qu'Allah vous guide et améliore votre état. » À un homme : « Yarḥamuka llâh » ; à une femme : « Yarḥamuki llâh ».",src:['h:inv_eternuement']},
 {id:'pluie',titre:"Quand il pleut",ar:"صَيِّبًا نَافِعًا",ph:"Ṣayyiban nâfiʿâ.",sens:"Une pluie abondante et bienfaisante.",src:['h:inv_pluie']}
]},
{cat:'ramadan',liste:[
 {id:'rupture',titre:"À la rupture du jeûne",ar:"ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ",
  ph:"Dhahaba ḍh-ḍhama'u, wa btallati l-ʿurûqu, wa thabata l-ajru in shâ' Allâh.",
  sens:"La soif est partie, les veines sont humectées, et la récompense est acquise, si Allah le veut.",src:['h:inv_rupture']},
 {id:'qadr',titre:"Pendant la Nuit du Destin",ar:"اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ، فَاعْفُ عَنِّي",
  ph:"Allâhumma innaka ʿafuwwun karîmun tuḥibbu l-ʿafwa, fa-ʿfu ʿannî.",
  sens:"Ô Allah, Tu es Celui qui pardonne, le Généreux, Tu aimes pardonner : pardonne-moi.",
  note:"ʿÂ'isha avait demandé au Prophète ﷺ quoi dire si elle savait quelle nuit est Laylat al-Qadr.",src:['h:afw']}
]},
{cat:'pardon',liste:[
 {id:'istighfar',titre:"Le maître des demandes de pardon",ar:"اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ",
  ph:"Allâhumma anta rabbî, lâ ilâha illâ ant, khalaqtanî wa ana ʿabduk, wa ana ʿalâ ʿahdika wa waʿdika mâ staṭaʿt, aʿûdhu bika min sharri mâ ṣanaʿt, abû'u laka bi-niʿmatika ʿalayya, wa abû'u laka bi-dhanbî, fa-ghfir lî, fa-innahu lâ yaghfiru dh-dhunûba illâ ant.",
  sens:"Ô Allah, Tu es mon Seigneur, il n'y a de divinité que Toi. Tu m'as créé et je suis Ton serviteur. Je tiens mon engagement et ma promesse envers Toi autant que je le peux. Je cherche refuge auprès de Toi contre le mal que j'ai commis. Je reconnais Ton bienfait envers moi et je reconnais mon péché : pardonne-moi, car nul ne pardonne les péchés à part Toi.",
  note:"Selon le hadith, celui qui la dit le jour avec conviction et meurt avant le soir entre au Paradis ; de même pour la nuit.",src:['h:inv_istighfar']},
 {id:'yunus',titre:"L'invocation de Yûnus (Jonas)",ar:"لَآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ",
  ph:"Lâ ilâha illâ anta, subḥânaka, innî kuntu mina ḍh-ḍhâlimîn.",
  sens:"Pas de divinité à part Toi! Pureté à Toi! J'ai été vraiment du nombre des injustes",coran:true,
  note:"Yûnus l'a dite dans le ventre du poisson. Selon le hadith, aucun musulman ne la dit pour une chose sans qu'Allah lui réponde.",src:['q:21:87','h:inv_yunus']},
 {id:'detresse',titre:"Dans l'angoisse ou la difficulté",ar:"لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ السَّمَوَاتِ، وَرَبُّ الأَرْضِ، وَرَبُّ الْعَرْشِ الْكَرِيمِ",
  ph:"Lâ ilâha illa llâhu l-ʿaḍhîmu l-ḥalîm, lâ ilâha illa llâhu rabbu l-ʿarshi l-ʿaḍhîm, lâ ilâha illa llâhu rabbu s-samâwâti wa rabbu l-arḍi wa rabbu l-ʿarshi l-karîm.",
  sens:"Il n'y a de divinité qu'Allah, l'Immense, le Longanime. Il n'y a de divinité qu'Allah, Seigneur du Trône immense. Il n'y a de divinité qu'Allah, Seigneur des cieux, Seigneur de la terre et Seigneur du noble Trône.",src:['h:inv_detresse']},
 {id:'tasbih',titre:"Gloire et louange à Allah",ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",ph:"Subḥâna llâhi wa bi-ḥamdih.",sens:"Gloire et louange à Allah.",
  note:"Dite cent fois dans la journée, elle efface les péchés, même s'ils sont aussi nombreux que l'écume de la mer.",src:['h:inv_tasbih']}
]},
{cat:'coran',liste:[
 {id:'c2_201',titre:"Le bien ici-bas et dans l'au-delà",v:'q:2:201'},
 {id:'c2_127',titre:"Pour qu'Allah accepte nos œuvres",v:'q:2:127'},
 {id:'c3_8',titre:"Pour garder un cœur droit",v:'q:3:8'},
 {id:'c7_23',titre:"Demander pardon, comme Adam et Ève",v:'q:7:23'},
 {id:'c14_41',titre:"Pour soi, ses parents et les croyants",v:'q:14:41'},
 {id:'c17_24',titre:"Pour ses parents",v:'q:17:24'},
 {id:'c20_114',titre:"Pour grandir en science",v:'q:20:114'},
 {id:'c25_74',titre:"Pour sa famille",v:'q:25:74'}
]}
];

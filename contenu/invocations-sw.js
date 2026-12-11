/* Darsi — dua (Kiswahili), traduit du français le 2026-12-07. À faire relire.
   Maandishi ya Kiarabu, matamshi (ph) na vyanzo vimenakiliwa kama yalivyo kutoka toleo la Kifaransa. “sens” = tafsiri ya maana na timu, inahitaji kupitiwa.
   Isipokuwa yunus (coran:true, 21:87) : tafsiri ya Ali Muhsin Al-Barwani (Tanzil, sw.barwani), si tafsiri ya timu. */
'use strict';
CONTENU.sw.invocations=[
{cat:'quotidien',liste:[
 {id:'reveil',titre:"Unapoamka",ar:"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ",
  ph:"Al-ḥamdu lillâhi lladhî aḥyânâ baʿda mâ amâtanâ, wa ilayhi n-nushûr.",
  sens:"Sifa njema ni za Allah aliyetuhuisha baada ya kutufisha, na Kwake ndio marejeo ya kufufuliwa.",src:['h:inv_sommeil']},
 {id:'sommeil',titre:"Kabla ya kulala",ar:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
  ph:"Bismika llâhumma amûtu wa aḥyâ.",sens:"Kwa jina Lako, ewe Allah, ninakufa na ninaishi.",src:['h:inv_sommeil']},
 {id:'manger',titre:"Kabla ya kula",ar:"بِسْمِ اللَّهِ",ph:"Bismillâh.",sens:"Kwa jina la Allah.",
  note:"Mtume ﷺ alimwambia mtoto mmoja: “Taja jina la Allah, kula kwa mkono wako wa kulia na kula kilicho mbele yako.”",src:['h:inv_manger','h:inv_oubli_manger']},
 {id:'oubli_manger',titre:"Ukisahau kusema Bismillah",ar:"بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ",ph:"Bismillâhi awwalahu wa âkhirahu.",
  sens:"Kwa jina la Allah, mwanzoni mwake na mwishoni mwake.",src:['h:inv_oubli_manger']},
 {id:'apres_repas',titre:"Baada ya kula",ar:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا الطَّعَامَ، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ\nالْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ، وَلاَ مُوَدَّعٍ وَلاَ مُسْتَغْنًى عَنْهُ، رَبَّنَا",
  ph:"Al-ḥamdu lillâhi lladhî aṭʿamanî hâdha ṭ-ṭaʿâma, wa razaqanîhi min ghayri ḥawlin minnî wa lâ quwwa. — Al-ḥamdu lillâhi kathîran ṭayyiban mubârakan fîh, ghayra makfiyyin, wa lâ muwaddaʿin wa lâ mustaghnan ʿanhu, rabbanâ.",
  sens:"Sifa njema ni za Allah aliyenilisha chakula hiki na akaniruzuku, bila nguvu wala uwezo wowote kutoka kwangu. Au (al-Bukhari): “Sifa njema ni za Allah, sifa nyingi, nzuri na zenye baraka; sifa ambazo hazitoshi kamwe, haziachwi, wala hatuwezi kuzikosa, ewe Mola wetu.”",src:['h:inv_apres_repas','h:inv_apres_repas2']},
 {id:'toilettes',titre:"Chooni: unapoingia na unapotoka",ar:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ\nغُفْرَانَكَ",
  ph:"Allâhumma innî aʿûdhu bika mina l-khubuthi wa l-khabâ'ith. — Ghufrânak.",sens:"Unapoingia: “Ewe Allah, najikinga Kwako dhidi ya mashetani wa kiume na wa kike.” Unapotoka: “(Ninakuomba) msamaha Wako.”",src:['h:inv_toilettes','h:inv_toilettes_sortie']},
 {id:'sortir',titre:"Unapotoka nyumbani",ar:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ",
  ph:"Bismillâh, tawakkaltu ʿala llâh, lâ ḥawla wa lâ quwwata illâ billâh.",
  sens:"Kwa jina la Allah, ninamtegemea Allah; hakuna nguvu wala uwezo isipokuwa kwa Allah.",src:['h:inv_sortir']},
 {id:'maison',titre:"Unapoingia nyumbani",ar:"السَّلاَمُ عَلَيْكُمْ أَهْلَ الْبَيْتِ وَرَحْمَةُ اللَّهِ",
  ph:"As-salâmu ʿalaykum ahla l-bayti wa raḥmatu llâh.",
  sens:"Unapoingia, unataja jina la Allah, kisha unawasalimia waliopo. Mtume ﷺ alisema kwamba mtu akimtaja Allah anapoingia nyumbani kwake na wakati wa kula, Shetani huwaambia wenzake: “Hamna mahali pa kulala wala chakula cha jioni hapa.”",src:['h:inv_maison','h:inv_maison_salam','q:24:61']},
 {id:'wudu',titre:"Baada ya udhu",ar:"أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ، وَأَنَّ مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ",
  ph:"Ash-hadu an lâ ilâha illa llâhu, wa anna Muḥammadan ʿabdu llâhi wa rasûluh.",
  sens:"Nashuhudia kwamba hapana mungu anayestahiki kuabudiwa isipokuwa Allah, na kwamba Muhammad ni mja wa Allah na Mtume Wake.",
  note:"Kwa mujibu wa hadithi, milango minane ya Pepo hufunguliwa kwa anayetawadha vizuri kisha akasema maneno haya.",src:['h:inv_wudu']},
 {id:'mosquee_entree',titre:"Unapoingia msikitini",ar:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
  ph:"Allâhumma ftaḥ lî abwâba raḥmatik.",sens:"Ewe Allah, nifungulie milango ya rehema Yako.",src:['h:inv_mosquee']},
 {id:'mosquee_sortie',titre:"Unapotoka msikitini",ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
  ph:"Allâhumma innî as'aluka min faḍlik.",sens:"Ewe Allah, ninakuomba katika fadhila Zako.",src:['h:inv_mosquee']},
 {id:'eternuement',titre:"Unapopiga chafya",ar:"الْحَمْدُ لِلَّهِ\nيَرْحَمُكَ اللَّهُ\nيَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
  ph:"Al-ḥamdu lillâh. — Yarḥamuka llâh / Yarḥamuki llâh. — Yahdîkumu llâhu wa yuṣliḥu bâlakum.",
  sens:"Anayepiga chafya anasema: “Sifa njema ni za Allah.” Anayemsikia anajibu: “Allah akurehemu.” Na wa kwanza anajibu: “Allah akuongozeni na aitengeneze hali yenu.” Kwa mwanamume: “Yarḥamuka llâh”; kwa mwanamke: “Yarḥamuki llâh”.",src:['h:inv_eternuement']},
 {id:'pluie',titre:"Mvua inaponyesha",ar:"صَيِّبًا نَافِعًا",ph:"Ṣayyiban nâfiʿâ.",sens:"Mvua nyingi yenye manufaa.",src:['h:inv_pluie']}
]},
{cat:'ramadan',liste:[
 {id:'rupture',titre:"Wakati wa kufuturu",ar:"ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ",
  ph:"Dhahaba ḍh-ḍhama'u, wa btallati l-ʿurûqu, wa thabata l-ajru in shâ' Allâh.",
  sens:"Kiu imeondoka, mishipa imeloweka, na malipo yamethibiti, Allah akipenda.",src:['h:inv_rupture']},
 {id:'qadr',titre:"Katika Usiku wa Cheo",ar:"اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ، فَاعْفُ عَنِّي",
  ph:"Allâhumma innaka ʿafuwwun karîmun tuḥibbu l-ʿafwa, fa-ʿfu ʿannî.",
  sens:"Ewe Allah, hakika Wewe ni Mwingi wa kusamehe, Mkarimu, unapenda kusamehe: basi nisamehe.",
  note:"Aisha alimuuliza Mtume ﷺ aseme nini kama angejua usiku upi ndio Laylat al-Qadr.",src:['h:afw']}
]},
{cat:'pardon',liste:[
 {id:'istighfar',titre:"Bwana wa kuomba msamaha",ar:"اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ",
  ph:"Allâhumma anta rabbî, lâ ilâha illâ ant, khalaqtanî wa ana ʿabduk, wa ana ʿalâ ʿahdika wa waʿdika mâ staṭaʿt, aʿûdhu bika min sharri mâ ṣanaʿt, abû'u laka bi-niʿmatika ʿalayya, wa abû'u laka bi-dhanbî, fa-ghfir lî, fa-innahu lâ yaghfiru dh-dhunûba illâ ant.",
  sens:"Ewe Allah, Wewe ni Mola wangu, hapana mungu isipokuwa Wewe. Umeniumba nami ni mja Wako. Nimeshikamana na ahadi Yako na agano Lako kadiri ninavyoweza. Najikinga Kwako dhidi ya shari ya nilichokifanya. Nakiri neema Yako juu yangu na nakiri dhambi yangu: basi nisamehe, kwa sababu hakuna anayesamehe madhambi isipokuwa Wewe.",
  note:"Kwa mujibu wa hadithi, anayeisema mchana akiwa na yakini na akafa kabla ya jioni huingia Peponi; vivyo hivyo usiku.",src:['h:inv_istighfar']},
 {id:'yunus',titre:"Dua ya Nabii Yunus",ar:"لَآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ",
  ph:"Lâ ilâha illâ anta, subḥânaka, innî kuntu mina ḍh-ḍhâlimîn.",
  sens:"Hapana mungu isipo kuwa Wewe Subhanaka Uliye takasika. Hakika mimi nilikuwa miongoni mwa wenye kudhulumu.",coran:true,
  note:"Yunus aliisema akiwa ndani ya tumbo la samaki. Kwa mujibu wa hadithi, hakuna Muislamu anayeisema kwa jambo lolote isipokuwa Allah humjibu.",src:['q:21:87','h:inv_yunus']},
 {id:'detresse',titre:"Katika dhiki au shida",ar:"لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ السَّمَوَاتِ، وَرَبُّ الأَرْضِ، وَرَبُّ الْعَرْشِ الْكَرِيمِ",
  ph:"Lâ ilâha illa llâhu l-ʿaḍhîmu l-ḥalîm, lâ ilâha illa llâhu rabbu l-ʿarshi l-ʿaḍhîm, lâ ilâha illa llâhu rabbu s-samâwâti wa rabbu l-arḍi wa rabbu l-ʿarshi l-karîm.",
  sens:"Hapana mungu isipokuwa Allah, Mtukufu, Mpole. Hapana mungu isipokuwa Allah, Mola wa Arshi tukufu. Hapana mungu isipokuwa Allah, Mola wa mbingu, Mola wa ardhi na Mola wa Arshi tukufu.",src:['h:inv_detresse']},
 {id:'tasbih',titre:"Utukufu na sifa njema ni za Allah",ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",ph:"Subḥâna llâhi wa bi-ḥamdih.",sens:"Ametakasika Allah na sifa njema ni Zake.",
  note:"Ikisemwa mara mia kwa siku, inafuta madhambi, hata yakiwa mengi kama povu la bahari.",src:['h:inv_tasbih']}
]},
{cat:'coran',liste:[
 {id:'c2_201',titre:"Kheri ya dunia na Akhera",v:'q:2:201'},
 {id:'c2_127',titre:"Allah akubali amali zetu",v:'q:2:127'},
 {id:'c3_8',titre:"Kudumisha moyo ulionyooka",v:'q:3:8'},
 {id:'c7_23',titre:"Kuomba msamaha, kama Adam na Hawa",v:'q:7:23'},
 {id:'c14_41',titre:"Kwa ajili yako, wazazi wako na waumini",v:'q:14:41'},
 {id:'c17_24',titre:"Kwa ajili ya wazazi",v:'q:17:24'},
 {id:'c20_114',titre:"Kuzidi katika elimu",v:'q:20:114'},
 {id:'c25_74',titre:"Kwa ajili ya familia",v:'q:25:74'}
]}
];

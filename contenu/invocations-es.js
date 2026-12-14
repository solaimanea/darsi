/* {APP} — súplicas (español). Los campos ar, ph, src, v y coran se copian sin cambios del francés.
   «sens» = traducción del sentido por el equipo, pendiente de revisión. */
'use strict';
CONTENU.es.invocations=[
{cat:'quotidien',liste:[
 {id:'reveil',titre:"Al despertar",ar:"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ",
  ph:"Al-ḥamdu lillâhi lladhî aḥyânâ baʿda mâ amâtanâ, wa ilayhi n-nushûr.",
  sens:"Alabado sea Allah, que nos ha devuelto la vida después de habernos hecho morir, y hacia Él será la resurrección.",src:['h:inv_sommeil']},
 {id:'sommeil',titre:"Antes de dormir",ar:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
  ph:"Bismika llâhumma amûtu wa aḥyâ.",sens:"En Tu nombre, oh Allah, muero y vivo.",src:['h:inv_sommeil']},
 {id:'manger',titre:"Antes de comer",ar:"بِسْمِ اللَّهِ",ph:"Bismillâh.",sens:"En el nombre de Allah.",
  note:"El Profeta ﷺ dijo a un niño: «Menciona el nombre de Allah, come con tu mano derecha y come de lo que tienes delante.»",src:['h:inv_manger','h:inv_oubli_manger']},
 {id:'oubli_manger',titre:"Si se ha olvidado decir Bismillah",ar:"بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ",ph:"Bismillâhi awwalahu wa âkhirahu.",
  sens:"En el nombre de Allah, al principio y al final.",src:['h:inv_oubli_manger']},
 {id:'apres_repas',titre:"Después de comer",ar:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا الطَّعَامَ، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلاَ قُوَّةٍ\nالْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ، وَلاَ مُوَدَّعٍ وَلاَ مُسْتَغْنًى عَنْهُ، رَبَّنَا",
  ph:"Al-ḥamdu lillâhi lladhî aṭʿamanî hâdha ṭ-ṭaʿâma, wa razaqanîhi min ghayri ḥawlin minnî wa lâ quwwa. — Al-ḥamdu lillâhi kathîran ṭayyiban mubârakan fîh, ghayra makfiyyin, wa lâ muwaddaʿin wa lâ mustaghnan ʿanhu, rabbanâ.",
  sens:"Alabado sea Allah, que me ha alimentado con esta comida y me la ha concedido, sin fuerza ni poder por mi parte. O bien (al-Bujari): «Alabado sea Allah, con una alabanza abundante, buena y bendita; una alabanza que nunca es suficiente, que nunca se abandona y de la que nunca podemos prescindir, Señor nuestro.»",src:['h:inv_apres_repas','h:inv_apres_repas2']},
 {id:'toilettes',titre:"Baño: al entrar y al salir",ar:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ\nغُفْرَانَكَ",
  ph:"Allâhumma innî aʿûdhu bika mina l-khubuthi wa l-khabâ'ith. — Ghufrânak.",sens:"Al entrar: «Oh Allah, me refugio en Ti de los demonios, machos y hembras.» Al salir: «(Te pido) Tu perdón.»",src:['h:inv_toilettes','h:inv_toilettes_sortie']},
 {id:'sortir',titre:"Al salir de casa",ar:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ",
  ph:"Bismillâh, tawakkaltu ʿala llâh, lâ ḥawla wa lâ quwwata illâ billâh.",
  sens:"En el nombre de Allah, pongo mi confianza en Allah; no hay fuerza ni poder sino en Allah.",src:['h:inv_sortir']},
 {id:'maison',titre:"Al entrar en casa",ar:"السَّلاَمُ عَلَيْكُمْ أَهْلَ الْبَيْتِ وَرَحْمَةُ اللَّهِ",
  ph:"As-salâmu ʿalaykum ahla l-bayti wa raḥmatu llâh.",
  sens:"Al entrar se menciona el nombre de Allah y luego se saluda a los de la casa. El Profeta ﷺ dijo que si uno menciona a Allah al entrar en su casa y al comer, el demonio dice: «Aquí no hay alojamiento ni cena para vosotros.»",src:['h:inv_maison','h:inv_maison_salam','q:24:61']},
 {id:'wudu',titre:"Después de la ablución",ar:"أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ، وَأَنَّ مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ",
  ph:"Ash-hadu an lâ ilâha illa llâhu, wa anna Muḥammadan ʿabdu llâhi wa rasûluh.",
  sens:"Atestiguo que no hay más divinidad que Allah, y que Muhammad es el siervo de Allah y Su mensajero.",
  note:"Según el hadiz, las ocho puertas del Paraíso se abren para quien hace bien la ablución y después dice esta frase.",src:['h:inv_wudu']},
 {id:'mosquee_entree',titre:"Al entrar en la mezquita",ar:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
  ph:"Allâhumma ftaḥ lî abwâba raḥmatik.",sens:"Oh Allah, ábreme las puertas de Tu misericordia.",src:['h:inv_mosquee']},
 {id:'mosquee_sortie',titre:"Al salir de la mezquita",ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
  ph:"Allâhumma innî as'aluka min faḍlik.",sens:"Oh Allah, Te pido de Tu gracia.",src:['h:inv_mosquee']},
 {id:'eternuement',titre:"Al estornudar",ar:"الْحَمْدُ لِلَّهِ\nيَرْحَمُكَ اللَّهُ\nيَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ",
  ph:"Al-ḥamdu lillâh. — Yarḥamuka llâh / Yarḥamuki llâh. — Yahdîkumu llâhu wa yuṣliḥu bâlakum.",
  sens:"Quien estornuda dice: «Alabado sea Allah.» Quien lo oye responde: «Que Allah tenga misericordia de ti.» Y el primero responde: «Que Allah os guíe y mejore vuestro estado.» A un hombre: «Yarḥamuka llâh»; a una mujer: «Yarḥamuki llâh».",src:['h:inv_eternuement']},
 {id:'pluie',titre:"Cuando llueve",ar:"صَيِّبًا نَافِعًا",ph:"Ṣayyiban nâfiʿâ.",sens:"Una lluvia abundante y beneficiosa.",src:['h:inv_pluie']}
]},
{cat:'ramadan',liste:[
 {id:'rupture',titre:"Al romper el ayuno",ar:"ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ",
  ph:"Dhahaba ḍh-ḍhama'u, wa btallati l-ʿurûqu, wa thabata l-ajru in shâ' Allâh.",
  sens:"La sed se ha ido, las venas se han humedecido y la recompensa está asegurada, si Allah quiere.",src:['h:inv_rupture']},
 {id:'qadr',titre:"Durante la Noche del Decreto",ar:"اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ، فَاعْفُ عَنِّي",
  ph:"Allâhumma innaka ʿafuwwun karîmun tuḥibbu l-ʿafwa, fa-ʿfu ʿannî.",
  sens:"Oh Allah, Tú eres el que perdona, el Generoso, amas perdonar: perdóname.",
  note:"Aisha había preguntado al Profeta ﷺ qué decir si sabía qué noche es Laylat al-Qadr.",src:['h:afw']}
]},
{cat:'pardon',liste:[
 {id:'istighfar',titre:"La mejor de las peticiones de perdón",ar:"اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ",
  ph:"Allâhumma anta rabbî, lâ ilâha illâ ant, khalaqtanî wa ana ʿabduk, wa ana ʿalâ ʿahdika wa waʿdika mâ staṭaʿt, aʿûdhu bika min sharri mâ ṣanaʿt, abû'u laka bi-niʿmatika ʿalayya, wa abû'u laka bi-dhanbî, fa-ghfir lî, fa-innahu lâ yaghfiru dh-dhunûba illâ ant.",
  sens:"Oh Allah, Tú eres mi Señor, no hay más divinidad que Tú. Tú me has creado y yo soy Tu siervo. Mantengo mi compromiso y mi promesa contigo en la medida de mis posibilidades. Busco refugio en Ti contra el mal que he cometido. Reconozco Tu favor sobre mí y reconozco mi pecado: perdóname, pues nadie perdona los pecados excepto Tú.",
  note:"Según el hadiz, quien la dice durante el día con convicción y muere antes de la tarde entra en el Paraíso; y lo mismo por la noche.",src:['h:inv_istighfar']},
 {id:'yunus',titre:"La súplica de Yunus (Jonás)",ar:"لَآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ",
  ph:"Lâ ilâha illâ anta, subḥânaka, innî kuntu mina ḍh-ḍhâlimîn.",
  sens:"No hay otra divinidad más que Tú. ¡Glorificado seas! En verdad he sido de los injustos.",coran:true,
  note:"Yunus la dijo en el vientre del pez. Según el hadiz, ningún musulmán la dice pidiendo algo sin que Allah le responda.",src:['q:21:87','h:inv_yunus']},
 {id:'detresse',titre:"En la angustia o la dificultad",ar:"لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ السَّمَوَاتِ، وَرَبُّ الأَرْضِ، وَرَبُّ الْعَرْشِ الْكَرِيمِ",
  ph:"Lâ ilâha illa llâhu l-ʿaḍhîmu l-ḥalîm, lâ ilâha illa llâhu rabbu l-ʿarshi l-ʿaḍhîm, lâ ilâha illa llâhu rabbu s-samâwâti wa rabbu l-arḍi wa rabbu l-ʿarshi l-karîm.",
  sens:"No hay más divinidad que Allah, el Inmenso, el Indulgente. No hay más divinidad que Allah, Señor del Trono inmenso. No hay más divinidad que Allah, Señor de los cielos, Señor de la tierra y Señor del noble Trono.",src:['h:inv_detresse']},
 {id:'tasbih',titre:"Gloria y alabanza a Allah",ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",ph:"Subḥâna llâhi wa bi-ḥamdih.",sens:"Gloria y alabanza a Allah.",
  note:"Dicha cien veces al día, borra los pecados, aunque sean tan numerosos como la espuma del mar.",src:['h:inv_tasbih']}
]},
{cat:'coran',liste:[
 {id:'c2_201',titre:"El bien en esta vida y en la otra",v:'q:2:201'},
 {id:'c2_127',titre:"Para que Allah acepte nuestras obras",v:'q:2:127'},
 {id:'c3_8',titre:"Para mantener un corazón recto",v:'q:3:8'},
 {id:'c7_23',titre:"Pedir perdón, como Adán y Eva",v:'q:7:23'},
 {id:'c14_41',titre:"Por uno mismo, sus padres y los creyentes",v:'q:14:41'},
 {id:'c17_24',titre:"Por los padres",v:'q:17:24'},
 {id:'c20_114',titre:"Para crecer en conocimiento",v:'q:20:114'},
 {id:'c25_74',titre:"Por la familia",v:'q:25:74'}
]}
];

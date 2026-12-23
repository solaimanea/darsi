/* Darsi — collection de distinctions (2026-11-30). Remplace les 6 badges d'origine.
   Familles à paliers (bronze, argent, or, diamant…) : les trophées pas encore gagnés restent grisés, avec un cadenas
   et la progression (« 12 / 30 »). Un nouveau trophée gagné s'annonce par un message.
   Compteurs ajoutés dans S.tr : dh (formules de dhikr), dhJ (jours de dhikr complet), mat / soi (matins / soirs complets),
   inv (invocations récitées), ec (versets écoutés en entier), sm (meilleure série), ok (trophées déjà annoncés). */
'use strict';
const TR_TXT={
 fr:{tr_total:"{n} distinctions sur {m}",tr_nouveau:"Nouvelle distinction : {x}",tr_intro:"Chaque palier se débloque avec le temps. Les trophées grisés t'attendent.",
  trf_savoir:"Savoir",trf_constance:"Constance",trf_decouvrir:"Découvrir",trf_dhikr:"Dhikr",trf_coran:"Coran",trf_inv:"Invocations",trf_ramadan:"Ramadan",trf_famille:"Famille",
  tr_lecons:"{n} leçons",tr_lecon1:"Première leçon",tr_tout:"Tout le chemin",tr_parfait:"{n} sans faute",tr_theme:"{n} thèmes complets",tr_theme1:"Un thème complet",tr_serie:"{n} jours de suite",tr_points:"{n} points",
  tr_appris:"{n} choses apprises",tr_perles:"{n} perles",tr_perle1:"Première perle",tr_dh:"{n} dhikr",tr_dhJ:["{n} jour de dhikr complet","{n} jours de dhikr complet"],tr_mat:["{n} matin","{n} matins"],tr_soi:["{n} soir","{n} soirs"],
  tr_ec:"{n} versets écoutés",tr_inv:"{n} invocations",tr_ramJ:["{n} jour de Ramadan","{n} jours de Ramadan"],tr_ramF:"Défi Ramadan",tr_groupe:"Rejoindre un groupe"},
 en:{tr_total:"{n} of {m} badges",tr_nouveau:"New badge: {x}",tr_intro:"Each level unlocks over time. The grey trophies are waiting for you.",
  trf_savoir:"Knowledge",trf_constance:"Consistency",trf_decouvrir:"Discover",trf_dhikr:"Dhikr",trf_coran:"Quran",trf_inv:"Supplications",trf_ramadan:"Ramadan",trf_famille:"Family",
  tr_lecons:"{n} lessons",tr_lecon1:"First lesson",tr_tout:"The whole path",tr_parfait:["{n} perfect score","{n} perfect scores"],tr_theme:"{n} complete topics",tr_theme1:"One complete topic",tr_serie:"{n} days in a row",tr_points:"{n} points",
  tr_appris:"{n} things learned",tr_perles:"{n} pearls",tr_perle1:"First pearl",tr_dh:"{n} dhikr",tr_dhJ:["{n} day of full dhikr","{n} days of full dhikr"],tr_mat:["{n} morning","{n} mornings"],tr_soi:["{n} evening","{n} evenings"],
  tr_ec:"{n} verses heard",tr_inv:"{n} supplications",tr_ramJ:["{n} day of Ramadan","{n} days of Ramadan"],tr_ramF:"Ramadan challenge",tr_groupe:"Join a group"},
 ar:{tr_total:"{n} من {m} وسامًا",tr_nouveau:"وسام جديد: {x}",tr_intro:"كل مستوى يُفتح مع الوقت. الأوسمة الرمادية بانتظارك.",
  trf_savoir:"العلم",trf_constance:"المواظبة",trf_decouvrir:"اكتشف",trf_dhikr:"الذكر",trf_coran:"القرآن",trf_inv:"الأدعية",trf_ramadan:"رمضان",trf_famille:"العائلة",
  tr_lecons:{one:"درس واحد",two:"درسان",few:"{n} دروس",many:"{n} درسًا",other:"{n} درس"},tr_lecon1:"الدرس الأول",tr_tout:"الطريق كاملًا",tr_parfait:"{n} بلا خطأ",tr_theme:{one:"موضوع كامل",two:"موضوعان كاملان",few:"{n} مواضيع كاملة",many:"{n} موضوعًا كاملًا",other:"{n} موضوع كامل"},tr_theme1:"موضوع كامل",tr_serie:{one:"يوم واحد",two:"يومان متتاليان",few:"{n} أيام متتالية",many:"{n} يومًا متتاليًا",other:"{n} يوم متتالٍ"},tr_points:"{n} نقطة",
  tr_appris:{one:"معلومة واحدة",two:"معلومتان",few:"{n} معلومات",many:"{n} معلومة",other:"{n} معلومة"},tr_perles:{one:"لؤلؤة واحدة",two:"لؤلؤتان",few:"{n} لآلئ",many:"{n} لؤلؤة",other:"{n} لؤلؤة"},tr_perle1:"أول لؤلؤة",tr_dh:"{n} ذكر",tr_dhJ:{one:"يوم ذكر كامل",two:"يوما ذكر كامل",few:"{n} أيام ذكر كامل",many:"{n} يومًا من الذكر الكامل",other:"{n} يوم ذكر كامل"},tr_mat:{one:"صباح واحد",two:"صباحان",few:"{n} صباحات",many:"{n} صباحًا",other:"{n} صباح"},tr_soi:{one:"مساء واحد",two:"مساءان",few:"{n} أمسيات",many:"{n} مساءً",other:"{n} مساء"},
  tr_ec:{one:"آية مسموعة",two:"آيتان مسموعتان",few:"{n} آيات مسموعة",many:"{n} آية مسموعة",other:"{n} آية مسموعة"},tr_inv:{one:"دعاء واحد",two:"دعاءان",few:"{n} أدعية",many:"{n} دعاءً",other:"{n} دعاء"},tr_ramJ:{one:"يوم من رمضان",two:"يومان من رمضان",few:"{n} أيام من رمضان",many:"{n} يومًا من رمضان",other:"{n} يوم من رمضان"},tr_ramF:"تحدي رمضان",tr_groupe:"الانضمام إلى مجموعة"},
 id:{tr_total:"{n} dari {m} lencana",tr_nouveau:"Lencana baru: {x}",tr_intro:"Setiap tingkat terbuka seiring waktu. Trofi abu-abu menunggumu.",
  trf_savoir:"Ilmu",trf_constance:"Konsisten",trf_decouvrir:"Jelajahi",trf_dhikr:"Zikir",trf_coran:"Al-Qur'an",trf_inv:"Doa",trf_ramadan:"Ramadan",trf_famille:"Keluarga",
  tr_lecons:"{n} pelajaran",tr_lecon1:"Pelajaran pertama",tr_tout:"Seluruh jalan",tr_parfait:"{n} tanpa salah",tr_theme:"{n} tema lengkap",tr_theme1:"Satu tema lengkap",tr_serie:"{n} hari berturut-turut",tr_points:"{n} poin",
  tr_appris:"{n} hal dipelajari",tr_perles:"{n} mutiara",tr_perle1:"Mutiara pertama",tr_dh:"{n} zikir",tr_dhJ:"{n} hari zikir lengkap",tr_mat:"{n} pagi",tr_soi:"{n} petang",
  tr_ec:"{n} ayat didengar",tr_inv:"{n} doa",tr_ramJ:"{n} hari Ramadan",tr_ramF:"Tantangan Ramadan",tr_groupe:"Gabung grup"},ms:{"tr_total":"{n} daripada {m} lencana","tr_nouveau":"Lencana baharu: {x}","tr_intro":"Setiap peringkat terbuka dengan masa. Trofi kelabu sedang menanti anda.","trf_savoir":"Ilmu","trf_constance":"Istiqamah","trf_decouvrir":"Teroka","trf_dhikr":"Zikir","trf_coran":"Al-Quran","trf_inv":"Doa","trf_ramadan":"Ramadan","trf_famille":"Keluarga","tr_lecons":"{n} pelajaran","tr_lecon1":"Pelajaran pertama","tr_tout":"Seluruh perjalanan","tr_parfait":"{n} tanpa kesilapan","tr_theme":"{n} tema lengkap","tr_theme1":"Satu tema lengkap","tr_serie":"{n} hari berturut-turut","tr_points":"{n} mata","tr_appris":"{n} perkara dipelajari","tr_perles":"{n} mutiara","tr_perle1":"Mutiara pertama","tr_dh":"{n} zikir","tr_dhJ":"{n} hari zikir lengkap","tr_mat":"{n} pagi","tr_soi":"{n} petang","tr_ec":"{n} ayat didengar","tr_inv":"{n} doa","tr_ramJ":"{n} hari Ramadan","tr_ramF":"Cabaran Ramadan","tr_groupe":"Sertai kumpulan"},ur:{"tr_total":"{m} میں سے {n} اعزازات","tr_nouveau":"نیا اعزاز: {x}","tr_intro":"ہر درجہ وقت کے ساتھ کھلتا ہے۔ سرمئی ٹرافیاں آپ کی منتظر ہیں۔","trf_savoir":"علم","trf_constance":"استقامت","trf_decouvrir":"دریافت","trf_dhikr":"ذکر","trf_coran":"قرآن","trf_inv":"دعائیں","trf_ramadan":"رمضان","trf_famille":"خاندان","tr_lecons":"{n} اسباق","tr_lecon1":"پہلا سبق","tr_tout":"پورا راستہ","tr_parfait":"{n} بغیر غلطی","tr_theme":"{n} مکمل موضوعات","tr_theme1":"ایک مکمل موضوع","tr_serie":"مسلسل {n} دن","tr_points":"{n} پوائنٹس","tr_appris":"{n} باتیں سیکھیں","tr_perles":"{n} موتی","tr_perle1":"پہلا موتی","tr_dh":"{n} اذکار","tr_dhJ":"مکمل ذکر کے {n} دن","tr_mat":["{n} صبح","{n} صبحیں"],"tr_soi":["{n} شام","{n} شامیں"],"tr_ec":"{n} آیات سنیں","tr_inv":"{n} دعائیں","tr_ramJ":"رمضان کے {n} دن","tr_ramF":"رمضان چیلنج","tr_groupe":"کسی گروپ میں شامل ہوں"},bn:{"tr_total":"{m}টির মধ্যে {n}টি সম্মাননা","tr_nouveau":"নতুন সম্মাননা: {x}","tr_intro":"প্রতিটি ধাপ সময়ের সাথে খোলে। ধূসর ট্রফিগুলো আপনার অপেক্ষায়।","trf_savoir":"জ্ঞান","trf_constance":"অবিচলতা","trf_decouvrir":"আবিষ্কার","trf_dhikr":"জিকির","trf_coran":"কুরআন","trf_inv":"দোয়া","trf_ramadan":"রমজান","trf_famille":"পরিবার","tr_lecons":"{n}টি পাঠ","tr_lecon1":"প্রথম পাঠ","tr_tout":"পুরো পথ","tr_parfait":"{n}টি নির্ভুল","tr_theme":"{n}টি সম্পূর্ণ বিষয়","tr_theme1":"একটি সম্পূর্ণ বিষয়","tr_serie":"টানা {n} দিন","tr_points":"{n} পয়েন্ট","tr_appris":"{n}টি বিষয় শেখা","tr_perles":"{n}টি মুক্তা","tr_perle1":"প্রথম মুক্তা","tr_dh":"{n} জিকির","tr_dhJ":"পূর্ণ জিকিরের {n} দিন","tr_mat":"{n} সকাল","tr_soi":"{n} সন্ধ্যা","tr_ec":"{n}টি আয়াত শোনা","tr_inv":"{n}টি দোয়া","tr_ramJ":"রমজানের {n} দিন","tr_ramF":"রমজান চ্যালেঞ্জ","tr_groupe":"একটি দলে যোগ দিন"},fa:{"tr_total":"{n} از {m} نشان","tr_nouveau":"نشان تازه: {x}","tr_intro":"هر مرحله با گذشت زمان باز می‌شود. جام‌های خاکستری منتظر شما هستند.","trf_savoir":"دانش","trf_constance":"پایداری","trf_decouvrir":"کشف","trf_dhikr":"ذکر","trf_coran":"قرآن","trf_inv":"دعاها","trf_ramadan":"رمضان","trf_famille":"خانواده","tr_lecons":"{n} درس","tr_lecon1":"نخستین درس","tr_tout":"تمام مسیر","tr_parfait":"{n} بی‌خطا","tr_theme":"{n} موضوع کامل","tr_theme1":"یک موضوع کامل","tr_serie":"{n} روز پیاپی","tr_points":"{n} امتیاز","tr_appris":"{n} نکتهٔ آموخته","tr_perles":"{n} مروارید","tr_perle1":"نخستین مروارید","tr_dh":"{n} ذکر","tr_dhJ":"{n} روز ذکر کامل","tr_mat":"{n} بامداد","tr_soi":"{n} شامگاه","tr_ec":"{n} آیهٔ شنیده‌شده","tr_inv":"{n} دعا","tr_ramJ":"{n} روز از رمضان","tr_ramF":"چالش رمضان","tr_groupe":"پیوستن به یک گروه"},ru:{"tr_total":"{n} из {m} наград","tr_nouveau":"Новая награда: {x}","tr_intro":"Каждая ступень открывается со временем. Серые трофеи ждут тебя.","trf_savoir":"Знание","trf_constance":"Постоянство","trf_decouvrir":"Узнавай","trf_dhikr":"Зикр","trf_coran":"Коран","trf_inv":"Дуа","trf_ramadan":"Рамадан","trf_famille":"Семья","tr_lecons":"Уроков: {n}","tr_lecon1":"Первый урок","tr_tout":"Весь путь","tr_parfait":"Без ошибок: {n}","tr_theme":"Полных тем: {n}","tr_theme1":"Одна полная тема","tr_serie":"Дней подряд: {n}","tr_points":"Очков: {n}","tr_appris":"Новых знаний: {n}","tr_perles":"Жемчужин: {n}","tr_perle1":"Первая жемчужина","tr_dh":"Зикров: {n}","tr_dhJ":"Дней полного зикра: {n}","tr_mat":"Утр: {n}","tr_soi":"Вечеров: {n}","tr_ec":"Прослушано аятов: {n}","tr_inv":"Дуа: {n}","tr_ramJ":"Дней Рамадана: {n}","tr_ramF":"Испытание Рамадана","tr_groupe":"Вступить в группу"},ha:{"tr_total":"Lambobin yabo {n} cikin {m}","tr_nouveau":"Sabuwar lambar yabo: {x}","tr_intro":"Kowane mataki yana buɗewa da lokaci. Kofunan launin toka suna jiran ka.","trf_savoir":"Ilimi","trf_constance":"Dagewa","trf_decouvrir":"Gano","trf_dhikr":"Dhikr","trf_coran":"Alƙur'ani","trf_inv":"Addu'o'i","trf_ramadan":"Ramadan","trf_famille":"Iyali","tr_lecons":"Darussa {n}","tr_lecon1":"Darasi na farko","tr_tout":"Dukan hanya","tr_parfait":"{n} ba kuskure","tr_theme":"Jigogi {n} cikakku","tr_theme1":"Jigo ɗaya cikakke","tr_serie":"Kwanaki {n} a jere","tr_points":"Maki {n}","tr_appris":"Abubuwa {n} da aka koya","tr_perles":"Lu'ulu'u {n}","tr_perle1":"Lu'ulu'u na farko","tr_dh":"Dhikr {n}","tr_dhJ":"Kwanaki {n} na cikakken dhikr","tr_mat":"Safiya {n}","tr_soi":"Maraice {n}","tr_ec":"Ayoyi {n} da aka saurara","tr_inv":"Addu'o'i {n}","tr_ramJ":"Kwanaki {n} na Ramadan","tr_ramF":"Ƙalubalen Ramadan","tr_groupe":"Shiga ƙungiya"},sw:{"tr_total":"Nishani {n} kati ya {m}","tr_nouveau":"Nishani mpya: {x}","tr_intro":"Kila ngazi hufunguka kwa muda. Vikombe vya kijivu vinakusubiri.","trf_savoir":"Elimu","trf_constance":"Udumifu","trf_decouvrir":"Gundua","trf_dhikr":"Dhikr","trf_coran":"Qur'ani","trf_inv":"Dua","trf_ramadan":"Ramadhani","trf_famille":"Familia","tr_lecons":"Masomo {n}","tr_lecon1":"Somo la kwanza","tr_tout":"Njia nzima","tr_parfait":"{n} bila kosa","tr_theme":"Mada {n} kamili","tr_theme1":"Mada moja kamili","tr_serie":"Siku {n} mfululizo","tr_points":"Pointi {n}","tr_appris":"Mambo {n} uliyojifunza","tr_perles":"Lulu {n}","tr_perle1":"Lulu ya kwanza","tr_dh":"Dhikr {n}","tr_dhJ":"Siku {n} za dhikr kamili","tr_mat":"Asubuhi {n}","tr_soi":"Jioni {n}","tr_ec":"Aya {n} zilizosikilizwa","tr_inv":"Dua {n}","tr_ramJ":"Siku {n} za Ramadhani","tr_ramF":"Changamoto ya Ramadhani","tr_groupe":"Jiunge na kikundi"},
 tr:{tr_total:"{m} rozetten {n} tanesi",tr_nouveau:"Yeni rozet: {x}",tr_intro:"Her seviye zamanla açılır. Gri kupalar seni bekliyor.",
  trf_savoir:"İlim",trf_constance:"Devamlılık",trf_decouvrir:"Keşfet",trf_dhikr:"Zikir",trf_coran:"Kur'an",trf_inv:"Dualar",trf_ramadan:"Ramazan",trf_famille:"Aile",
  tr_lecons:"{n} ders",tr_lecon1:"İlk ders",tr_tout:"Tüm yol",tr_parfait:"{n} hatasız",tr_theme:"{n} tamamlanan konu",tr_theme1:"Bir konu tamam",tr_serie:"Üst üste {n} gün",tr_points:"{n} puan",
  tr_appris:"{n} öğrenilen bilgi",tr_perles:"{n} inci",tr_perle1:"İlk inci",tr_dh:"{n} zikir",tr_dhJ:"{n} gün tam zikir",tr_mat:"{n} sabah",tr_soi:"{n} akşam",
  tr_ec:"{n} ayet dinlendi",tr_inv:"{n} dua",tr_ramJ:"Ramazan'ın {n} günü",tr_ramF:"Ramazan meydan okuması",tr_groupe:"Bir gruba katıl"},
 de:{tr_total:"{n} von {m} Abzeichen",tr_nouveau:"Neues Abzeichen: {x}",tr_intro:"Jede Stufe wird mit der Zeit freigeschaltet. Die grauen Trophäen warten auf dich.",
  trf_savoir:"Wissen",trf_constance:"Beständigkeit",trf_decouvrir:"Entdecken",trf_dhikr:"Dhikr",trf_coran:"Koran",trf_inv:"Bittgebete",trf_ramadan:"Ramadan",trf_famille:"Familie",
  tr_lecons:"{n} Lektionen",tr_lecon1:"Erste Lektion",tr_tout:"Der ganze Weg",tr_parfait:"{n}× fehlerfrei",tr_theme:"{n} Themen komplett",tr_theme1:"Ein Thema komplett",tr_serie:"{n} Tage am Stück",tr_points:"{n} Punkte",
  tr_appris:"{n} Dinge gelernt",tr_perles:"{n} Perlen",tr_perle1:"Erste Perle",tr_dh:"{n} Dhikr",tr_dhJ:["{n} Tag voller Dhikr","{n} Tage voller Dhikr"],tr_mat:"{n} Morgen",tr_soi:["{n} Abend","{n} Abende"],
  tr_ec:"{n} Verse gehört",tr_inv:"{n} Bittgebete",tr_ramJ:["{n} Tag Ramadan","{n} Tage Ramadan"],tr_ramF:"Ramadan-Challenge",tr_groupe:"Einer Gruppe beitreten"},
 nl:{tr_total:"{n} van {m} badges",tr_nouveau:"Nieuwe badge: {x}",tr_intro:"Elk niveau wordt met de tijd ontgrendeld. De grijze trofeeën wachten op je.",
  trf_savoir:"Kennis",trf_constance:"Volharding",trf_decouvrir:"Ontdekken",trf_dhikr:"Dhikr",trf_coran:"Koran",trf_inv:"Smeekbeden",trf_ramadan:"Ramadan",trf_famille:"Familie",
  tr_lecons:"{n} lessen",tr_lecon1:"Eerste les",tr_tout:"Het hele pad",tr_parfait:"{n}× foutloos",tr_theme:"{n} thema's compleet",tr_theme1:"Eén thema compleet",tr_serie:"{n} dagen op rij",tr_points:"{n} punten",
  tr_appris:"{n} dingen geleerd",tr_perles:"{n} parels",tr_perle1:"Eerste parel",tr_dh:"{n} dhikr",tr_dhJ:["{n} dag volledige dhikr","{n} dagen volledige dhikr"],tr_mat:["{n} ochtend","{n} ochtenden"],tr_soi:["{n} avond","{n} avonden"],
  tr_ec:"{n} verzen beluisterd",tr_inv:"{n} smeekbeden",tr_ramJ:["{n} dag Ramadan","{n} dagen Ramadan"],tr_ramF:"Ramadan-uitdaging",tr_groupe:"Lid worden van een groep"},
 es:{tr_total:"{n} de {m} insignias",tr_nouveau:"Nueva insignia: {x}",tr_intro:"Cada nivel se desbloquea con el tiempo. Los trofeos grises te esperan.",
  trf_savoir:"Saber",trf_constance:"Constancia",trf_decouvrir:"Descubrir",trf_dhikr:"Dhikr",trf_coran:"Corán",trf_inv:"Súplicas",trf_ramadan:"Ramadán",trf_famille:"Familia",
  tr_lecons:"{n} lecciones",tr_lecon1:"Primera lección",tr_tout:"Todo el camino",tr_parfait:"{n} sin fallos",tr_theme:"{n} temas completos",tr_theme1:"Un tema completo",tr_serie:"{n} días seguidos",tr_points:"{n} puntos",
  tr_appris:"{n} cosas aprendidas",tr_perles:"{n} perlas",tr_perle1:"Primera perla",tr_dh:"{n} dhikr",tr_dhJ:["{n} día de dhikr completo","{n} días de dhikr completo"],tr_mat:["{n} mañana","{n} mañanas"],tr_soi:["{n} tarde","{n} tardes"],
  tr_ec:"{n} versículos escuchados",tr_inv:"{n} súplicas",tr_ramJ:["{n} día de Ramadán","{n} días de Ramadán"],tr_ramF:"Reto de Ramadán",tr_groupe:"Unirse a un grupo"},
 it:{tr_total:"{n} distintivi su {m}",tr_nouveau:"Nuovo distintivo: {x}",tr_intro:"Ogni livello si sblocca col tempo. I trofei grigi ti aspettano.",
  trf_savoir:"Sapere",trf_constance:"Costanza",trf_decouvrir:"Scopri",trf_dhikr:"Dhikr",trf_coran:"Corano",trf_inv:"Invocazioni",trf_ramadan:"Ramadan",trf_famille:"Famiglia",
  tr_lecons:"{n} lezioni",tr_lecon1:"Prima lezione",tr_tout:"Tutto il cammino",tr_parfait:"{n} senza errori",tr_theme:"{n} temi completi",tr_theme1:"Un tema completo",tr_serie:"{n} giorni di fila",tr_points:"{n} punti",
  tr_appris:"{n} cose imparate",tr_perles:"{n} perle",tr_perle1:"Prima perla",tr_dh:"{n} dhikr",tr_dhJ:["{n} giorno di dhikr completo","{n} giorni di dhikr completo"],tr_mat:["{n} mattina","{n} mattine"],tr_soi:["{n} sera","{n} sere"],
  tr_ec:"{n} versetti ascoltati",tr_inv:"{n} invocazioni",tr_ramJ:["{n} giorno di Ramadan","{n} giorni di Ramadan"],tr_ramF:"Sfida del Ramadan",tr_groupe:"Unirsi a un gruppo"}
};
Object.keys(TR_TXT).forEach(l=>Object.assign(I18N[l],TR_TXT[l]));

const trS=()=>S.tr=S.tr||{dh:0,dhJ:0,mat:0,soi:0,inv:0,ec:0,sm:0,ok:null,j:{}};
// [famille, icône, clé du texte, mesure, paliers, texte spécial pour le 1er palier]
const TR_DEF=[
 ['savoir','pousse','tr_lecons',()=>ORDRE.filter(connu).length,[1,5,10,20,'N'],{1:'tr_lecon1','N':'tr_tout'}],
 ['savoir','etoile','tr_parfait',()=>LECONS.filter(l=>S.lecons[l.id]===questionsDe(l.id).length).length,[1,5,15]],
 ['savoir','livre','tr_theme',()=>Object.keys(CATS).filter(k=>parTheme(k).every(l=>connu(l.id))).length,[1,3,'C'],{1:'tr_theme1'}],
 ['constance','flamme','tr_serie',()=>Math.max(trS().sm,S.serie||0),[3,7,30,100,365]],
 ['constance','medaille','tr_points',()=>S.points||0,[100,1000,5000,20000]],
 ['decouvrir','ampoule','tr_appris',()=>typeof apprisTotal==='function'?apprisTotal():0,[10,50,200,500,1000]],
 ['decouvrir','etoile_v','tr_perles',()=>S.perles||0,[1,10,50],{1:'tr_perle1'}],
 ['dhikr','doua','tr_dh',()=>trS().dh,[100,1000,10000,33000]],
 ['dhikr','check','tr_dhJ',()=>trS().dhJ,[1,7,30,100]],
 ['dhikr','lanterne','tr_mat',()=>trS().mat,[1,7,30]],
 ['dhikr','lune','tr_soi',()=>trS().soi,[1,7,30]],
 ['coran','son','tr_ec',()=>trS().ec,[10,100,500,2000]],
 ['inv','coeur','tr_inv',()=>trS().inv,[50,500,2000]],
 ['ramadan','lune','tr_ramJ',()=>Object.values(S.ram||{}).reduce((s,d)=>s+ramValides(d),0),[1,10,30]],
 ['ramadan','trophee','tr_ramF',()=>Object.values(S.ram||{}).some(d=>d.final!==null&&d.final!==undefined)?1:0,[1]],
 ['famille','famille','tr_groupe',()=>S.gl||S.groupe||(trS().ok||[]).includes('tr_groupe_1')?1:0,[1]]   // S.gl est un objet (groupe en ligne) ; une fois gagné, il reste gagné même si l'on quitte le groupe
];
const TR_PALIERS=['bronze','argent','or','diamant','rubis'];
// Liste à plat : {id, fam, ic, nom, n, max, ok, rang}
function trListe(){return TR_DEF.flatMap(([fam,icone,cle,mesure,paliers,spec])=>{let v=0;try{v=mesure()}catch(e){}
  return paliers.map((p,i)=>{const max=p==='N'?ORDRE.length:p==='C'?Object.keys(CATS).length:p;
    const nom=spec&&spec[p]?t(spec[p]):t(cle,{n:max.toLocaleString(S.langue||'fr'),pl:max});
    return {id:cle+'_'+p,fam,ic:icone,nom,n:Math.min(v,max),max,ok:v>=max,rang:paliers.length===1?2:Math.min(i,4)}})})}
// L'accueil compte toujours avec badges() : même format qu'avant ([icône, clé, gagné])
badges=function(){return trListe().map(x=>[x.ic,x.nom,x.ok])};

function trVerifier(){const T=trS(),L=trListe();if(S.serie>T.sm)T.sm=S.serie;
  if(!T.ok){T.ok=L.filter(x=>x.ok).map(x=>x.id);sauver();return}   // 1re fois : rien à annoncer, on note l'existant
  const neufs=L.filter(x=>x.ok&&!T.ok.includes(x.id));if(!neufs.length)return;
  neufs.forEach(x=>T.ok.push(x.id));sauver();
  toast(t('tr_nouveau',{x:neufs[neufs.length-1].nom}));if(typeof pluie==='function')pluie()}

ouvrirDistinctions=function(){const L=trListe(),n=L.filter(x=>x.ok).length,fams=[...new Set(L.map(x=>x.fam))];
  $('e-distinctions').innerHTML=boutonRetour("aller('accueil')")+`<div class="surtitre">${ic('medaille','sm')} ${t('distinctions')}</div><h2>${t('distinctions')}</h2>
    <p class="doux">${t('tr_intro')}</p>
    <div class="dh-total"><div class="barre"><i style="width:${n/L.length*100}%"></i></div><b>${t('tr_total',{n,m:L.length})}</b></div>
    ${fams.map(f=>`<div class="carte"><h3 class="titre-carte">${t('trf_'+f)}</h3><div class="badges">${L.filter(x=>x.fam===f).map(x=>`
      <div class="badge tr-${TR_PALIERS[x.rang]} ${x.ok?'':'non'}"><div class="tr-m"><div class="medaillon">${ic(x.ic,'lg')}</div>${x.ok?'':`<span class="tr-cadenas">${ic('cadenas','sm')}</span>`}</div>
        <span class="tr-nom">${esc(x.nom)}</span>${x.ok?'':`<span class="tr-prog"><i style="width:${x.n/x.max*100}%"></i></span><small dir="ltr">${x.n.toLocaleString(S.langue||'fr')} / ${x.max.toLocaleString(S.langue||'fr')}</small>`}</div>`).join('')}</div></div>`).join('')}`;
  aller('distinctions');trVerifier()};

/* ---------- Compteurs ---------- */
function trJour(cle,fini){const T=trS();if(fini&&T.j[cle]!==dateCle()){T.j[cle]=dateCle();T[cle]++}}
const _trDh=dhCompter;
dhCompter=function(id){const d=dhTrouve(id),avant=d?d.p.reduce((s,x,i)=>s+dhN(d,i),0):0;const r=_trDh.apply(this,arguments);
  const apres=d?d.p.reduce((s,x,i)=>s+dhN(d,i),0):0;if(apres>avant){const T=trS();T.dh+=apres-avant;
    trJour('dhJ',dhAFaire().every(dhFini));trJour('mat',DHIKR.find(g=>g.m==='matin').l.every(dhFini));trJour('soi',DHIKR.find(g=>g.m==='soir').l.every(dhFini));sauver();trVerifier()}
  return r};
const _trCompter=compter;
compter=function(id){const r=_trCompter.apply(this,arguments);trS().inv++;sauver();trVerifier();return r};
if(typeof CA!=='undefined')CA.a.addEventListener('ended',()=>{trS().ec++;sauver();trVerifier()});
const _trAller=aller;aller=function(){const r=_trAller.apply(this,arguments);try{trVerifier()}catch(e){}return r};

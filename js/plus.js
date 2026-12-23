/* Darsi Plus (2026-11-30, modèle revu le même jour à la demande de l'utilisateur : « pas payante dès le début »).
   GRATUIT : les 41 leçons de départ (LECONS_GRATUITES, liste figée), le défi Ramadan entier, les rappels dans le quiz,
   Découvrir, invocations/adhkar, Qibla, lune, rejoindre le groupe de famille d'un proche.
   DARSI PLUS (achat unique, gardé à vie et restaurable même si le prix augmente) : créer un groupe de famille,
   les 8 couleurs, les 6 miniatures, et toutes les leçons ajoutées APRÈS le lancement.
   Chargé après app.js, groupes.js et reglages.js : il enveloppe leurs fonctions sans les modifier.
   Web : déblocage par code (liste privée dans outils/codes_darsi_plus.txt, ici seulement leurs empreintes SHA-256).
   Un verrou sur une web app reste contournable ; le vrai verrou viendra de l'achat intégré des stores. */
'use strict';
const PLUS_CLE='darsi-plus',PLUS_PRIX={fr:'9,99 €',en:'€9.99',ar:'9,99 €',id:'€9,99',ms:"€9.99",ur:"€9.99",bn:"€9.99",fa:"€9.99",ru:"9,99 €",ha:"€9.99",sw:"€9.99",tr:'9,99 €',de:'9,99 €',nl:'€ 9,99',es:'9,99 €',it:'9,99 €'};
const PLUS_EMPREINTES=['4caf77b74b07611adaa1092abe167a8254e053012a74c25694d254dc4e9519dd','0204623eca96247cb9d5c0a088c6dda87a0649d9242dd654891f2e83f42d63f0','11be88f2a9382d62879fc19c025d3bb3dcb481270f9c05975a4f3df0b390bcd1','b7a71babecc440b247c5043d0e5960e314f1f41b55cee40f8bec97717338561c','c621be08aefdf07a68d137abdb3a8e0ddcd7e3227e239a8e65a52d2a53aa54be'];
const PLUS_COULEURS=['auto','sable','figue'];   // couleurs gratuites
const PLUS_MINIS=['figue'];                        // miniature gratuite
// Les 41 leçons du lancement restent gratuites pour toujours. Une leçon ajoutée plus tard (absente d'ici) = Darsi Plus.
const LECONS_GRATUITES=new Set(['r-bienvenue','r-jeuner','r-rompt','r-suhur','r-merites','r-nuits','r-qadr','r-aid','p-piliers','p-shahada','p-priere','p-ablutions','p-zakat','p-hajj','c-coran','c-sourates','c-ikhlas','pr-adam','pr-ibrahim','pr-yunus','pr-musa','pr-isa','pr-muhammad','pr-livres','h-khadija','h-hegire','h-badr','h-fath','h-califes','f-iman','f-tawhid','f-anges','f-dernier','m-parents','m-parole','m-autres','m-colere','a-gagner','a-riba','a-depenser','a-commerce']);

/* Textes : ordre des clés ci-dessous */
const PLUS_K=['titre','sous','lecon','miniature','famille','couleurs','fin','l1','l2','l3','l4','l5','l6','acheter','bientot','code','codeLab','valider','faux','merci','plustard','voir','actif','actifT','finT'];
const PLUS_TXT={
fr:['Darsi Plus','Darsi est gratuite. Darsi Plus, c\'est un petit plus pour ceux qui veulent aller plus loin et soutenir l\'appli.','Cette nouvelle leçon fait partie de Darsi Plus.','Cette miniature fait partie de Darsi Plus.','Créer un groupe de famille fait partie de Darsi Plus. Rejoindre le groupe d\'un proche reste gratuit.','Cette couleur fait partie de Darsi Plus.','Vous avez fait toutes les leçons gratuites. Les nouveautés vous attendent.','Toutes les nouvelles leçons et les sujets à venir','Créer votre groupe et le quiz de la famille','Les 8 couleurs de l\'appli','Les 6 miniatures de l\'icône','Acheté une fois, gardé à vie : votre prix ne change jamais','Vous soutenez une petite équipe et une science utile','Débloquer Darsi Plus · {p}','L\'achat sera possible dans l\'appli dès sa sortie dans les stores.','J\'ai un code','Code Darsi Plus','Valider','Ce code n\'est pas reconnu.','Darsi Plus est débloquée. Merci pour votre soutien !','Plus tard','Découvrir Darsi Plus','Darsi Plus est active','Merci de soutenir Darsi.','Toute la suite est dans Darsi Plus'],
en:['Darsi Plus','Darsi is free. Darsi Plus is a little extra for those who want to go further and support the app.','This new lesson is part of Darsi Plus.','This icon is part of Darsi Plus.','Creating a family group is part of Darsi Plus. Joining a relative\'s group stays free.','This colour is part of Darsi Plus.','You have done all the free lessons. New content is waiting for you.','All new lessons and topics to come','Create your group and the family quiz','All 8 app colours','All 6 app icons','Bought once, kept for life: your price never changes','You support a small team and beneficial knowledge','Unlock Darsi Plus · {p}','Purchase will be available in the app when it launches in the stores.','I have a code','Darsi Plus code','Confirm','This code is not recognised.','Darsi Plus is unlocked. Thank you for your support!','Later','Discover Darsi Plus','Darsi Plus is active','Thank you for supporting Darsi.','Everything else is in Darsi Plus'],
ar:['درسي بلس','درسي مجاني. درسي بلس إضافة صغيرة لمن يريد التعمق ودعم التطبيق.','هذا الدرس الجديد جزء من درسي بلس.','هذه الأيقونة جزء من درسي بلس.','إنشاء مجموعة عائلية جزء من درسي بلس. الانضمام إلى مجموعة أحد الأقارب يبقى مجانيًا.','هذا اللون جزء من درسي بلس.','أنهيت كل الدروس المجانية. الجديد في انتظارك.','كل الدروس الجديدة والمواضيع القادمة','إنشاء مجموعتك واختبار العائلة','ألوان التطبيق الثمانية','أيقونات التطبيق الست','تشتريه مرة وتحتفظ به مدى الحياة: سعرك لا يتغير أبدًا','تدعم فريقًا صغيرًا وعلمًا نافعًا','افتح درسي بلس · {p}','سيكون الشراء متاحًا في التطبيق عند صدوره في المتاجر.','لدي رمز','رمز درسي بلس','تأكيد','هذا الرمز غير معروف.','تم فتح درسي بلس. شكرًا لدعمك!','لاحقًا','اكتشف درسي بلس','درسي بلس مفعّل','شكرًا لدعمك درسي.','كل البقية في درسي بلس'],
id:['Darsi Plus','Darsi gratis. Darsi Plus adalah tambahan kecil bagi yang ingin lebih jauh dan mendukung aplikasi.','Pelajaran baru ini bagian dari Darsi Plus.','Ikon ini bagian dari Darsi Plus.','Membuat grup keluarga adalah bagian dari Darsi Plus. Bergabung ke grup kerabat tetap gratis.','Warna ini bagian dari Darsi Plus.','Kamu sudah menyelesaikan semua pelajaran gratis. Hal baru menantimu.','Semua pelajaran baru dan topik mendatang','Membuat grupmu dan kuis keluarga','8 warna aplikasi','6 ikon aplikasi','Beli sekali, milikmu seumur hidup: harganya tak pernah berubah','Kamu mendukung tim kecil dan ilmu yang bermanfaat','Buka Darsi Plus · {p}','Pembelian akan tersedia di aplikasi saat rilis di toko aplikasi.','Saya punya kode','Kode Darsi Plus','Konfirmasi','Kode ini tidak dikenali.','Darsi Plus sudah terbuka. Terima kasih atas dukunganmu!','Nanti','Kenali Darsi Plus','Darsi Plus aktif','Terima kasih telah mendukung Darsi.','Semua selanjutnya ada di Darsi Plus'],ms:["Darsi Plus","Darsi percuma. Darsi Plus ialah tambahan kecil bagi yang ingin pergi lebih jauh dan menyokong aplikasi ini.","Pelajaran baharu ini adalah sebahagian daripada Darsi Plus.","Ikon ini adalah sebahagian daripada Darsi Plus.","Mencipta kumpulan keluarga adalah sebahagian daripada Darsi Plus. Menyertai kumpulan orang tersayang kekal percuma.","Warna ini adalah sebahagian daripada Darsi Plus.","Anda telah menamatkan semua pelajaran percuma. Perkara baharu sedang menanti anda.","Semua pelajaran baharu dan topik akan datang","Cipta kumpulan anda dan kuiz keluarga","8 warna aplikasi","6 ikon aplikasi","Beli sekali, milik anda selamanya: harganya tidak pernah berubah","Anda menyokong pasukan kecil dan ilmu yang bermanfaat","Buka Darsi Plus · {p}","Pembelian akan tersedia dalam aplikasi apabila ia dilancarkan di kedai aplikasi.","Saya ada kod","Kod Darsi Plus","Sahkan","Kod ini tidak dikenali.","Darsi Plus telah dibuka. Terima kasih atas sokongan anda!","Kemudian","Kenali Darsi Plus","Darsi Plus aktif","Terima kasih kerana menyokong Darsi.","Semua yang seterusnya ada dalam Darsi Plus"],ur:["Darsi Plus","Darsi مفت ہے۔ Darsi Plus ان لوگوں کے لیے ایک چھوٹا سا اضافہ ہے جو مزید آگے بڑھنا اور ایپ کی مدد کرنا چاہتے ہیں۔","یہ نیا سبق Darsi Plus کا حصہ ہے۔","یہ آئیکن Darsi Plus کا حصہ ہے۔","خاندانی گروپ بنانا Darsi Plus کا حصہ ہے۔ کسی عزیز کے گروپ میں شامل ہونا مفت ہی رہتا ہے۔","یہ رنگ Darsi Plus کا حصہ ہے۔","آپ نے تمام مفت اسباق مکمل کر لیے ہیں۔ نئی چیزیں آپ کی منتظر ہیں۔","تمام نئے اسباق اور آنے والے موضوعات","اپنا گروپ اور خاندانی کوئز بنائیں","ایپ کے 8 رنگ","ایپ کے 6 آئیکن","ایک بار خریدیں، ہمیشہ کے لیے رکھیں: آپ کی قیمت کبھی نہیں بدلے گی","آپ ایک چھوٹی ٹیم اور نفع بخش علم کی مدد کرتے ہیں","Darsi Plus کھولیں · {p}","خریداری ایپ کے اسٹورز میں آتے ہی ممکن ہوگی۔","میرے پاس کوڈ ہے","Darsi Plus کوڈ","تصدیق کریں","یہ کوڈ پہچانا نہیں گیا۔","Darsi Plus کھل گیا۔ آپ کی مدد کا شکریہ!","بعد میں","Darsi Plus دیکھیں","Darsi Plus فعال ہے","Darsi کی مدد کرنے کا شکریہ۔","باقی سب Darsi Plus میں ہے"],bn:["Darsi Plus","Darsi বিনামূল্যে। Darsi Plus হলো যারা আরও এগোতে ও অ্যাপটিকে সহায়তা করতে চান তাদের জন্য একটি ছোট সংযোজন।","এই নতুন পাঠটি Darsi Plus-এর অংশ।","এই আইকনটি Darsi Plus-এর অংশ।","পারিবারিক দল তৈরি করা Darsi Plus-এর অংশ। আত্মীয়ের দলে যোগ দেওয়া বিনামূল্যেই থাকে।","এই রঙটি Darsi Plus-এর অংশ।","আপনি সব বিনামূল্যের পাঠ শেষ করেছেন। নতুন বিষয় আপনার অপেক্ষায়।","সব নতুন পাঠ ও আসন্ন বিষয়","আপনার দল ও পারিবারিক কুইজ তৈরি করুন","অ্যাপের 8টি রঙ","অ্যাপের 6টি আইকন","একবার কিনুন, আজীবন রাখুন: আপনার মূল্য কখনো বদলাবে না","আপনি একটি ছোট দল ও উপকারী জ্ঞানকে সহায়তা করছেন","Darsi Plus খুলুন · {p}","স্টোরে অ্যাপটি আসার সাথে সাথে কেনা যাবে।","আমার কাছে কোড আছে","Darsi Plus কোড","নিশ্চিত করুন","এই কোডটি চেনা যায়নি।","Darsi Plus খোলা হয়েছে। আপনার সহায়তার জন্য ধন্যবাদ!","পরে","Darsi Plus দেখুন","Darsi Plus চালু আছে","Darsi-কে সহায়তা করার জন্য ধন্যবাদ।","বাকি সব Darsi Plus-এ"],fa:["Darsi Plus","Darsi رایگان است. Darsi Plus افزوده‌ای کوچک برای کسانی است که می‌خواهند جلوتر بروند و از برنامه حمایت کنند.","این درس تازه بخشی از Darsi Plus است.","این نماد بخشی از Darsi Plus است.","ساختن گروه خانوادگی بخشی از Darsi Plus است. پیوستن به گروه یکی از نزدیکان رایگان می‌ماند.","این رنگ بخشی از Darsi Plus است.","همهٔ درس‌های رایگان را گذرانده‌اید. تازه‌ها منتظر شما هستند.","همهٔ درس‌های تازه و موضوع‌های آینده","ساختن گروه خود و آزمونک خانوادگی","8 رنگ برنامه","6 نماد برنامه","یک بار بخرید، برای همیشه نگه دارید: قیمت شما هرگز عوض نمی‌شود","از یک گروه کوچک و دانشی سودمند حمایت می‌کنید","باز کردن Darsi Plus · {p}","خرید به محض انتشار برنامه در فروشگاه‌ها ممکن می‌شود.","کد دارم","کد Darsi Plus","تأیید","این کد شناخته نشد.","Darsi Plus باز شد. از حمایت شما سپاسگزاریم!","بعداً","آشنایی با Darsi Plus","Darsi Plus فعال است","از حمایت شما از Darsi سپاسگزاریم.","ادامه در Darsi Plus است"],ru:["Darsi Plus","Darsi бесплатна. Darsi Plus — небольшое дополнение для тех, кто хочет идти дальше и поддержать приложение.","Этот новый урок входит в Darsi Plus.","Эта иконка входит в Darsi Plus.","Создание семейной группы входит в Darsi Plus. Вступить в группу близкого человека можно бесплатно.","Этот цвет входит в Darsi Plus.","Вы прошли все бесплатные уроки. Вас ждут новинки.","Все новые уроки и будущие темы","Своя группа и семейная викторина","Все 8 цветов приложения","Все 6 иконок приложения","Покупка один раз — навсегда: ваша цена не изменится","Вы поддерживаете маленькую команду и полезное знание","Открыть Darsi Plus · {p}","Покупка станет доступна в приложении после выхода в магазинах.","У меня есть код","Код Darsi Plus","Подтвердить","Этот код не распознан.","Darsi Plus открыт. Спасибо за поддержку!","Позже","Узнать о Darsi Plus","Darsi Plus активен","Спасибо, что поддерживаете Darsi.","Всё остальное — в Darsi Plus"],ha:["Darsi Plus","Darsi kyauta ce. Darsi Plus ƙarin ɗan abu ne ga masu son ci gaba da kuma tallafa wa manhajar.","Wannan sabon darasi yana cikin Darsi Plus.","Wannan alamar tana cikin Darsi Plus.","Ƙirƙirar ƙungiyar iyali tana cikin Darsi Plus. Shiga ƙungiyar dangi ya kasance kyauta.","Wannan launi yana cikin Darsi Plus.","Ka gama dukan darussan kyauta. Sababbin abubuwa suna jiran ka.","Dukan sababbin darussa da jigogin da ke tafe","Ƙirƙiri ƙungiyarka da tambayoyin iyali","Launuka 8 na manhajar","Alamomi 6 na manhajar","Saya sau ɗaya, ka riƙe har abada: farashinka ba zai taɓa canzawa ba","Kana tallafa wa ƙaramar ƙungiya da ilimi mai amfani","Buɗe Darsi Plus · {p}","Za a iya saya a cikin manhajar da zarar ta fito a shaguna.","Ina da lamba","Lambar Darsi Plus","Tabbatar","Ba a gane wannan lamba ba.","An buɗe Darsi Plus. Mun gode da tallafinka!","Daga baya","Gano Darsi Plus","Darsi Plus yana aiki","Mun gode da tallafa wa Darsi.","Sauran duka suna cikin Darsi Plus"],sw:["Darsi Plus","Darsi ni bure. Darsi Plus ni nyongeza ndogo kwa wanaotaka kwenda mbali zaidi na kuunga mkono programu.","Somo hili jipya ni sehemu ya Darsi Plus.","Aikoni hii ni sehemu ya Darsi Plus.","Kuunda kikundi cha familia ni sehemu ya Darsi Plus. Kujiunga na kikundi cha ndugu kunabaki bure.","Rangi hii ni sehemu ya Darsi Plus.","Umemaliza masomo yote ya bure. Mambo mapya yanakusubiri.","Masomo yote mapya na mada zijazo","Unda kikundi chako na chemsha bongo ya familia","Rangi 8 za programu","Aikoni 6 za programu","Nunua mara moja, miliki milele: bei yako haibadiliki kamwe","Unaunga mkono timu ndogo na elimu yenye manufaa","Fungua Darsi Plus · {p}","Ununuzi utawezekana ndani ya programu itakapotoka kwenye maduka.","Nina msimbo","Msimbo wa Darsi Plus","Thibitisha","Msimbo huu hautambuliki.","Darsi Plus imefunguliwa. Asante kwa msaada wako!","Baadaye","Gundua Darsi Plus","Darsi Plus inafanya kazi","Asante kwa kuunga mkono Darsi.","Yote yanayofuata yako kwenye Darsi Plus"],
tr:['Darsi Plus','Darsi ücretsiz. Darsi Plus, daha ileri gitmek ve uygulamayı desteklemek isteyenler için küçük bir ekstra.','Bu yeni ders Darsi Plus\'a dahildir.','Bu simge Darsi Plus\'a dahildir.','Aile grubu kurmak Darsi Plus\'a dahildir. Bir yakının grubuna katılmak ücretsiz kalır.','Bu renk Darsi Plus\'a dahildir.','Tüm ücretsiz dersleri bitirdin. Yenilikler seni bekliyor.','Tüm yeni dersler ve gelecek konular','Grubunu ve aile testini kurmak','Uygulamanın 8 rengi','Uygulamanın 6 simgesi','Bir kez al, ömür boyu senin: fiyatın hiç değişmez','Küçük bir ekibi ve faydalı ilmi destekliyorsun','Darsi Plus\'ı aç · {p}','Satın alma, uygulama mağazalarda çıktığında uygulamada mümkün olacak.','Kodum var','Darsi Plus kodu','Onayla','Bu kod tanınmadı.','Darsi Plus açıldı. Desteğin için teşekkürler!','Sonra','Darsi Plus\'ı keşfet','Darsi Plus etkin','Darsi\'yi desteklediğin için teşekkürler.','Devamın tamamı Darsi Plus\'ta'],
de:['Darsi Plus','Darsi ist kostenlos. Darsi Plus ist ein kleines Extra für alle, die weitergehen und die App unterstützen möchten.','Diese neue Lektion gehört zu Darsi Plus.','Dieses Symbol gehört zu Darsi Plus.','Eine Familiengruppe zu erstellen gehört zu Darsi Plus. Der Gruppe eines Angehörigen beizutreten bleibt kostenlos.','Diese Farbe gehört zu Darsi Plus.','Du hast alle kostenlosen Lektionen geschafft. Neues wartet auf dich.','Alle neuen Lektionen und kommenden Themen','Deine Gruppe und das Familienquiz erstellen','Alle 8 Farben der App','Alle 6 App-Symbole','Einmal gekauft, für immer behalten: dein Preis ändert sich nie','Du unterstützt ein kleines Team und nützliches Wissen','Darsi Plus freischalten · {p}','Der Kauf ist in der App möglich, sobald sie in den Stores erscheint.','Ich habe einen Code','Darsi-Plus-Code','Bestätigen','Dieser Code wird nicht erkannt.','Darsi Plus ist freigeschaltet. Danke für deine Unterstützung!','Später','Darsi Plus entdecken','Darsi Plus ist aktiv','Danke, dass du Darsi unterstützt.','Alles Weitere gibt es in Darsi Plus'],
nl:['Darsi Plus','Darsi is gratis. Darsi Plus is een kleine extra voor wie verder wil gaan en de app wil steunen.','Deze nieuwe les hoort bij Darsi Plus.','Dit pictogram hoort bij Darsi Plus.','Een familiegroep maken hoort bij Darsi Plus. Lid worden van de groep van een familielid blijft gratis.','Deze kleur hoort bij Darsi Plus.','Je hebt alle gratis lessen gedaan. Nieuwe lessen wachten op je.','Alle nieuwe lessen en komende onderwerpen','Je groep en de familiequiz maken','Alle 8 kleuren van de app','Alle 6 app-pictogrammen','Eén keer gekocht, voor altijd van jou: je prijs verandert nooit','Je steunt een klein team en nuttige kennis','Darsi Plus ontgrendelen · {p}','Kopen kan in de app zodra die in de stores verschijnt.','Ik heb een code','Darsi Plus-code','Bevestigen','Deze code wordt niet herkend.','Darsi Plus is ontgrendeld. Bedankt voor je steun!','Later','Ontdek Darsi Plus','Darsi Plus is actief','Bedankt dat je Darsi steunt.','Al de rest zit in Darsi Plus'],
es:['Darsi Plus','Darsi es gratis. Darsi Plus es un pequeño extra para quien quiere ir más lejos y apoyar la app.','Esta nueva lección forma parte de Darsi Plus.','Este icono forma parte de Darsi Plus.','Crear un grupo familiar forma parte de Darsi Plus. Unirse al grupo de un familiar sigue siendo gratis.','Este color forma parte de Darsi Plus.','Has hecho todas las lecciones gratuitas. Las novedades te esperan.','Todas las nuevas lecciones y temas que vendrán','Crear tu grupo y el quiz familiar','Los 8 colores de la app','Los 6 iconos de la app','Comprado una vez, tuyo para siempre: tu precio nunca cambia','Apoyas a un pequeño equipo y un saber útil','Desbloquear Darsi Plus · {p}','La compra estará disponible en la app cuando salga en las tiendas.','Tengo un código','Código Darsi Plus','Confirmar','Este código no se reconoce.','Darsi Plus está desbloqueada. ¡Gracias por tu apoyo!','Más tarde','Descubrir Darsi Plus','Darsi Plus está activa','Gracias por apoyar Darsi.','Todo lo demás está en Darsi Plus'],
it:['Darsi Plus','Darsi è gratuita. Darsi Plus è un piccolo extra per chi vuole andare oltre e sostenere l\'app.','Questa nuova lezione fa parte di Darsi Plus.','Questa icona fa parte di Darsi Plus.','Creare un gruppo di famiglia fa parte di Darsi Plus. Entrare nel gruppo di un parente resta gratis.','Questo colore fa parte di Darsi Plus.','Hai fatto tutte le lezioni gratuite. Le novità ti aspettano.','Tutte le nuove lezioni e gli argomenti in arrivo','Creare il tuo gruppo e il quiz di famiglia','Gli 8 colori dell\'app','Le 6 icone dell\'app','Comprato una volta, tuo per sempre: il prezzo non cambia mai','Sostieni una piccola squadra e un sapere utile','Sblocca Darsi Plus · {p}','L\'acquisto sarà disponibile nell\'app all\'uscita negli store.','Ho un codice','Codice Darsi Plus','Conferma','Questo codice non è riconosciuto.','Darsi Plus è sbloccata. Grazie per il tuo sostegno!','Più tardi','Scopri Darsi Plus','Darsi Plus è attiva','Grazie per sostenere Darsi.','Tutto il resto è in Darsi Plus']};
const PLUS_MERCI={
fr:['Bârak Allâhu fîk !',"Darsi Plus est à toi, pour toujours. En soutenant Darsi, tu aides à transmettre une science utile à d'autres familles. Qu'Allah t'en récompense, place cela dans la balance de tes bonnes actions et bénisse ton apprentissage.",'Continuer à apprendre'],
en:['Bārak Allāhu fīk!','Darsi Plus is yours, for life. By supporting Darsi, you help pass beneficial knowledge on to other families. May Allah reward you, place this on your scale of good deeds and bless your learning.','Keep learning'],
ar:['بارك الله فيك!','درسي بلس لك مدى الحياة. بدعمك لدرسي تساهم في نشر علم نافع لعائلات أخرى. جزاك الله خيرًا، وجعل ذلك في ميزان حسناتك، وبارك في تعلّمك.','واصل التعلّم'],
id:['Bārakallāhu fīk!','Darsi Plus milikmu selamanya. Dengan mendukung Darsi, kamu membantu menyebarkan ilmu yang bermanfaat kepada keluarga lain. Semoga Allah membalasmu, menjadikannya dalam timbangan amal baikmu, dan memberkahi belajarmu.','Lanjut belajar'],ms:["Bārakallāhu fīk!","Darsi Plus milik anda selamanya. Dengan menyokong Darsi, anda membantu menyebarkan ilmu yang bermanfaat kepada keluarga lain. Semoga Allah membalas anda, menjadikannya dalam timbangan amal kebaikan anda, dan memberkati pembelajaran anda.","Teruskan belajar"],ur:["بارک اللہ فیک!","Darsi Plus اب ہمیشہ کے لیے آپ کا ہے۔ Darsi کی مدد کر کے آپ نفع بخش علم دوسرے خاندانوں تک پہنچانے میں حصہ لیتے ہیں۔ اللہ آپ کو اس کا اجر دے، اسے آپ کی نیکیوں کے پلڑے میں رکھے اور آپ کے سیکھنے میں برکت دے۔","سیکھنا جاری رکھیں"],bn:["বারাকাল্লাহু ফিক!","Darsi Plus এখন চিরদিনের জন্য আপনার। Darsi-কে সহায়তা করে আপনি উপকারী জ্ঞান অন্য পরিবারগুলোর কাছে পৌঁছে দিতে সাহায্য করছেন। আল্লাহ আপনাকে এর প্রতিদান দিন, একে আপনার নেক আমলের পাল্লায় রাখুন এবং আপনার শেখায় বরকত দিন।","শেখা চালিয়ে যান"],fa:["بارک‌الله فیک!","Darsi Plus برای همیشه از آنِ شماست. با حمایت از Darsi، به رساندن دانش سودمند به خانواده‌های دیگر کمک می‌کنید. خدا پاداشتان دهد، آن را در ترازوی کارهای نیکتان قرار دهد و به آموختنتان برکت دهد.","ادامهٔ یادگیری"],ru:["Баракаллаху фик!","Darsi Plus теперь ваш навсегда. Поддерживая Darsi, вы помогаете передавать полезное знание другим семьям. Да вознаградит вас Аллах, да положит это на весы ваших добрых дел и да благословит вашу учёбу.","Продолжить обучение"],ha:["Bārakallāhu fīk!","Darsi Plus naka ne har abada. Ta hanyar tallafa wa Darsi, kana taimakawa wajen isar da ilimi mai amfani ga wasu iyalai. Allah Ya saka maka, Ya sanya shi a ma'aunin ayyukanka nagari, Ya kuma albarkaci karatunka.","Ci gaba da koyo"],sw:["Bārakallāhu fīk!","Darsi Plus ni yako milele. Kwa kuiunga mkono Darsi, unasaidia kufikisha elimu yenye manufaa kwa familia nyingine. Allah akulipe, aliweke katika mizani ya matendo yako mema na abariki masomo yako.","Endelea kujifunza"],
tr:['Bârekallâhu fîk!',"Darsi Plus ömür boyu senin. Darsi'yi destekleyerek faydalı ilmin başka ailelere ulaşmasına yardım ediyorsun. Allah seni mükâfatlandırsın, bunu iyiliklerinin terazisine koysun ve öğrenmeni bereketli kılsın.",'Öğrenmeye devam et'],
de:['Bārak Allāhu fīk!','Darsi Plus gehört dir, für immer. Indem du Darsi unterstützt, hilfst du, nützliches Wissen an andere Familien weiterzugeben. Möge Allah dich belohnen, es auf die Waage deiner guten Taten legen und dein Lernen segnen.','Weiterlernen'],
nl:['Bārak Allāhu fīk!','Darsi Plus is van jou, voor altijd. Door Darsi te steunen help je nuttige kennis door te geven aan andere gezinnen. Moge Allah je belonen, het op de weegschaal van je goede daden leggen en je leren zegenen.','Verder leren'],
es:['¡Bārak Allāhu fīk!','Darsi Plus es tuyo, para siempre. Al apoyar Darsi, ayudas a transmitir un saber útil a otras familias. Que Allah te recompense, lo ponga en la balanza de tus buenas obras y bendiga tu aprendizaje.','Seguir aprendiendo'],
it:['Bārak Allāhu fīk!','Darsi Plus è tuo, per sempre. Sostenendo Darsi aiuti a trasmettere un sapere utile ad altre famiglie. Che Allah ti ricompensi, lo ponga sulla bilancia delle tue buone azioni e benedica il tuo apprendimento.','Continua a imparare']};
for(const l in PLUS_MERCI)if(I18N[l])['merciT','merciTxt','merciBtn'].forEach((k,i)=>{I18N[l]['pl_'+k]=PLUS_MERCI[l][i]});
for(const l in PLUS_TXT)if(I18N[l])PLUS_K.forEach((k,i)=>{I18N[l]['pl_'+k]=PLUS_TXT[l][i]});

const PLUS_REST={ok:'cp_restaureOk',aucun:'cp_restaureNon',erreur:'cp_restaureErr'};   // réponses de ACHATS.restaurer
const PLUS={
  // PLUS_CLE = achat du magasin (tenu à jour par ACHATS.appliquer) ; darsi-plus-code = code valide, gardé à part : le magasin ne l'efface pas (2026-12-22)
  actif(){if(DEMO)return true;try{return localStorage.getItem(PLUS_CLE)==='1'||!!localStorage.getItem('darsi-plus-code')}catch(e){return false}},
  libre(id){return LECONS_GRATUITES.has(id)},
  peut(id){return this.actif()||this.libre(id)},
  miniLibre(k){return this.actif()||PLUS_MINIS.includes(k)},
  couleurLibre(k){return this.actif()||PLUS_COULEURS.includes(k)},
  async essayer(code){
    const c=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length<8||!crypto.subtle)return false;
    const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(c)))].map(b=>b.toString(16).padStart(2,'0')).join('');
    if(!PLUS_EMPREINTES.includes(h))return false;
    try{localStorage.setItem('darsi-plus-code',c)}catch(e){}return true;
  },
  // Après le déblocage : confettis dorés + du'a (2026-11-30)
  feliciter(apres){
    vibrer([30,40,30]);const z=document.createElement('div');z.id='plus-merci';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');
    z.innerHTML=`<canvas aria-hidden="true"></canvas><div class="pm-in"><img src="pwa/logo-darsi-plus.png" alt="" class="po-logo">
      <h2>${esc(t('pl_merciT'))}</h2><p>${esc(t('pl_merciTxt'))}</p><button class="po-btn" id="pm-ok">${esc(t('pl_merciBtn'))}</button></div>`;
    document.body.appendChild(z);
    const fin=()=>{z.classList.add('sort');setTimeout(()=>{z.remove();if(apres)apres()},300);const e=document.querySelector('.ecran.actif');if(e&&e.id==='e-accueil')dessinerAccueil();else if(e&&e.id==='e-parametres')ouvrirParametres()};
    z.querySelector('#pm-ok').onclick=fin;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const c=z.querySelector('canvas'),x=c.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);
    const W=c.width=innerWidth*dpr,H=c.height=innerHeight*dpr,COUL=['#e8be6e','#f7dca0','#c99a45','#f3eee2','#7b2f63'];
    const P=Array.from({length:120},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*14*dpr,vy:(-6-Math.random()*12)*dpr,
      r:Math.random()*6.28,vr:(Math.random()-.5)*.3,w:(5+Math.random()*6)*dpr,h:(3+Math.random()*4)*dpr,c:COUL[Math.random()*COUL.length|0]}));
    const t0=performance.now();
    (function pas(now){if(!z.isConnected)return;const k=(now-t0)/1000;x.clearRect(0,0,W,H);
      P.forEach(p=>{p.vy+=.32*dpr;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);
        x.globalAlpha=Math.max(0,1-k/3.2);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,Math.abs(Math.cos(p.r*2))*p.h+1);x.restore()});
      if(k<3.3)requestAnimationFrame(pas);else x.clearRect(0,0,W,H)})(t0);
  },
  // Les 3 formules du store (prix lus chez Apple/Google). Prix fondateur affiché jusqu'au Ramadan 1448 (≈ 8/2/2027).
  formules(){
    // Prix du store s'ils sont chargés, sinon les tarifs officiels (2026-12-04 : l'écran ne doit plus montrer l'ancien 9,99 € seul)
    const fond=Date.now()<new Date(2027,1,8).getTime();
    const TARIF={vie:fond?9.99:39.99,an:19.99,mois:2.99};
    const fmt=v=>{try{return new Intl.NumberFormat(S.langue||'fr',{style:'currency',currency:'EUR'}).format(v)}catch(e){return v.toFixed(2).replace('.',',')+' €'}};
    const F=[['vie','cp_vie',''],['an','cp_an','cp_parAn'],['mois','cp_mois','cp_parMois']];
    return `<div class="po-formules">${F.map(([m,n,par],k)=>{const pq=ACHATS.paquet(m),prix=pq&&pq.product?pq.product.priceString:fmt(TARIF[m]);
      return `<button class="po-formule ${k===0?'po-btn':''}" data-formule="${m}"><b>${esc(t(n))}</b><span dir="ltr">${esc(prix)}${par?' '+esc(t(par)):''}</span>${m==='vie'&&fond?`<small>${esc(t('cp_fondateur'))}</small>`:''}</button>`}).join('')}</div>
      <button class="po-lien" id="po-restaurer">${esc(t('cp_restaurer'))}</button>
      <p class="po-legal petit">${esc(t('cp_legal'))} <a href="#" onclick="PLUS.doc('cgu');return false">${esc(t('cp_cgu'))}</a> · <a href="#" onclick="PLUS.doc('confidentialite');return false">${esc(t('cp_conf'))}</a></p>`;
  },
  // Conditions et Confidentialité : la fenêtre se ferme, le document s'ouvre, et « Retour » ramène au même écran avec la fenêtre (2026-12-22)
  // 2026-12-23 : aussi depuis la fenêtre du compte (« Retour » la rouvre) et depuis « Mon compte » (pas de fenêtre : retour normal aux Paramètres)
  doc(k){const e=document.querySelector('.ecran.actif'),d=this._doc={ecran:e?e.id.slice(2):'accueil',y:scrollY,raison:this._raison||null},z=$('plus-offre'),compte=z&&z.querySelector('#cp-tard');if(z)z.remove();
    ouvrirDoc(k);const b=$('e-doc').querySelector('.retour');if(b&&z)b.onclick=()=>{aller(d.ecran);scrollTo(0,d.y);compte?PLUS.proposerCompte():PLUS.offre(d.raison)}},
  // Après l'achat : compte FACULTATIF pour garder l'achat et la progression sur un autre téléphone
  proposerCompte(){
    if(!CPT.fournisseurs().length)return;
    const z=document.createElement('div');z.id='plus-offre';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');
    z.innerHTML=`<div class="po-in"><img src="pwa/logo-darsi-plus.png" alt="" class="po-logo"><h2>${esc(t('cp_propT'))}</h2><p class="po-sous">${esc(t('cp_propTxt'))}</p>
      ${PLUS.boutonsCompte()}<p class="po-info" id="cp-info" hidden></p><button class="po-lien" id="cp-tard">${esc(t('cp_plustard'))}</button></div>`;
    document.body.appendChild(z);const fermer=()=>{z.classList.add('sort');setTimeout(()=>z.remove(),250)};
    z.querySelector('#cp-tard').onclick=fermer;PLUS.brancherCompte(z,fermer);
  },
  // 2026-12-23 : avant les boutons, ce que contient la sauvegarde ; se connecter = être d'accord (elle montre une pratique religieuse)
  boutonsCompte(){return `<p class="cp-note cp-accord">${esc(t('cp_accord'))} <a href="#" onclick="PLUS.doc('confidentialite');return false">${esc(t('doc_confidentialite'))}</a></p>
    <div class="cp-boutons">${CPT.fournisseurs().map(f=>`<button class="cp-btn cp-${f}" data-fourn="${f}">${ic(f==='apple'?'apple':'google','sm')}<span>${esc(t('cp_'+f))}</span></button>`).join('')}</div>${CPT.fournisseurs().includes('apple')?`<p class="cp-note petit">${esc(t('cp_appleNote'))}</p>`:''}`},
  brancherCompte(z,fini){
    z.querySelectorAll('[data-fourn]').forEach(b=>b.onclick=async()=>{
      const info=z.querySelector('#cp-info');
      try{CPT._suite=()=>fini&&fini();const r=await CPT.connecter(b.dataset.fourn);if(r==='ok'&&fini)fini()}
      catch(e){if(info&&!/annul|cancel/i.test(e.message)){info.textContent=t(e.message==='config'||!COMPTE_CFG.googleWeb&&b.dataset.fourn==='google'?'cp_bientot':'cp_erreurCo');info.hidden=false}}});
  },
  // Fenêtre « Darsi Plus » : raison = lecon | ram | famille | couleurs | fin | null
  offre(raison){
    vibrer(12);const ancien=$('plus-offre');if(ancien)ancien.remove();this._raison=raison;
    const L=[['livre',t('pl_l1')],['famille',t('pl_l2')],['etoile',t('pl_l3')],...(miNatif()?[]:[['grille',t('pl_l4')]]),['cle',t('pl_l5')],['coeur',t('pl_l6')]];
    const z=document.createElement('div');z.id='plus-offre';z.setAttribute('role','dialog');z.setAttribute('aria-modal','true');z.setAttribute('aria-label',t('pl_titre'));
    z.innerHTML=`<div class="po-in">
      <img src="pwa/logo-darsi-plus.png" alt="${t('pl_titre')}" class="po-logo">
      ${raison?`<p class="po-raison">${ic('cadenas','sm')} ${esc(t('pl_'+raison))}</p>`:''}
      <p class="po-sous">${esc(t('pl_sous'))}</p>
      <ul class="po-liste">${L.map(([i,x],k)=>`<li style="--k:${k}"><span>${ic(i,'sm')}</span>${esc(x)}</li>`).join('')}</ul>
      ${PLUS.formules()}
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
    const sansCode=CP_OS==='ios';if(sansCode)$('po-jai').hidden=true;   // Apple (règle 3.1.1) : jamais de code sur iPhone
    const montrerCode=()=>{if(sansCode)return;$('po-code').hidden=false;$('po-jai').hidden=true;$('po-saisie').focus()};
    // Achat par le store : à vie / an / mois. Si les prix n'ont pas encore été chargés, on réessaie au clic ;
    // sans store (web), on explique et on propose le code.
    if(ACHATS.pret)$('po-jai').hidden=true;
    if(ACHATS.dispo()&&!ACHATS.pret)ACHATS.demarrer().then(()=>{if(ACHATS.pret&&z.isConnected&&$('po-code').hidden)$('po-jai').hidden=true});
    z.querySelectorAll('[data-formule]').forEach(b=>b.onclick=async()=>{
      if(z.classList.contains('occupe'))return;
      if(!ACHATS.dispo()){$('po-info').textContent=t('pl_bientot');$('po-info').hidden=false;montrerCode();return}
      z.classList.add('occupe');b.classList.add('attente');
      if(!ACHATS.pret)await ACHATS.demarrer();
      const r=ACHATS.pret?await ACHATS.acheter(b.dataset.formule):'erreur';
      z.classList.remove('occupe');b.classList.remove('attente');
      if(r==='ok'){fermer();setTimeout(()=>PLUS.feliciter(()=>CPT.connecte()||PLUS.proposerCompte()),260)}
      else if(r==='erreur'){$('po-info').textContent=t('cp_erreur');$('po-info').hidden=false}});
    z.querySelector('#po-restaurer').onclick=async()=>{
      if(!ACHATS.dispo()){$('po-info').textContent=t('pl_bientot');$('po-info').hidden=false;return}
      const r=await ACHATS.restaurer();if(r==='annule'||!z.isConnected)return;
      $('po-info').textContent=t(PLUS_REST[r]);$('po-info').hidden=false;if(r==='ok')setTimeout(fermer,1200)};
    z.querySelector('#po-jai').onclick=montrerCode;
    const valider=async()=>{const ok=await PLUS.essayer($('po-saisie').value);
      if(!ok){$('po-faux').hidden=false;vibrer([20,60,20]);return}
      fermer();setTimeout(()=>PLUS.feliciter(),260);
      const a=document.querySelector('.ecran.actif');if(a&&a.id==='e-accueil')dessinerAccueil();else if(a&&a.id==='e-parametres')ouvrirParametres();};
    z.querySelector('#po-valider').onclick=valider;
    z.querySelector('#po-saisie').addEventListener('keydown',e=>{if(e.key==='Enter')valider()});
    return false;
  }
};


/* ---------- Aperçu gratuit d'une leçon Plus (2026-12-14) ----------
   Condition QuranEnc : les traductions du Coran ne sont jamais derrière un paiement.
   Sans Darsi Plus, toucher une leçon Plus ouvre ses versets (libres), puis la carte Darsi Plus. */
const PLUS_AP_K=['apTitre','apLibre','apCarteT','apCarte'];
const PLUS_AP={
fr:['Les versets de cette leçon','Les versets du Coran restent libres pour tous.','Le cours et le quiz font partie de Darsi Plus','L\'explication et les {n} questions du quiz.'],
en:['The verses of this lesson','The verses of the Qur\'an stay free for everyone.','The lesson and the quiz are part of Darsi Plus','The explanation and the {n} quiz questions.'],
ar:['آيات هذا الدرس','آيات القرآن متاحة للجميع مجانًا.','الدرس والاختبار من Darsi Plus','الشرح وأسئلة الاختبار ({n}).'],
id:['Ayat-ayat dalam pelajaran ini','Ayat-ayat Al-Qur\'an tetap gratis untuk semua.','Pelajaran dan kuis termasuk Darsi Plus','Penjelasan dan {n} soal kuis.'],
tr:['Bu dersin ayetleri','Kur\'an ayetleri herkes için ücretsiz kalır.','Ders ve test Darsi Plus\'a dahildir','Açıklama ve {n} test sorusu.'],
de:['Die Verse dieser Lektion','Die Verse des Korans bleiben für alle frei.','Lektion und Quiz gehören zu Darsi Plus','Die Erklärung und die {n} Quizfragen.'],
nl:['De verzen van deze les','De verzen van de Koran blijven gratis voor iedereen.','De les en de quiz horen bij Darsi Plus','De uitleg en de {n} quizvragen.'],
es:['Los versículos de esta lección','Los versículos del Corán siguen siendo gratis para todos.','La lección y el quiz forman parte de Darsi Plus','La explicación y las {n} preguntas del quiz.'],
it:['I versetti di questa lezione','I versetti del Corano restano gratuiti per tutti.','La lezione e il quiz fanno parte di Darsi Plus','La spiegazione e le {n} domande del quiz.'],
ru:['Аяты этого урока','Аяты Корана остаются бесплатными для всех.','Урок и викторина входят в Darsi Plus','Объяснение и вопросы викторины ({n}).'],
ms:['Ayat-ayat pelajaran ini','Ayat-ayat al-Quran kekal percuma untuk semua.','Pelajaran dan kuiz ialah sebahagian daripada Darsi Plus','Penerangan dan {n} soalan kuiz.'],
ur:['اس سبق کی آیات','قرآن کی آیات سب کے لیے مفت رہیں گی۔','سبق اور کوئز Darsi Plus کا حصہ ہیں','وضاحت اور کوئز کے {n} سوالات۔'],
bn:['এই পাঠের আয়াতসমূহ','কুরআনের আয়াত সবার জন্য বিনামূল্যে থাকবে।','পাঠ ও কুইজ Darsi Plus-এর অংশ','ব্যাখ্যা ও কুইজের {n}টি প্রশ্ন।'],
fa:['آیات این درس','آیات قرآن برای همه رایگان می‌ماند.','درس و آزمون بخشی از Darsi Plus است','توضیح و {n} پرسش آزمون.'],
ha:['Ayoyin wannan darasi','Ayoyin Alƙur\'ani kyauta ne ga kowa.','Darasi da tambayoyi suna cikin Darsi Plus','Bayani da tambayoyi {n}.'],
sw:['Aya za somo hili','Aya za Qur\'ani zinabaki bure kwa wote.','Somo na maswali ni sehemu ya Darsi Plus','Maelezo na maswali {n} ya chemsha bongo.']};
for(const l in PLUS_AP)if(I18N[l])PLUS_AP_K.forEach((k,i)=>{I18N[l]['pl_'+k]=PLUS_AP[l][i]});
function plVersetsDe(id){const L=lecon(id),k=new Set();
  (L.sources||[]).forEach(x=>x.startsWith('q:')&&k.add(x));(L.quiz||[]).forEach(q=>(q.s||[]).forEach(x=>x.startsWith('q:')&&k.add(x)));
  return [...k].filter(x=>QURAN[x.slice(2)])}
function plApercu(id,retour){
  const L=lecon(id),m=LECONS.find(l=>l.id===id),V=plVersetsDe(id);
  if(!L||!m||!V.length)return PLUS.offre('lecon');
  vibrer(8);
  $('e-lecon').innerHTML=boutonRetour(retour||"aller('accueil')")+`<div class="lecon">
    <div class="surtitre">${ic(CATS[m.cat],'sm')} ${esc(nomCat(m.cat))}<span class="pl-badge">Plus</span></div><h2>${esc(L.titre)}</h2>
    <div class="frise"></div>
    <div class="surtitre" style="margin-top:6px">${ic('livre','sm')} ${esc(t('pl_apTitre'))}</div>
    <p class="petit" style="margin:4px 0 10px">${esc(t('pl_apLibre'))}</p>
    ${rendreSources(V)}
    <div class="carte pl-apercu-carte" onclick="PLUS.offre('lecon')" style="margin-top:18px;display:flex;gap:12px;align-items:center;cursor:pointer">
      <div class="pastille grande">${ic('cadenas','lg')}</div>
      <div style="flex:1"><b>${esc(t('pl_apCarteT'))}</b><div class="petit">${esc(t('pl_apCarte',{n:questionsDe(id).length}))}</div></div></div>
    </div><div class="bas"><button class="btn" onclick="PLUS.offre('lecon')">${esc(t('pl_voir'))}</button></div>`;
  aller('lecon');window.scrollTo(0,0);
}
/* ---------- Leçons ---------- */
const _plOuvrirLecon=ouvrirLecon;
ouvrirLecon=function(id,ram=null,retour=null){if(!PLUS.peut(id))return plApercu(id,retour);return _plOuvrirLecon(id,ram,retour)};
// Leçon du jour : sans Darsi Plus, la prochaine leçon gratuite
const _plProchaine=prochaineLecon;
prochaineLecon=function(){if(PLUS.actif())return _plProchaine();const A=S.acquis||{},L=ORDRE.filter(id=>!fait(id)&&PLUS.libre(id));return L.find(id=>!A[id])||L[0]||null};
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
    b.classList.add('pl-verrou');if(!connu(id))b.innerHTML=ic('cadenas','sm');b.disabled=false;b.onclick=()=>plApercu(id,'ouvrirChemin()')});
};
const _plTheme=ouvrirTheme;
ouvrirTheme=function(k){_plTheme(k);if(PLUS.actif())return;
  const arr=parTheme(k);
  document.querySelectorAll('#e-theme .ligne-lecon').forEach((b,i)=>{const l=arr[i];if(!l||PLUS.libre(l.id))return;
    b.classList.remove('verrou');b.classList.add('pl-verrou');b.onclick=()=>plApercu(l.id,`ouvrirTheme('${k}')`);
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
  // Achetée : la carte descend sous « Informations » (plus besoin de la voir en haut). Sinon, juste sous le profil.
  const cartes=[...document.querySelectorAll('#e-parametres .carte')],info=cartes.find(c=>c.querySelector('[onclick^="ouvrirDoc"]'));
  const ou=a&&info?info:cartes[0];if(ou)ou.insertAdjacentHTML('afterend',carte);
  // Mon compte (2026-12-03) : facultatif, appli des stores seulement
  if(CPT.fournisseurs().length){const se=CPT.session(),F={apple:'Apple',google:'Google'};
    const cc=`<div class="carte cp-carte" id="p-compte"><h3 class="titre-carte">${ic('profil','sm')} ${esc(t('cp_compte'))}</h3>${se
      ?`<p><b>${esc(t('cp_avec',{f:F[se.f]||se.f}))}</b>${se.mail?`<br><span class="petit" dir="ltr">${esc(se.mail)}</span>`:''}<br><span class="petit" id="cp-etat">${esc(t(cpSauvee()?'cp_sauve':'cp_sauveAtt'))}</span></p>${se.f==='apple'?`<p class="cp-note petit">${esc(t('cp_appleNote'))}</p>`:''}
        <button class="btn sec" id="cp-deco">${esc(t('cp_deco'))}</button> <button class="po-lien cp-suppr" id="cp-suppr">${esc(t('cp_suppr'))}</button>`
      :`<p class="petit">${esc(t('cp_sans'))}</p>${PLUS.boutonsCompte()}<p class="po-info" id="cp-info" hidden></p>`}
      ${!a&&ACHATS.dispo()?`<button class="po-lien" id="cp-restaurer">${esc(t('cp_restaurer'))}</button>`:''}</div>`;
    const pp=$('p-plus');if(pp)pp.insertAdjacentHTML('afterend',cc);
    const c=$('p-compte');if(c){
      if(!se)PLUS.brancherCompte(c,()=>ouvrirParametres());
      // Pas encore sauvegardé : on réessaie tout de suite, et la phrase suit le vrai résultat (2026-12-22)
      if(se&&!cpSauvee())cpEnvoyer().then(()=>{const e=$('cp-etat');if(e&&cpSauvee())e.textContent=t('cp_sauve')}).catch(()=>{});
      const d=$('cp-deco');if(d)d.onclick=async()=>{await CPT.deconnecter();ouvrirParametres()};
      // 2026-12-23 : la question dit aussi, s'il y a un groupe, que la place y est effacée ; le serveur peut mettre quelques secondes : pas de 2e appui
      const x=$('cp-suppr');if(x)x.onclick=async()=>{if(!confirm(t('cp_supprQ')+(S.gl?'\n\n'+t('cp_supprGl'):'')))return;x.disabled=true;x.style.opacity=.5;try{await CPT.supprimer()}catch(e){alert(t('imamErreur'))}ouvrirParametres()};
      const r=$('cp-restaurer');if(r)r.onclick=async()=>{const r=await ACHATS.restaurer();if(r!=='annule')alert(t(PLUS_REST[r]));ouvrirParametres()};}
  }
  if(!a)document.querySelectorAll('#choix-theme button').forEach(b=>{if(!PLUS.couleurLibre(b.dataset.th)&&!b.querySelector('.pl-cad')){b.classList.add('pl-verrou');b.querySelector('.th-rond').insertAdjacentHTML('beforeend',PL_CADENAS())}});
  if(!a)document.querySelectorAll('#choix-icone button').forEach(b=>{if(!PLUS.miniLibre(b.dataset.ic)&&!b.querySelector('.pl-cad')){b.classList.add('pl-verrou');b.style.position='relative';b.insertAdjacentHTML('beforeend',PL_CADENAS())}});
};

// L'accueil a déjà été dessiné par app.js : on le redessine avec les règles Darsi Plus
if($('e-accueil').classList.contains('actif'))dessinerAccueil();

// 2026-12-03 : abonnements en plus de l'achat à vie → textes qui ne promettent plus « à vie » pour tout le monde
const PLUS_TXT2={
fr:['À vie en un seul achat, ou par abonnement sans engagement','Darsi Plus est à toi. En soutenant Darsi, tu aides à transmettre une science utile à d\'autres familles. Qu\'Allah t\'en récompense, place cela dans la balance de tes bonnes actions et bénisse ton apprentissage.'],
en:['For life in one purchase, or by subscription you can cancel anytime','Darsi Plus is yours. By supporting Darsi, you help pass beneficial knowledge on to other families. May Allah reward you, place this on your scale of good deeds and bless your learning.'],
ar:['مدى الحياة بشراء واحد، أو باشتراك دون التزام','درسي بلس لك. بدعمك لدرسي تساهم في نشر علم نافع لعائلات أخرى. جزاك الله خيرًا، وجعل ذلك في ميزان حسناتك، وبارك في تعلّمك.'],
id:['Seumur hidup dengan sekali beli, atau berlangganan tanpa ikatan','Darsi Plus milikmu. Dengan mendukung Darsi, kamu membantu menyebarkan ilmu yang bermanfaat kepada keluarga lain. Semoga Allah membalasmu, menjadikannya dalam timbangan amal baikmu, dan memberkahi belajarmu.'],ms:["Seumur hidup dengan sekali beli, atau langganan tanpa ikatan","Darsi Plus milik anda. Dengan menyokong Darsi, anda membantu menyebarkan ilmu yang bermanfaat kepada keluarga lain. Semoga Allah membalas anda, menjadikannya dalam timbangan amal kebaikan anda, dan memberkati pembelajaran anda."],ur:["ایک خریداری میں تاحیات، یا سبسکرپشن کے ذریعے جسے کبھی بھی ختم کیا جا سکتا ہے","Darsi Plus آپ کا ہے۔ Darsi کی مدد کر کے آپ نفع بخش علم دوسرے خاندانوں تک پہنچانے میں حصہ لیتے ہیں۔ اللہ آپ کو اس کا اجر دے، اسے آپ کی نیکیوں کے پلڑے میں رکھے اور آپ کے سیکھنے میں برکت دے۔"],bn:["একবার কিনে আজীবন, অথবা যেকোনো সময় বাতিলযোগ্য সাবস্ক্রিপশন","Darsi Plus আপনার। Darsi-কে সহায়তা করে আপনি উপকারী জ্ঞান অন্য পরিবারগুলোর কাছে পৌঁছে দিতে সাহায্য করছেন। আল্লাহ আপনাকে এর প্রতিদান দিন, একে আপনার নেক আমলের পাল্লায় রাখুন এবং আপনার শেখায় বরকত দিন।"],fa:["مادام‌العمر با یک خرید، یا با اشتراکی که هر وقت بخواهید لغو می‌شود","Darsi Plus از آنِ شماست. با حمایت از Darsi، به رساندن دانش سودمند به خانواده‌های دیگر کمک می‌کنید. خدا پاداشتان دهد، آن را در ترازوی کارهای نیکتان قرار دهد و به آموختنتان برکت دهد."],ru:["Навсегда одной покупкой или по подписке, которую можно отменить в любой момент","Darsi Plus ваш. Поддерживая Darsi, вы помогаете передавать полезное знание другим семьям. Да вознаградит вас Аллах, да положит это на весы ваших добрых дел и да благословит вашу учёбу."],ha:["Har abada da saya sau ɗaya, ko ta biyan kuɗi da za a iya dakatarwa a kowane lokaci","Darsi Plus naka ne. Ta hanyar tallafa wa Darsi, kana taimakawa wajen isar da ilimi mai amfani ga wasu iyalai. Allah Ya saka maka, Ya sanya shi a ma'aunin ayyukanka nagari, Ya kuma albarkaci karatunka."],sw:["Maisha yote kwa ununuzi mmoja, au kwa usajili unaoweza kusitishwa wakati wowote","Darsi Plus ni yako. Kwa kuiunga mkono Darsi, unasaidia kufikisha elimu yenye manufaa kwa familia nyingine. Allah akulipe, aliweke katika mizani ya matendo yako mema na abariki masomo yako."],
tr:['Tek seferlik alımla ömür boyu ya da taahhütsüz abonelikle','Darsi Plus artık senin. Darsi\'yi destekleyerek faydalı ilmin başka ailelere ulaşmasına yardım ediyorsun. Allah seni mükâfatlandırsın, bunu iyiliklerinin terazisine koysun ve öğrenmeni bereketli kılsın.'],
de:['Lebenslang mit einem Kauf oder im jederzeit kündbaren Abo','Darsi Plus gehört dir. Indem du Darsi unterstützt, hilfst du, nützliches Wissen an andere Familien weiterzugeben. Möge Allah dich belohnen, es auf die Waage deiner guten Taten legen und dein Lernen segnen.'],
nl:['Levenslang met één aankoop, of met een abonnement dat je altijd kunt stoppen','Darsi Plus is van jou. Door Darsi te steunen help je nuttige kennis door te geven aan andere gezinnen. Moge Allah je belonen, het op de weegschaal van je goede daden leggen en je leren zegenen.'],
es:['De por vida con una sola compra, o con una suscripción sin permanencia','Darsi Plus es tuyo. Al apoyar Darsi, ayudas a transmitir un saber útil a otras familias. Que Allah te recompense, lo ponga en la balanza de tus buenas obras y bendiga tu aprendizaje.'],
it:['A vita con un solo acquisto, o con un abbonamento senza vincoli','Darsi Plus è tuo. Sostenendo Darsi aiuti a trasmettere un sapere utile ad altre famiglie. Che Allah ti ricompensi, lo ponga sulla bilancia delle tue buone azioni e benedica il tuo apprendimento.']};
for(const l in PLUS_TXT2)if(I18N[l]){I18N[l].pl_l5=PLUS_TXT2[l][0];I18N[l].pl_merciTxt=PLUS_TXT2[l][1]}

// Achats du store : préparés au démarrage (sans bloquer l'affichage)
ACHATS.demarrer();

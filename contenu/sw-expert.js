/* Darsi — maswali ya MTAALAMU yenye majibu mengi (Kiswahili), traduit du français le 2026-12-07. À faire relire.
   b = orodha ya majibu sahihi. Chagua majibu yote sahihi, na hayo tu. Maswali 2 kwa kila somo, kama nyongeza ya jaribio la maswali 10. */
'use strict';
CONTENU.sw.experts={
'r-bienvenue':[
 {q:"Kati ya miezi hii, ipi ni ya kalenda ya Kiislamu (ya Hijria)?",c:["Shawwal","Rajab","Muharram","Tishrin al-awwal","Kanun ath-thani"],b:[0,1,2],e:"Tishrin al-awwal na Kanun ath-thani ni majina ya Kisiria ya miezi ya kalenda ya Gregori, yanayotumika Mashariki ya Kati: si miezi ya Hijria.",s:['f:mois']},
 {q:"Ni kauli zipi kuhusu mwezi wa Ramadhani zilizo sahihi?",c:["Ni mwezi wa 9 wa Hijria","Kuteremshwa kwa Qur'ani kulianza ndani yake","Mwanzo wake unategemea mwezi mwandamo","Daima huanza tarehe 1 Shaaban","Daima huwa na siku 30 kamili"],b:[0,1,2],e:"Mwezi wa kuandama huwa na siku 29 au 30 na tarehe yake hubadilika kila mwaka.",s:['q:2:185','h:croissant']}],
'r-jeuner':[
 {q:"Ni nani anayeruhusiwa kutofunga katika Ramadhani, kwa sharti la kulipa siku hizo baadaye?",c:["Mgonjwa","Msafiri","Mwanamke aliye katika hedhi","Anayesoma Qur'ani mchana kutwa","Aliye na kiu tu wakati wa joto"],b:[0,1,2],e:"Hizi ndizo ruhusa za muda zilizowekwa na Qur'ani na Sunna.",s:['q:2:184','h:regles']},
 {q:"Kwa mujibu wa wanazuoni, ni masharti gani yanayofanya saumu ya Ramadhani kuwa faradhi?",c:["Kuwa Muislamu","Kuwa amebalehe","Kuwa na akili timamu","Kuwa amehiji","Kujua kusoma Kiarabu"],b:[0,1,2],e:"Pia ni lazima mtu awe na uwezo wa kufunga.",s:['f:conditions']}],
'r-rompt':[
 {q:"Kati ya matendo haya yakifanywa kwa makusudi mchana wa Ramadhani, yapi yanavunja saumu?",c:["Kula","Kunywa","Kujamiiana","Kutawadha","Kunusa manukato ya miski"],b:[0,1,2],e:"Kutawadha au kunusa manukato hakuvunji saumu.",s:['q:2:187']},
 {q:"Ni kauli zipi kuhusu saumu ya Ramadhani zilizo sahihi?",c:["Huanza alfajiri","Huisha jua linapozama","Kula kwa kusahau hakuibatilishi","Huanza adhuhuri","Mtu anaweza kunywa baada ya swala ya Alasiri"],b:[0,1,2],e:"Kuanzia alfajiri hadi jua linapozama; kusahau hakuibatilishi saumu.",s:['q:2:187','h:oubli']}],
'r-suhur':[
 {q:"Mtume ﷺ alifuturu kwa kitu gani, kwa mujibu wa hadithi ya Anas?",c:["Tende mbichi","Tende kavu","Mafunda machache ya maji","Maziwa ya ngamia","Asali"],b:[0,1,2],e:"Kwa mpangilio huu: tende mbichi, zisipokuwepo kavu, zisipokuwepo maji.",s:['h:dattes']},
 {q:"Ni kauli zipi kuhusu daku na futari zilizo sahihi?",c:["Daku ina baraka","Inapendekezwa kuharakisha futari","Daku huliwa kabla ya alfajiri","Futari huliwa adhuhuri","Daku imekatazwa"],b:[0,1,2],e:"Daku kabla ya alfajiri, futari mara tu jua linapozama.",s:['h:suhur','h:hater']}],
'r-merites':[
 {q:"Ni vyakula gani vinavyotajwa katika hadithi ya Ibn Umar kwa ajili ya zaka al-Fitr?",c:["Tende","Shayiri","Mchele","Kuskusi","Maziwa ya ngamia"],b:[0,1],e:"Pishi (sa') moja ya tende au pishi moja ya shayiri.",s:['h:fitr']},
 {q:"Kwa mujibu wa hadithi ya Ibn Abbas, malengo ya zaka al-Fitr ni yapi?",c:["Kumtakasa mfungaji kutokana na maneno ya upuuzi","Kuwalisha maskini","Kuchukua nafasi ya swala ya Idi","Kuwalipa waadhini","Kuchukua nafasi ya saumu"],b:[0,1],e:"Inamtakasa mfungaji na kuwalisha maskini.",s:['h:fitr_but']}],
'r-nuits':[
 {q:"Mtume ﷺ alifanya nini katika siku kumi za mwisho na masiku kumi ya mwisho ya Ramadhani?",c:["Alikesha usiku akiswali","Aliwaamsha watu wa nyumbani kwake","Alikaa itikafu msikitini","Alisafiri kwa biashara","Aliacha kufunga"],b:[0,1,2],e:"Alizidisha juhudi katika ibada.",s:['h:dixnuits','h:itikaf']},
 {q:"Ni kauli zipi kuhusu tarawehe zilizo sahihi?",c:["Ni swala ya usiku wa Ramadhani","Si faradhi","Mtume ﷺ aliiswali kwa jamaa kwa usiku kadhaa","Ni swala ya sita ya faradhi","Huswaliwa kabla ya Alfajiri tu"],b:[0,1,2],e:"Aliacha kuiongoza kwa jamaa kwa kuhofia isije ikafaradhishwa.",s:['h:tarawih','h:qiyam']}],
'r-qadr':[
 {q:"Kwa mujibu wa sura Al-Qadr, ni kauli zipi kuhusu Usiku wa Cheo zilizo sahihi?",c:["Ni bora kuliko miezi elfu","Malaika na Roho hushuka ndani yake","Ni amani mpaka kuchomoza alfajiri","Hutokea mwezi wa Muharram","Hutokea usiku wa Idi"],b:[0,1,2],e:"Hizi ni aya ya 3, 4 na 5 za sura Al-Qadr.",s:['q:97:3','q:97:4','q:97:5']},
 {q:"Kati ya masiku haya, yapi ni masiku ya witiri katika masiku kumi ya mwisho ya Ramadhani?",c:["Usiku wa 21","Usiku wa 25","Usiku wa 27","Usiku wa 22","Usiku wa 15"],b:[0,1,2],e:"Masiku ya witiri: 21, 23, 25, 27 na 29.",s:['h:qadr']}],
'r-aid':[
 {q:"Sikukuu mbili (Idi) za Uislamu ni zipi?",c:["Idi al-Fitr","Idi al-Adha","Siku ya Arafa","Tarehe 1 Muharram","Tarehe 17 Ramadhani"],b:[0,1],e:"Siku ya Arafa ni siku kubwa, lakini si Idi.",s:['f:aid']},
 {q:"Sunna inapendekeza nini kuhusiana na Idi al-Fitr?",c:["Kula tende chache kabla ya swala","Kutoa zaka al-Fitr kabla ya swala","Kufunga baadaye siku sita za Shawwal","Kufunga siku ya Idi","Kutoa zaka al-Fitr baada ya swala"],b:[0,1,2],e:"Siku ya Idi hakuna kufunga: ni siku ya sikukuu.",s:['h:aid_dattes','h:fitr','h:shawwal']}],
'p-piliers':[
 {q:"Ni zipi kati ya hizi ni sehemu ya nguzo tano za Uislamu?",c:["Shahada","Zaka","Hija","Udhu","Kuitembelea Madina"],b:[0,1,2],e:"Udhu ni sharti la swala, si nguzo.",s:['h:piliers']},
 {q:"Ni zipi kati ya hizi pia ni sehemu ya nguzo tano za Uislamu?",c:["Swala","Saumu ya Ramadhani","Itikafu","Tarawehe","Sadaka"],b:[0,1],e:"Itikafu, tarawehe na sadaka zinapendekezwa, lakini si nguzo.",s:['h:piliers']}],
'p-shahada':[
 {q:"Shahada ina nini ndani yake?",c:["Kushuhudia kwamba hakuna mungu apasaye kuabudiwa ila Allah","Kushuhudia kwamba Muhammad ﷺ ni Mtume wa Allah","Faradhi ya kuhiji","Orodha ya Mitume","Idadi ya swala"],b:[0,1],e:"Shahada ina sehemu mbili.",s:['f:shahada']},
 {q:"Kwa mujibu wa sura Al-Ikhlas, ni kauli zipi kuhusu Allah zilizo sahihi?",c:["Yeye ni Mmoja","Hakuzaa","Hakuzaliwa","Ana anayelingana Naye","Anawahitaji wengine"],b:[0,1,2],e:"“Wala hana anaye fanana naye hata mmoja.” (Ali Muhsin Al-Barwani, 112:4)",s:['q:112:1','q:112:3','q:112:4']}],
'p-priere':[
 {q:"Ni swala zipi za faradhi zenye rakaa 4?",c:["Adhuhuri","Alasiri","Isha","Alfajiri","Magharibi"],b:[0,1,2],e:"Alfajiri ina rakaa 2 na Magharibi ina 3.",s:['f:rakat']},
 {q:"Ni kauli zipi kuhusu swala zilizo sahihi?",c:["Mtu huswali akielekea Al-Kaaba","Imefaradhishwa kwa nyakati maalum","Adhana hutangaza wakati wake","Huswaliwa mara moja kwa wiki","Mtu huswali akielekea Madina"],b:[0,1,2],e:"Mara tano kwa siku, ukielekea qibla.",s:['q:2:144','q:4:103']}],
'p-ablutions':[
 {q:"Kwa mujibu wa aya ya 6 ya sura Al-Ma'ida, ni nini kinachooshwa wakati wa kutawadha?",c:["Uso","Mikono hadi kwenye viwiko","Miguu hadi kwenye vifundo","Mgongo","Magoti"],b:[0,1,2],e:"Kichwa hupanguswa tu kwa mikono iliyolowa maji.",s:['q:5:6']},
 {q:"Ni kauli zipi kuhusu sura Al-Fatiha zilizo sahihi?",c:["Ina aya 7","Husomwa katika kila rakaa","Ni sura ya kwanza ya Qur'ani","Ni sura ndefu kuliko zote","Husomwa siku ya Ijumaa tu"],b:[0,1,2],e:"Sura ndefu kuliko zote ni Al-Baqara.",s:['q:15:87','h:fatiha']}],
'p-zakat':[
 {q:"Kwa mujibu wa Qur'ani, ni nani walio miongoni mwa wanaostahiki zaka?",c:["Mafakiri","Maskini","Msafiri aliyekwama","Matajiri zaidi wa mji","Wafanyabiashara waliofanikiwa"],b:[0,1,2],e:"Aya ya 60 ya sura At-Tawba inataja makundi manane.",s:['q:9:60']},
 {q:"Ni kauli zipi kuhusu zaka ya pesa zilizo sahihi?",c:["Kiwango chake ni 2.5 %","Inawajibika mali ikifikia nisab","Akiba lazima ikae mwaka mmoja wa Hijria","Ni ya hiari","Hulipwa kila Ijumaa"],b:[0,1,2],e:"Zaka ni faradhi; sadaka ni ya hiari.",s:['f:zakat']}],
'p-hajj':[
 {q:"Ni ibada zipi zilizo sehemu ya Hija?",c:["Kusimama Arafa","Tawafu kuizunguka Al-Kaaba","Sa'yi kati ya Safa na Marwa","Itikafu ya siku kumi","Saumu ya siku thelathini"],b:[0,1,2],e:"Itikafu na saumu ya siku thelathini vinahusiana na Ramadhani.",s:['f:hajj','q:2:158']},
 {q:"Ni kauli zipi kuhusu Hija zilizo sahihi?",c:["Hufanyika mwezi wa Dhul-Hijja","Ni faradhi mara moja maishani kwa mwenye uwezo","Idi al-Adha hutokea wakati wa Hija","Hufanyika wakati wa Ramadhani","Hufanyika Madina"],b:[0,1,2],e:"Hija hufanyika Makka na maeneo yanayoizunguka.",s:['q:3:97','f:hajj']}],
'c-coran':[
 {q:"Ni kauli zipi kuhusu kuteremshwa kwa Qur'ani zilizo sahihi?",c:["Kulianza katika pango la Hira","Kulifikishwa na Malaika Jibril","Kulichukua takriban miaka 23","Kulianza Madina","Kulichukua mwaka mmoja"],b:[0,1,2],e:"Kulianza karibu na Makka, Mtume ﷺ alipokuwa na umri wa miaka 40.",s:['h:hira','h:vie']},
 {q:"Ni takwimu zipi kuhusu Qur'ani zilizo sahihi?",c:["Sura 114","Juzuu 30","Aya 6,236 kwa hesabu iliyoenea zaidi","Sura 99","Juzuu 12"],b:[0,1,2],e:"99 ni idadi inayojulikana ya majina mazuri kabisa ya Allah, si ya sura.",s:['f:coran']}],
'c-sourates':[
 {q:"Ni kauli zipi kuhusu sura zilizo sahihi?",c:["Al-Baqara ndiyo ndefu kuliko zote","Al-Kawthar ndiyo fupi kuliko zote","An-Nas ndiyo ya mwisho","Al-Fatiha ndiyo ndefu kuliko zote","At-Tawba huanza kwa Bismillah"],b:[0,1,2],e:"At-Tawba ndiyo sura pekee isiyoanza kwa Bismillah.",s:['f:coran','f:tawba']},
 {q:"Kati ya sura hizi, zipi zinaitwa kwa jina la Mtume au la mtu?",c:["Yusuf","Maryam","Ibrahim","Al-Baqara","Al-Kawthar"],b:[0,1,2],e:"Al-Baqara maana yake ni “Ng'ombe”, Al-Kawthar ni “Kheri nyingi”.",s:['q:12:3','q:19:16','q:14:39']}],
'c-ikhlas':[
 {q:"Kwa mujibu wa Ayat al-Kursi, ni kauli zipi kuhusu Allah zilizo sahihi?",c:["Hashikwi na usingizi mwepesi wala usingizi","Yeye ni Aliye Hai","Kursi Yake imeenea mbingu na ardhi","Anahitaji kupumzika","Viumbe vinaijua elimu Yake yote"],b:[0,1,2],e:"Hawaijui chochote katika elimu Yake ila kwa atakalo.",s:['q:2:255']},
 {q:"Ni kauli zipi kuhusu sura Al-Ikhlas zilizo sahihi?",c:["Ina aya 4","Ni sawa na theluthi ya Qur'ani","Inathibitisha upweke wa Allah","Ni sura ndefu kuliko zote","Inasimulia vita vya Badr"],b:[0,1,2],e:"Ni mojawapo ya sura fupi zaidi na zinazosomwa zaidi.",s:['h:ikhlas','q:112:1']}],
'pr-adam':[
 {q:"Ni kauli zipi kuhusu Adam zilizo sahihi?",c:["Yeye ni mwanadamu wa kwanza","Allah alimfundisha majina ya vitu vyote","Malaika walimsujudia, isipokuwa Iblis","Alijenga safina","Alizaliwa Misri"],b:[0,1,2],e:"Ni Nuhu aliyejenga safina.",s:['q:2:31','q:2:34']},
 {q:"Ni kauli zipi kuhusu Nuhu zilizo sahihi?",c:["Alikaa miaka 950 kati ya watu wake","Alijenga safina","Mwanawe alikataa kupanda safina","Alimezwa na samaki","Alijenga Al-Kaaba"],b:[0,1,2],e:"Ni Yunus aliyemezwa na samaki.",s:['q:29:14','q:11:37','q:11:43']}],
'pr-ibrahim':[
 {q:"Ni kauli zipi kuhusu Ibrahim zilizo sahihi?",c:["Allah aliufanya moto kuwa baridi kwa ajili yake","Qur'ani inamwita rafiki mwandani wa Allah","Aliinua misingi ya Al-Kaaba pamoja na Ismail","Alipewa Taurati","Alikuwa mfalme wa Misri"],b:[0,1,2],e:"Taurati iliteremshwa kwa Musa.",s:['q:21:69','q:4:125','q:2:127']},
 {q:"Ni nani wana wa Ibrahim wanaotajwa katika Qur'ani?",c:["Ismail","Is-haq","Yakub","Musa","Yunus"],b:[0,1],e:"Yakub ni mjukuu wa Ibrahim, mwana wa Is-haq.",s:['q:14:39']}],
'pr-yunus':[
 {q:"Ni kauli zipi kuhusu Mitume hawa zilizo sahihi?",c:["Yunus alimezwa na samaki mkubwa","Yusuf alitupwa kisimani na ndugu zake","Sulaiman alielewa lugha ya sisimizi","Yusuf alijenga safina","Sulaiman alimezwa na samaki"],b:[0,1,2],e:"Kila Mtume ana kisa chake katika Qur'ani.",s:['q:37:142','q:12:15','q:27:18']},
 {q:"Katika ndoto yake ya utotoni, Yusuf aliona nini kikimsujudia?",c:["Nyota kumi na moja","Jua","Mwezi","Milima","Malaika"],b:[0,1,2],e:"Nyota kumi na moja, jua na mwezi.",s:['q:12:4']}],
'pr-musa':[
 {q:"Ni miujiza au matukio gani yanayohusiana na Mtume Musa?",c:["Fimbo yake iligeuka nyoka","Bahari ilipasuka","Allah alizungumza naye moja kwa moja","Alizungumza akiwa mtoto mchanga","Aliokolewa na moto"],b:[0,1,2],e:"Isa ndiye aliyezungumza akiwa mtoto mchanga; Ibrahim ndiye aliyeokolewa na moto.",s:['q:20:20','q:26:63','q:4:164']},
 {q:"Ni kauli zipi kuhusu utoto wa Musa zilizo sahihi?",c:["Mama yake alimweka mtoni","Watu wa Firauni walimwokota","Alizaliwa Misri","Alizaliwa Makka","Alilelewa na Ibrahim"],b:[0,1,2],e:"Allah alimkuza ndani ya nyumba ya Firauni mwenyewe.",s:['q:28:7','q:28:8']}],
'pr-isa':[
 {q:"Kwa mujibu wa Qur'ani, ni kauli zipi kuhusu Isa zilizo sahihi?",c:["Alizaliwa bila baba","Alizungumza akiwa mtoto mchanga","Alipewa Injili","Yeye ni Mtume wa mwisho","Alijenga Al-Kaaba"],b:[0,1,2],e:"Mtume wa mwisho ni Muhammad ﷺ.",s:['q:3:59','q:19:30','q:5:46']},
 {q:"Ni kauli zipi kuhusu Maryam zilizo sahihi?",c:["Allah alimchagua juu ya wanawake wa walimwengu","Kuna sura inayoitwa kwa jina lake","Ndiye mwanamke pekee aliyetajwa kwa jina katika Qur'ani","Alikuwa mke wa Firauni","Alikuwa malkia wa Saba"],b:[0,1,2],e:"Mke wa Firauni na malkia wa Saba wametajwa bila majina yao.",s:['q:3:42','f:maryam']}],
'pr-muhammad':[
 {q:"Ni kauli zipi kuhusu utoto wa Mtume ﷺ zilizo sahihi?",c:["Alizaliwa Makka","Alifiwa na mama yake akiwa na miaka 6","Alilelewa na ami yake Abu Talib","Alizaliwa Madina","Baba yake alimlea hadi miaka 20"],b:[0,1,2],e:"Baba yake alifariki kabla hajazaliwa.",s:['f:sira']},
 {q:"Ni umri upi ulio sahihi katika maisha ya Mtume ﷺ?",c:["Miaka 40 wakati wa wahyi wa kwanza","Miaka 63 alipofariki","Miaka 25 alipomuoa Khadija","Miaka 13 wakati wa wahyi wa kwanza","Miaka 90 alipofariki"],b:[0,1,2],e:"Baada ya hapo alikaa miaka 13 Makka na miaka 10 Madina.",s:['h:vie','f:debuts']}],
'pr-livres':[
 {q:"Ni uhusiano upi kati ya Kitabu na Mtume ulio sahihi?",c:["Taurati na Musa","Zaburi na Daudi","Injili na Isa","Qur'ani na Ibrahim","Injili na Nuhu"],b:[0,1,2],e:"Qur'ani iliteremshwa kwa Muhammad ﷺ.",s:['q:5:44','q:4:163','q:5:46']},
 {q:"Ni zipi kati ya hizi ni sehemu ya nguzo sita za imani?",c:["Kuamini Malaika","Kuamini Vitabu vilivyoteremshwa","Kuamini Siku ya Mwisho","Kuhiji","Kutoa zaka"],b:[0,1,2],e:"Hija na zaka ni nguzo za Uislamu, si za imani.",s:['h:jibril']}],
'h-khadija':[
 {q:"Ni nani walio miongoni mwa Waislamu wa kwanza kabisa?",c:["Khadija","Abu Bakr","Ali ibn Abi Talib","Abu Lahab","Abu Jahl"],b:[0,1,2],e:"Abu Lahab na Abu Jahl walikuwa miongoni mwa maadui wakubwa wa Uislamu.",s:['f:debuts']},
 {q:"Ni kauli zipi kuhusu Khadija zilizo sahihi?",c:["Alikuwa mfanyabiashara","Alikuwa wa kwanza kuuamini ujumbe","Alimpeleka Mtume ﷺ kwa Waraqa ibn Nawfal","Alikuwa binti wa Abu Bakr","Alikuwa khalifa wa kwanza"],b:[0,1,2],e:"Binti wa Abu Bakr ni Aisha.",s:['h:hira','f:debuts']}],
'h-hegire':[
 {q:"Ni kauli zipi kuhusu Hijra zilizo sahihi?",c:["Ilitokea mwaka 622","Mtume ﷺ alijificha katika pango la Thawr","Abu Bakr alikuwa pamoja naye","Ilielekea Yerusalemu","Inaashiria kuzaliwa kwa Mtume ﷺ"],b:[0,1,2],e:"Hijra ilikuwa kutoka Makka kwenda Madina.",s:['f:hegire','q:9:40']},
 {q:"Ni maana zipi zilizo sahihi?",c:["Ansar: wakazi wa Madina waliowapokea Waislamu","Muhajirun: wahamiaji waliotoka Makka","Yathrib: jina la zamani la Madina","Ansar: maadui wa Makka","Yathrib: jina la zamani la Makka"],b:[0,1,2],e:"Ansar maana yake ni “Wasaidizi”, Muhajirun ni “Wahamiaji”.",s:['q:9:100','q:33:13']}],
'h-badr':[
 {q:"Ni kauli zipi kuhusu vita vya Badr zilizo sahihi?",c:["Vilitokea Ramadhani","Waislamu walikuwa takriban 313","Allah aliwasaidia kwa Malaika","Waislamu walikuwa 10,000","Vilitokea mwaka wa 8"],b:[0,1,2],e:"10,000 na mwaka wa 8 vinahusu ufunguzi wa Makka.",s:['f:badr','q:8:9']},
 {q:"Qur'ani inaielezaje Badr?",c:["Siku ya Upambanuzi (al-Furqan)","Ushindi wakati Waislamu walikuwa dhaifu","Msaada wa Malaika elfu moja","Siku ya Hijra","Sikukuu ya kuchinja"],b:[0,1,2],e:"Aya tatu tofauti zinazungumzia Badr.",s:['q:8:41','q:3:123','q:8:9']}],
'h-fath':[
 {q:"Ni kauli zipi kuhusu ufunguzi wa Makka zilizo sahihi?",c:["Ulitokea Ramadhani ya mwaka wa 8","Takriban Waislamu 10,000 walishiriki","Mtume ﷺ aliwasamehe watu wa Makka","Ulisababisha maelfu ya vifo","Ulitokea mwaka wa 2"],b:[0,1,2],e:"Ulifanyika karibu bila mapigano.",s:['f:fath']},
 {q:"Sura An-Nasr inatangaza au inaamrisha nini?",c:["Nusura ya Allah na ushindi","Watu kuingia katika Uislamu kwa makundi","Kumtakasa Allah na kumwomba msamaha","Kufunga siku sita","Kujenga Al-Kaaba"],b:[0,1,2],e:"Hizi ndizo aya zake tatu.",s:['q:110:1','q:110:2','q:110:3']}],
'h-califes':[
 {q:"Ni lakabu zipi za makhalifa zilizo sahihi?",c:["Abu Bakr: as-Siddiq","Umar: al-Faruq","Uthman: Dhu n-Nurayn","Ali: al-Faruq","Abu Bakr: Dhu n-Nurayn"],b:[0,1,2],e:"Mkweli, anayepambanua haki na batili, mwenye nuru mbili.",s:['f:califes']},
 {q:"Ni kauli zipi kuhusu Qur'ani wakati wa makhalifa zilizo sahihi?",c:["Abu Bakr aliamuru Qur'ani ikusanywe katika msahafu mmoja","Zayd ibn Thabit alipewa jukumu la kazi hiyo","Uthman alituma nakala katika mikoa","Qur'ani ilikusanywa kwa mara ya kwanza wakati wa Bani Abbas","Ali alikataza kunakili Qur'ani"],b:[0,1,2],e:"Qur'ani ilikuwa tayari imeandikwa wakati wa uhai wa Mtume ﷺ na waandishi wake.",s:['h:compilation','h:copies']}]
};

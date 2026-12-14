/* Darsi — réciter à voix haute, mot à mot (2026-11-29).
   Le service vocal du téléphone (Android : plugin SpeechRecognition ; navigateur : Web Speech) écoute en arabe.
   Chaque mot entendu est comparé au mot attendu du texte (sans voyelles, petites fautes tolérées) :
   il s'allume, la loupe montre où on en est, et le texte fini compte +1 (dhikr) ou une répétition (invocation).
   Toucher un mot recale la lecture ; toucher le cercle compte toujours. */
'use strict';
ICONS.micro='<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>';
const DV_TXT={
 fr:{dv_go:"Réciter à voix haute",dv_stop:"Arrêter l'écoute",dv_ecoute:"Récite en arabe : chaque mot reconnu s'allume. Perdu ? Touche le mot où tu en es.",dv_refus:"Reconnaissance vocale indisponible. Autorise le micro dans les réglages du téléphone, ou touche le cercle.",dv_note:"La voix est reconnue par le service vocal du téléphone. Pas d'endroit pour parler ? Touche le cercle."},
 en:{dv_go:"Recite out loud",dv_stop:"Stop listening",dv_ecoute:"Recite in Arabic: each recognised word lights up. Lost? Tap the word you are on.",dv_refus:"Speech recognition unavailable. Allow the microphone in your phone settings, or tap the circle.",dv_note:"Your voice is recognised by your phone's speech service. Can't speak here? Tap the circle."},
 ar:{dv_go:"اقرأ بصوت مسموع",dv_stop:"إيقاف الاستماع",dv_ecoute:"اقرأ بالعربية: تُضاء كل كلمة يتعرّف عليها. ضعت؟ اضغط على الكلمة التي وصلت إليها.",dv_refus:"التعرّف على الصوت غير متاح. اسمح بالميكروفون في إعدادات الهاتف، أو اضغط على الدائرة.",dv_note:"يتعرّف على صوتك خدمةُ الصوت في هاتفك. لا يمكنك الكلام هنا؟ اضغط على الدائرة."},
 id:{dv_go:"Baca dengan suara",dv_stop:"Berhenti mendengarkan",dv_ecoute:"Bacalah dalam bahasa Arab: setiap kata yang dikenali menyala. Tersesat? Ketuk kata yang sedang kamu baca.",dv_refus:"Pengenalan suara tidak tersedia. Izinkan mikrofon di pengaturan ponsel, atau ketuk lingkaran.",dv_note:"Suaramu dikenali oleh layanan suara ponsel. Tidak bisa bersuara di sini? Ketuk lingkaran."},ms:{"dv_go":"Baca dengan suara","dv_stop":"Berhenti mendengar","dv_ecoute":"Bacalah dalam bahasa Arab: setiap perkataan yang dikenali akan menyala. Tersesat? Ketik perkataan yang sedang anda baca.","dv_refus":"Pengecaman suara tidak tersedia. Benarkan mikrofon dalam tetapan telefon, atau ketik bulatan.","dv_note":"Suara anda dikenali oleh perkhidmatan suara telefon. Tidak dapat bersuara di sini? Ketik bulatan."},ur:{"dv_go":"بلند آواز سے پڑھیں","dv_stop":"سننا بند کریں","dv_ecoute":"عربی میں پڑھیں: ہر پہچانا گیا لفظ روشن ہو جاتا ہے۔ بھٹک گئے؟ جس لفظ پر ہیں اسے چھوئیں۔","dv_refus":"آواز کی شناخت دستیاب نہیں۔ فون کی ترتیبات میں مائیک کی اجازت دیں، یا دائرے کو چھوئیں۔","dv_note":"آپ کی آواز فون کی وائس سروس پہچانتی ہے۔ یہاں بول نہیں سکتے؟ دائرے کو چھوئیں۔"},bn:{"dv_go":"উচ্চস্বরে পড়ুন","dv_stop":"শোনা বন্ধ করুন","dv_ecoute":"আরবিতে পড়ুন: চেনা প্রতিটি শব্দ জ্বলে ওঠে। হারিয়ে গেছেন? যে শব্দে আছেন সেটি ছুঁয়ে দিন।","dv_refus":"কণ্ঠস্বর শনাক্তকরণ পাওয়া যাচ্ছে না। ফোনের সেটিংসে মাইক্রোফোনের অনুমতি দিন, অথবা বৃত্তটি ছুঁয়ে দিন।","dv_note":"আপনার কণ্ঠ ফোনের ভয়েস পরিষেবা শনাক্ত করে। এখানে কথা বলা সম্ভব নয়? বৃত্তটি ছুঁয়ে দিন।"},fa:{"dv_go":"با صدای بلند بخوانید","dv_stop":"توقف شنیدن","dv_ecoute":"به عربی بخوانید: هر واژه‌ای که شناخته شود روشن می‌شود. جا ماندید؟ روی واژه‌ای که در آن هستید بزنید.","dv_refus":"تشخیص گفتار در دسترس نیست. در تنظیمات گوشی اجازهٔ میکروفون را بدهید، یا روی دایره بزنید.","dv_note":"صدای شما را سرویس گفتار گوشی تشخیص می‌دهد. اینجا نمی‌توانید بلند بخوانید؟ روی دایره بزنید."},ru:{"dv_go":"Читать вслух","dv_stop":"Остановить прослушивание","dv_ecoute":"Читай по-арабски: каждое распознанное слово подсвечивается. Сбился? Нажми на слово, на котором остановился.","dv_refus":"Распознавание речи недоступно. Разреши микрофон в настройках телефона или нажимай на круг.","dv_note":"Голос распознаёт речевой сервис телефона. Нельзя говорить вслух? Нажимай на круг."},ha:{"dv_go":"Karanta da murya","dv_stop":"Daina saurare","dv_ecoute":"Karanta da Larabci: kowace kalma da aka gane tana haskakawa. Ka ɓace? Taɓa kalmar da ka kai.","dv_refus":"Ba a iya gane murya ba. Ba da izinin makirufo a saitunan waya, ko taɓa da'irar.","dv_note":"Sabis ɗin murya na wayarka ne ke gane muryarka. Ba za ka iya magana a nan ba? Taɓa da'irar."},sw:{"dv_go":"Soma kwa sauti","dv_stop":"Acha kusikiliza","dv_ecoute":"Soma kwa Kiarabu: kila neno linalotambuliwa linawaka. Umepotea? Gusa neno ulilofikia.","dv_refus":"Utambuzi wa sauti haupatikani. Ruhusu maikrofoni katika mipangilio ya simu, au gusa duara.","dv_note":"Sauti yako inatambuliwa na huduma ya sauti ya simu. Huwezi kuongea hapa? Gusa duara."},
 tr:{dv_go:"Sesli oku",dv_stop:"Dinlemeyi durdur",dv_ecoute:"Arapça oku: tanınan her kelime yanar. Kayboldun mu? Bulunduğun kelimeye dokun.",dv_refus:"Ses tanıma kullanılamıyor. Telefon ayarlarından mikrofona izin ver ya da daireye dokun.",dv_note:"Sesin telefonun ses hizmeti tarafından tanınır. Burada konuşamıyor musun? Daireye dokun."},
 de:{dv_go:"Laut rezitieren",dv_stop:"Zuhören beenden",dv_ecoute:"Rezitiere auf Arabisch: Jedes erkannte Wort leuchtet auf. Verloren? Tippe auf das Wort, bei dem du bist.",dv_refus:"Spracherkennung nicht verfügbar. Erlaube das Mikrofon in den Telefoneinstellungen oder tippe auf den Kreis.",dv_note:"Deine Stimme wird vom Sprachdienst des Telefons erkannt. Kannst du hier nicht sprechen? Tippe auf den Kreis."},
 nl:{dv_go:"Hardop reciteren",dv_stop:"Stoppen met luisteren",dv_ecoute:"Reciteer in het Arabisch: elk herkend woord licht op. Kwijt? Tik op het woord waar je bent.",dv_refus:"Spraakherkenning niet beschikbaar. Sta de microfoon toe in de telefooninstellingen of tik op de cirkel.",dv_note:"Je stem wordt herkend door de spraakdienst van je telefoon. Kun je hier niet praten? Tik op de cirkel."},
 es:{dv_go:"Recitar en voz alta",dv_stop:"Dejar de escuchar",dv_ecoute:"Recita en árabe: cada palabra reconocida se ilumina. ¿Perdido? Toca la palabra en la que estás.",dv_refus:"Reconocimiento de voz no disponible. Permite el micrófono en los ajustes del teléfono o toca el círculo.",dv_note:"Tu voz la reconoce el servicio de voz del teléfono. ¿No puedes hablar aquí? Toca el círculo."},
 it:{dv_go:"Recita a voce alta",dv_stop:"Smetti di ascoltare",dv_ecoute:"Recita in arabo: ogni parola riconosciuta si illumina. Ti sei perso? Tocca la parola a cui sei.",dv_refus:"Riconoscimento vocale non disponibile. Consenti il microfono nelle impostazioni del telefono o tocca il cerchio.",dv_note:"La tua voce è riconosciuta dal servizio vocale del telefono. Non puoi parlare qui? Tocca il cerchio."}
};
// 2026-12-10 : mauvais dhikr récité (ex. « Subhanallah » alors qu'on est passé à « Alhamdulillah »)
const DV_FAUX={"fr": "Ce n'est pas ce dhikr : regarde l'écran.", "en": "That's not this dhikr: look at the screen.", "ar": "ليس هذا هو الذكر: انظر إلى الشاشة.", "id": "Bukan dzikir ini: lihat layar.", "ms": "Bukan zikir ini: lihat skrin.", "ur": "یہ وہ ذکر نہیں: اسکرین دیکھیں۔", "bn": "এটি এই যিকির নয়: স্ক্রিনে দেখুন।", "fa": "این ذکر نیست: به صفحه نگاه کنید.", "ru": "Это не тот зикр: посмотри на экран.", "ha": "Ba wannan zikirin ba ne: duba allon.", "sw": "Si dhikri hii: angalia skrini.", "tr": "Bu zikir değil: ekrana bak.", "de": "Das ist nicht dieser Dhikr: schau auf den Bildschirm.", "nl": "Dat is niet deze dhikr: kijk naar het scherm.", "es": "No es este dhikr: mira la pantalla.", "it": "Non è questo dhikr: guarda lo schermo."};
Object.keys(DV_FAUX).forEach(l=>{if(DV_TXT[l])DV_TXT[l].dv_faux=DV_FAUX[l]});
Object.keys(DV_TXT).forEach(l=>Object.assign(I18N[l],DV_TXT[l]));

/* ---------- Comparer les mots ---------- */
const dvNorm=s=>s.replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^ء-ي\s]/g,' ');
const dvMots=s=>dvNorm(s).split(/\s+/).filter(Boolean);
function dvEcart(a,b){let p=Array.from({length:b.length+1},(_,j)=>j);
  for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
// Fin de mot dite sans sa voyelle (arrêt, waqf) : -a/-i/-u, tanwin, ة/ه/ت, alif ou ya final ne comptent pas (2026-11-30)
const dvRac=w=>w.length>2?w.replace(/[اويهتى]+$/,'')||w:w;
function dvTol(a,b){const m=Math.max(a.length,b.length);return dvEcart(a,b)<=(m<=3?0:m<=6?1:2)}
function dvProche(a,b){if(a===b||dvTol(a,b))return true;const x=dvRac(a),y=dvRac(b);
  return x.length>1&&(x===y||dvTol(x,y)||(y.length>=4&&x.length>=y.length-1&&y.startsWith(x)))}

/* ---------- Loupe : un verre arrondi glisse sur le mot attendu, le texte reste affiché en entier ---------- */
const dvEsc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function dvPreparer(){
  const z=DV&&DV.zone();if(!z)return;let k=0;
  const deja=z.querySelectorAll('.dv-m');
  if(deja.length)DV.E=[...deja].map(s=>dvMots(s.textContent).join(''));
  else{DV.E=[];const morceler=el=>Array.from(el.childNodes).map(n=>n.nodeType===3?
    n.textContent.split(/(\s+)/).map(m=>{if(!m.trim())return m;const w=dvMots(m).join('');if(!w)return dvEsc(m);
      DV.E.push(w);return `<span class="dv-m" data-k="${k}" onclick="dvRecaler(${k++})">${dvEsc(m)}</span>`}).join('')
    :n.classList&&n.classList.contains('basmala')?(n.innerHTML=morceler(n),n.outerHTML):n.outerHTML).join('');
    z.querySelectorAll('.inv-ar,.fc-ar').forEach(p=>{p.innerHTML=morceler(p)})}
  if(!z.querySelector('.dv-verre'))z.insertAdjacentHTML('beforeend','<i class="dv-verre saut"></i>');
  z.classList.add('dv-zone-lue');dvSurligner();
}
function dvSurligner(){
  const z=DV&&DV.zone();if(!z)return;const S_=z.querySelectorAll('.dv-m');
  S_.forEach(s=>{const k=+s.dataset.k;s.classList.toggle('lu',k<DV.c);s.classList.toggle('ici',k===DV.c)});
  const ici=S_[Math.min(DV.c,S_.length-1)],v=z.querySelector('.dv-verre');if(!ici||!v)return;
  const r=ici.getBoundingClientRect(),o=z.getBoundingClientRect();
  const k=Math.min(DV.c,S_.length-1);if(DV.kv!=null&&k<DV.kv)v.classList.add('saut');DV.kv=k;   // loupe neuve ou retour au 1er mot : pas de glissé à travers la carte
  v.style.cssText=`width:${r.width+22}px;height:${r.height+6}px;transform:translate(${r.left-o.left-11}px,${r.top-o.top-3}px)`;
  if(v.classList.contains('saut')){void v.offsetWidth;v.classList.remove('saut')}
  if(r.top<80||r.bottom>innerHeight-110)ici.scrollIntoView({block:'center',behavior:DV.c?'smooth':'auto'});
}
function dvRecaler(k){if(!DV)return;clearTimeout(DV.tFin);DV.c=k;DV.rejet=false;dvSurligner()}
addEventListener('resize',()=>{if(DV)dvSurligner()});

/* ---------- Avancer dans le texte ---------- */
/* ---------- Mauvais dhikr (2026-12-10) ----------
   On est passé à « Alhamdulillah » mais on dit encore « Subhanallah » : avant, « Allah » ressemblait à « lillah »
   et la récitation était comptée. Maintenant : un mot d'un AUTRE dhikr court (absent du texte attendu) → son « faux »,
   vibration, message, la récitation repart de zéro et rien n'est compté tant qu'on ne reprend pas au 1er mot. */
let DV_VOC=null;
// 2026-12-11 : « Bismillah ar-Rahman ar-Rahim » dit avant une sourate (Qul…) n'est jamais une erreur : ses mots sont ignorés.
let DV_BASM=null;
function dvBasmala(h){if(!DV_BASM){const m=dvMots('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ');DV_BASM=m.concat(m.slice(1).map((w,i)=>m[i]+w))}return DV_BASM.some(w=>h===w||dvProche(h,w))}
function dvEtranger(h){if(!DV.garde||h.length<3||dvBasmala(h))return false;
  if(!DV_VOC){DV_VOC=new Set();['sub','ham','akb','tasbih','astagh','pardon','quatre','deux','hawla'].forEach(k=>{const f=DHIKR_F[k];if(!f||!f.ar)return;
    const m=dvMots(f.ar);m.forEach((w,i)=>{if(w.length>=3&&!/^[وب]?ا?لله$/.test(w))DV_VOC.add(w);if(m[i+1])DV_VOC.add(w+m[i+1])})})}   // « Allah » seul est dans presque tout : jamais un signe
  const E=DV.E;if(E.some(w=>dvProche(h,w))||E.slice(1).some((w,i)=>dvProche(h,E[i]+w)))return false;
  for(const v of DV_VOC)if(h===v||dvTol(h,v))return true;return false}
function dvFaux(){clearTimeout(DV.tFin);DV.c=0;DV.rejet=true;DV.douteux=true;dvSurligner();
  const n=Date.now();if(n-(DV.tFaux||0)<1500)return;DV.tFaux=n;dvEtat('dv_faux');son('faux');vibrer([60,70,60]);
  const z=DV.zone();if(z){z.classList.remove('dv-faux');void z.offsetWidth;z.classList.add('dv-faux')}}
function dvEntendu(h){
  const E=DV.E;if(!E.length||DV.attente)return;let j=-1;
  if(dvEtranger(h))return dvFaux();
  if(DV.rejet){if(!dvProche(h,E[0]))return;DV.rejet=false;j=0}   // après une erreur : on ne repart que du 1er mot
  // 1er mot pas entendu : sauté seulement si le texte a 3 mots ou plus et qu'il n'y a pas eu d'erreur (« lillah » seul ne compte plus « Alhamdulillah »)
  if(j<0)for(let k=DV.c;k<Math.min(E.length,DV.c+(DV.c?6:DV.garde&&(E.length<3||DV.douteux)?1:2));k++)if(dvProche(h,E[k])){j=k;break}   // le service saute parfois un mot
  // dernier mot dit à l'arrêt (waqf) : « bi-ḥamdih » au lieu de « bi-ḥamdihi », le service ne rend parfois que le début du mot (2026-12-02)
  if(j<0&&DV.c===E.length-1&&!DV.douteux){const x=dvRac(h),y=dvRac(E[DV.c]),y2=y.replace(/^و/,'');if(x.length>=3&&(y.startsWith(x)||y2.startsWith(x))&&x.length>=Math.min(y.length,y2.length)-2)j=DV.c}
  if(j<0&&h.length>=6)for(let k=DV.c;k<Math.min(E.length-1,DV.c+3);k++)if(dvProche(h,E[k]+E[k+1])){j=k+1;break}   // récitation rapide : deux mots entendus collés (« سبحانالله »)
  if(j<0&&DV.c>0&&DV.c>=E.length-1&&dvProche(h,E[0])){dvFinTexte();if(!DV)return;j=0}   // dernier mot pas entendu : on est déjà à la récitation suivante
  if(j<0)return;DV.c=j+1;clearTimeout(DV.tFin);
  if(DV.c>=E.length)dvFinTexte();else{dvSurligner();
    // 2026-12-02 : l'iPhone ne livre le DERNIER mot qu'en entendant la suite → une récitation de retard quand on enchaîne.
    // Formule courte d'un dhikr : l'avant-dernier mot entendu, on compte 0,9 s plus tard sans attendre le dernier.
    // 2026-12-06 : dernier mot dit à l'arrêt (sans sa voyelle finale) ou avalé par le service → la loupe restait bloquée dessus.
    // Tout dhikr : au dernier mot, plus rien de neuf entendu pendant 0,9 s (formule courte) ou 1,4 s → compté.
    if(DV.dh&&DV.c===E.length-1&&!DV.douteux){const D=DV;DV.tFin=setTimeout(()=>{if(DV===D&&DV.c===E.length-1&&!DV.attente){DV.c=E.length;dvFinTexte()}},E.length<=4?900:1400)}}
}
function dvFinTexte(){clearTimeout(DV.tFin);DV.c=0;if(DV.douteux){DV.douteux=false;DV.rejet=false;dvEtat('dv_ecoute')}son('coche');DV.fin();if(DV){dvPreparer()}}
// Résultats partiels : le dernier mot peut encore changer, on ne le prend qu'à la fin de la phrase
function dvHyp(cle,txt,fin){if(!DV)return;DV.der=txt;const m=dvMots(txt);let i=DV.vus[cle]||0;
  for(;i<m.length-1&&DV;i++)dvEntendu(m[i]);
  if(DV&&i===m.length-1&&(fin||DV.E.length&&(dvProche(m[i],DV.E[Math.min(DV.c,DV.E.length-1)])||dvEtranger(m[i])))){dvEntendu(m[i]);i++}   // dernier mot déjà juste : on avance sans attendre
  if(DV&&i>(DV.vus[cle]||0))DV.vus[cle]=i}

/* ---------- Service vocal ---------- */
const dvNatif=()=>window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins&&Capacitor.Plugins.SpeechRecognition;
const dvWeb=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
const dvDispo=()=>!!(dvNatif()||dvWeb());
// 2026-12-05 Android (Samsung S24) : le service s'arrête à chaque petite pause et envoie « stopped » AVANT le résultat final.
// Avant : on relançait tout de suite → service occupé, résultat final rejoué sous une nouvelle clé, 0,6 s de perdu à chaque pause.
// Maintenant : on attend le résultat final (0,7 s au plus) puis on relance aussitôt.
const dvAndroid=/Android/i.test(navigator.userAgent);
async function dvNatifDemarrer(){const P=dvNatif();
  if(!(await P.available()).available)throw 0;
  let p=await P.checkPermissions();if(p.speechRecognition!=='granted')p=await P.requestPermissions();if(p.speechRecognition!=='granted')throw 0;
  DV.ec=[await P.addListener('partialResults',d=>{if(!DV||!d.matches||!d.matches[0])return;DV.vide=0;DV.tRes=Date.now();
      if(DV.nFin)dvNatifSuite(d.matches[0]);else dvHyp('n'+DV.ses,d.matches[0],false)}),
    await P.addListener('listeningState',s=>{if(DV&&s.status==='stopped'&&!DV.nFin){const D=DV;DV.nFin=setTimeout(()=>{if(DV===D)dvNatifSuite(DV.der||'')},700)}})];
  dvNatifTour()}
function dvNatifSuite(txt){if(!DV)return;clearTimeout(DV.nFin);DV.nFin=0;dvHyp('n'+DV.ses,txt,true);if(!DV)return;DV.ses++;DV.der='';dvNatifTour()}
function dvNatifTour(){if(!DV)return;const s=DV.ses;DV.t0=Date.now();
  dvNatif().start({language:'ar-SA',maxResults:1,partialResults:true,popup:false}).catch(()=>{if(!DV||DV.ses!==s)return;
    if(DV.nFin)return dvNatifSuite(DV.der||'');   // pause après des mots : pas de résultat final, on garde le dernier partiel
    if(++DV.vide&&dvMuet())return dvArreter();setTimeout(()=>{if(DV&&DV.ses===s)dvNatifTour()},Math.min(2000,150*DV.vide))})}
// Chrome Android : le mode continu y est mal géré (textes répétés, retards) → une phrase à la fois, relancée aussitôt (2026-12-05)
function dvWebDemarrer(){const R=new (dvWeb())();R.lang='ar-SA';R.continuous=!dvAndroid;R.interimResults=true;R.maxAlternatives=1;DV.R=R;
  R.onresult=e=>{DV.vide=0;DV.tRes=Date.now();if(dvAndroid){let t='',f=false;for(let i=0;i<e.results.length;i++){t+=' '+e.results[i][0].transcript;f=e.results[i].isFinal}dvHyp('w'+DV.ses,t,f);return}
    for(let i=e.resultIndex;i<e.results.length;i++)dvHyp('w'+DV.ses+'.'+i,e.results[i][0].transcript,e.results[i].isFinal)};
  R.onend=()=>{if(DV&&DV.R===R){if(DV.force){DV.force=false;DV.t0=Date.now()}else if(dvAndroid&&DV.der){dvHyp('w'+DV.ses,DV.der,true);if(!DV)return}else if(++DV.vide&&dvMuet())return dvArreter();DV.der='';DV.ses++;setTimeout(()=>{if(DV&&DV.R===R)try{R.start()}catch(x){}},dvAndroid?0:60)}};
  R.onerror=e=>{if(/not-allowed|service-not-allowed/.test(e.error)){dvArreter();dvEtat('dv_refus')}};
  DV.t0=Date.now();R.start()}
// 2026-12-11 : iOS coupe la reconnaissance après ~1 min (ou quand un son passe) sans prévenir :
// micro « allumé » mais sourd. Relance si 6 s sans aucun mot, ou après 45 s d'écoute pendant une pause.
// 2026-12-14 : avant, 4 écoutes vides de suite (4 petites pauses) éteignaient le micro → « il ne nous entend plus ».
// Maintenant il ne s'éteint qu'après 3 min sans aucun mot reconnu (ou quand on quitte l'écran).
const dvMuet=()=>Date.now()-Math.max(DV.tRes||0,DV.tDebut||0)>180000;
function dvGarde(){if(!DV||DV.force)return;const n=Date.now(),t0=DV.t0||n,tr=Math.max(DV.tRes||0,t0);
  if(!((n-tr>6000&&n-t0>6000)||(n-t0>45000&&n-tr>1500)))return;
  dvForcer()}
// Coupe et relance la reconnaissance (écoute neuve) sans éteindre le micro à l'écran
function dvForcer(){if(!DV||DV.force)return;const n=Date.now();
  DV.vide=0;DV.tRes=n;
  if(DV.R){DV.force=true;try{DV.R.abort()}catch(e){DV.force=false}return}
  const P=dvNatif();if(!P)return;const D=DV,s=DV.ses;DV.force=true;P.stop().catch(()=>{});
  setTimeout(()=>{if(DV!==D)return;DV.force=false;if(DV.ses===s)dvNatifSuite(DV.der||'')},900)}

let DV=null;
async function dvDemarrer(o,apercu){
  // Micro déjà allumé sur un autre texte (bouton « Suivant ») : on garde l'écoute, seul le texte change (2026-11-30)
  if(DV&&DV.id!==o.id&&!apercu){const z=DV.zone();if(z){const v=z.querySelector('.dv-verre');if(v)v.remove();z.classList.remove('dv-zone-lue')}
    Object.assign(DV,o,{E:[],c:0,kv:null,attente:false,rejet:false,douteux:false});DV.vide=0;dvPreparer();dvMaj();
    // 2026-12-14 (demande) : à chaque nouvel adhkar (glissement, « Suivant »), le micro repart sur une écoute neuve :
    // les longues écoutes iOS finissaient sourdes et l'appli a quitté une fois au 4e adhkar du soir.
    DV.der='';DV.tDebut=Date.now();dvForcer();return}
  if(DV)return dvArreter();
  DV={...o,E:[],c:0,vus:{},ses:0,vide:0,tDebut:Date.now()};dvPreparer();dvMaj();if(apercu)return;
  DV.veille=setInterval(()=>{if(DV&&(!DV.ok()||document.hidden))dvArreter();else dvGarde()},700);   // écran quitté
  try{if(dvNatif())await dvNatifDemarrer();else dvWebDemarrer()}catch(e){dvArreter();dvEtat('dv_refus')}
}
function dvArreter(){const D=DV;if(!D)return;DV=null;clearInterval(D.veille);clearTimeout(D.tFin);clearTimeout(D.nFin);
  if(D.R){D.R.onend=null;try{D.R.abort()}catch(e){}}
  const P=dvNatif();if(P){P.stop().catch(()=>{});(D.ec||[]).forEach(l=>l.remove())}
  const z=D.zone();if(z){z.querySelectorAll('.dv-m').forEach(e=>e.classList.remove('lu','ici'));const v=z.querySelector('.dv-verre');if(v)v.remove();z.classList.remove('dv-zone-lue')}
  dvMaj()}
function dvEtat(cle){const p=$('dv-etat');if(p)p.textContent=t(cle);else if(cle==='dv_refus'||cle==='dv_faux')toast(t(cle))}
function dvMaj(){document.querySelectorAll('.dv-mini').forEach(m=>{const on=!!DV&&DV.id===m.dataset.dv;m.classList.toggle('joue',on);m.setAttribute('aria-label',t(on?'dv_stop':'dv_go'))});const b=$('dv-bouton');if(!b)return;b.classList.toggle('actif',!!DV);$('dv-lib').textContent=t(DV?'dv_stop':'dv_go');dvEtat(DV?'dv_ecoute':'dv_note')}
const dvBouton=a=>`<div class="dv-zone"><button class="btn sec dv-bouton" id="dv-bouton" onclick="${a}">${ic('micro','sm')} <span id="dv-lib"></span></button><p class="petit" id="dv-etat"></p></div>`;

/* ---------- Dhikr du jour ---------- */
function dvDhikr(id,apercu){const d=dhTrouve(id);dvDemarrer({id,dh:1,garde:1,zone:()=>$('dh-corps'),
  src:()=>dhFormule(d.p[dhEtape(d)][0]).ar,compte:()=>{const i=dhEtape(d),q=d.p[i][1];return dhN(d,i)+(q?' / '+q:'')},ok:()=>$('e-dhikr').classList.contains('actif')&&DH_ID===id,
  fin(){const d=dhTrouve(id),el=document.querySelector('#dh-corps .dh-cercle');if(!el)return dvArreter();
    if(!dhFini(d))dhCompter(id,el);if(dhFini(d)){if(dhSuivantDe(d))DV.attente=true;else dvArreter()}}},apercu)}
/* ---------- Carte « dhikr du jour » du fil Découvrir : petit micro sur la carte (2026-11-30) ---------- */
const dvFait=()=>`<span class="dv-fait" role="img" aria-label="${esc(t('dh_fini'))}">${ic('check','sm')}</span>`;
const dvMicroFil=d=>dhFini(d)?dvFait():!dvDispo()?'':`<button class="ca-btn dv-mini" data-dv="${d.id}" onclick="event.stopPropagation();dvFil('${d.id}')" aria-label="${t('dv_go')}" title="${esc(t('dv_go'))}">${ic('micro','sm')}</button>`;
function dvFil(id){const d=dhTrouve(id);
  const zone=()=>document.querySelector(`#fil .dh-carte[data-fil="${id}"]`);
  dvDemarrer({id,zone,garde:1,src:()=>dhFormule(d.p[dhEtape(d)][0]).ar,compte:()=>'',
    ok:()=>{const z=zone();if(!z||!$('e-decouvrir').classList.contains('actif'))return false;const r=z.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight},
    fin(){const z=zone(),el=z&&z.querySelector('.dh-cercle');if(!el||dhFini(d))return dvArreter();
      dhCompter(id,el);if(dhFini(d)){dvArreter();const m=document.querySelector(`.dv-mini[data-dv="${id}"]`);if(m)m.outerHTML=dvFait()}}})}
/* ---------- Carte « invocation » du fil : même petit micro, chaque récitation compte une répétition ---------- */
const dvInvFini=id=>(COMPTE[id]||0)>=(REPET[id]||1);
const dvMicroInv=id=>dvInvFini(id)?dvFait():!dvDispo()?'':`${(REPET[id]||1)>1?`<span class="dv-nb" data-nb="${id}">${COMPTE[id]||0}/${REPET[id]}</span>`:''}<button class="ca-btn dv-mini" data-dv="${id}" onclick="event.stopPropagation();dvFilInv('${id}')" aria-label="${t('dv_go')}" title="${esc(t('dv_go'))}">${ic('micro','sm')}</button>`;
function dvFilInv(id){const zone=()=>document.querySelector(`#fil .inv-fil[data-inv="${id}"]`);
  dvDemarrer({id,zone,src:()=>{const z=zone();return z?z.textContent:''},compte:()=>'',
    ok:()=>{const z=zone();if(!z||!$('e-decouvrir').classList.contains('actif'))return false;const r=z.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight},
    fin(){const n=REPET[id]||1;COMPTE[id]=Math.min(n,(COMPTE[id]||0)+1);vibrer(COMPTE[id]>=n?[30,40,60]:12);
      const b=document.querySelector(`.dv-nb[data-nb="${id}"]`);if(b)b.textContent=COMPTE[id]+'/'+n;
      if(COMPTE[id]>=n){dvArreter();if(b)b.remove();const m=document.querySelector(`.dv-mini[data-dv="${id}"]`);if(m)m.outerHTML=dvFait()}}})}
const _dvCompteur=ouvrirCompteur;
ouvrirCompteur=function(id){
  const suite=DV&&DV.id!==id&&DV.dh;   // micro allumé dans le compteur : il reste allumé sur le dhikr suivant
  if(DV&&DV.id!==id&&!suite)dvArreter();
  _dvCompteur(id);if(!dvDispo()||dhFini(dhTrouve(id))||DH_ID!==id)return dvArreter();   // DH_ID vide : écran « trop tôt »
  $('dh-corps').insertAdjacentHTML('afterend',dvBouton(`dvDhikr('${id}')`));
  if(suite)dvDhikr(id);else{dvMaj();if(DV)dvPreparer()}
};

/* ---------- Invocations ---------- */
function dvInv(id){dvDemarrer({id,inv:1,zone:()=>document.querySelector('#e-invocation .invocation.detail'),
  src:()=>[...document.querySelectorAll('#e-invocation .invocation.detail .inv-ar')].map(p=>p.textContent).join('\n'),compte:()=>(COMPTE[id]||0)+' / '+(REPET[id]||1),ok:()=>$('e-invocation').classList.contains('actif'),
  fin(){if($('cpt')){if((COMPTE[id]||0)<(REPET[id]||1))compter(id);if((COMPTE[id]||0)>=(REPET[id]||1))DV.attente=true}else dvArreter()}})}
const _dvInvocation=ouvrirInvocation;
ouvrirInvocation=function(id){
  const suite=DV&&DV.id!==id&&DV.inv;
  if(DV&&DV.id!==id&&!suite)dvArreter();
  _dvInvocation(id);const c=document.querySelector('#e-invocation .invocation.detail');if(!dvDispo()||!c)return dvArreter();
  c.insertAdjacentHTML('afterend',dvBouton(`dvInv('${id}')`));
  if(suite)dvInv(id);else{dvMaj();if(DV)dvPreparer()}
};

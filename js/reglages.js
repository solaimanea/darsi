/* Darsi — afficher ou masquer la phonétique (2026-11-29). Toute la phonétique porte la classe .ph. */
'use strict';
const PH_TXT={
 fr:{ph_titre:"Afficher la phonétique",ph_texte:"La prononciation en lettres latines, sous le texte arabe."},
 en:{ph_titre:"Show transliteration",ph_texte:"The pronunciation in Latin letters, under the Arabic text."},
 ar:{ph_titre:"إظهار النطق بالحروف اللاتينية",ph_texte:"النطق بالحروف اللاتينية تحت النص العربي."},
 id:{ph_titre:"Tampilkan transliterasi",ph_texte:"Cara membaca dalam huruf Latin, di bawah teks Arab."},ms:{"ph_titre":"Paparkan transliterasi","ph_texte":"Cara membaca dalam huruf Rumi, di bawah teks Arab."},ur:{"ph_titre":"تلفظ دکھائیں","ph_texte":"عربی متن کے نیچے لاطینی حروف میں تلفظ۔"},bn:{"ph_titre":"উচ্চারণ দেখান","ph_texte":"আরবি লেখার নিচে লাতিন অক্ষরে উচ্চারণ।"},fa:{"ph_titre":"نمایش آوانویسی","ph_texte":"تلفظ با حروف لاتین، زیر متن عربی."},ru:{"ph_titre":"Показывать транслитерацию","ph_texte":"Произношение латинскими буквами под арабским текстом."},ha:{"ph_titre":"Nuna lafazi","ph_texte":"Yadda ake furtawa da haruffan Latin, a ƙarƙashin rubutun Larabci."},sw:{"ph_titre":"Onyesha matamshi","ph_texte":"Matamshi kwa herufi za Kilatini, chini ya maandishi ya Kiarabu."},
 tr:{ph_titre:"Okunuşu göster",ph_texte:"Arapça metnin altında Latin harfleriyle okunuşu."},
 de:{ph_titre:"Umschrift anzeigen",ph_texte:"Die Aussprache in lateinischen Buchstaben, unter dem arabischen Text."},
 nl:{ph_titre:"Transliteratie tonen",ph_texte:"De uitspraak in Latijnse letters, onder de Arabische tekst."},
 es:{ph_titre:"Mostrar la transliteración",ph_texte:"La pronunciación en letras latinas, bajo el texto árabe."},
 it:{ph_titre:"Mostra la traslitterazione",ph_texte:"La pronuncia in lettere latine, sotto il testo arabo."}
};
Object.keys(PH_TXT).forEach(l=>Object.assign(I18N[l],PH_TXT[l]));

const phVisible=()=>S.phonetique!==false;
const phAppliquer=()=>document.body.classList.toggle('sans-ph',!phVisible());
const phCase=()=>`<div class="ligne-theme" role="switch" aria-checked="${phVisible()}" id="ph-case" onclick="phBasculer()"><div class="pastille">${ic('livre')}</div>
  <div class="milieu"><b>${t('ph_titre')}</b><div class="petit">${t('ph_texte')}</div></div><span class="rs-inter${phVisible()?' oui':''}"><i></i></span></div>`;
function phBasculer(){S.phonetique=!phVisible();sauver();phAppliquer();const z=$('ph-case');if(z)z.outerHTML=phCase()}
const _phParam=ouvrirParametres;
ouvrirParametres=function(s){_phParam(s);if(S.langue==='ar')return;   // en arabe, la phonétique n'est jamais affichée
  const c=$('e-parametres').querySelector('.carte');if(c)c.insertAdjacentHTML('beforeend',phCase())};
phAppliquer();

/* Paramètres > Thème et miniature : choix de l'icône de l'appli (2026-11-30). Fichiers pwa/ic-<nom>-*.png, manifestes pwa/manifest-<nom>.webmanifest. */
const MI_TXT={
 fr:{mi_titre:"Thème et miniature",mi_mini:"Miniature",mi_nuit:"Nuit",mi_info:"La miniature est l'icône de Darsi sur l'écran d'accueil. Elle change quand tu ajoutes Darsi à l'écran d'accueil : si Darsi y est déjà, retire-la puis ajoute-la de nouveau."},
 en:{mi_titre:"Theme and icon",mi_mini:"App icon",mi_nuit:"Night",mi_info:"The app icon is the Darsi icon on your home screen. It changes when you add Darsi to your home screen: if Darsi is already there, remove it and add it again."},
 ar:{mi_titre:"المظهر والأيقونة",mi_mini:"الأيقونة",mi_nuit:"ليل",mi_info:"الأيقونة هي صورة درسي على الشاشة الرئيسية. تتغيّر عند إضافة درسي إلى الشاشة الرئيسية: إن كانت موجودة، احذفها ثم أضفها من جديد."},
 id:{mi_titre:"Tema dan ikon",mi_mini:"Ikon aplikasi",mi_nuit:"Malam",mi_info:"Ikon aplikasi adalah ikon Darsi di layar utama. Ikon berubah saat kamu menambahkan Darsi ke layar utama: jika sudah ada, hapus lalu tambahkan lagi."},ms:{"mi_titre":"Tema dan ikon","mi_mini":"Ikon aplikasi","mi_nuit":"Malam","mi_info":"Ikon aplikasi ialah ikon Darsi pada skrin utama. Ia berubah apabila anda menambah Darsi ke skrin utama: jika ia sudah ada, padamkannya kemudian tambah semula."},ur:{"mi_titre":"تھیم اور آئیکن","mi_mini":"ایپ آئیکن","mi_nuit":"رات","mi_info":"ایپ آئیکن ہوم اسکرین پر Darsi کا آئیکن ہے۔ یہ اس وقت بدلتا ہے جب آپ Darsi کو ہوم اسکرین پر شامل کرتے ہیں: اگر Darsi پہلے سے وہاں ہے تو اسے ہٹا کر دوبارہ شامل کریں۔"},bn:{"mi_titre":"থিম ও আইকন","mi_mini":"অ্যাপ আইকন","mi_nuit":"রাত","mi_info":"অ্যাপ আইকন হলো হোম স্ক্রিনে Darsi-র আইকন। Darsi হোম স্ক্রিনে যোগ করলে এটি বদলায়: Darsi আগে থেকেই থাকলে সরিয়ে আবার যোগ করুন।"},fa:{"mi_titre":"پوسته و نماد","mi_mini":"نماد برنامه","mi_nuit":"شب","mi_info":"نماد برنامه همان نماد Darsi روی صفحهٔ اصلی است. وقتی Darsi را به صفحهٔ اصلی می‌افزایید عوض می‌شود: اگر Darsi از قبل آنجاست، آن را بردارید و دوباره بیفزایید."},ru:{"mi_titre":"Тема и иконка","mi_mini":"Иконка приложения","mi_nuit":"Ночь","mi_info":"Иконка приложения — это значок Darsi на экране «Домой». Она меняется, когда ты добавляешь Darsi на экран «Домой»: если Darsi уже там, удали её и добавь снова."},ha:{"mi_titre":"Jigo da alama","mi_mini":"Alamar manhaja","mi_nuit":"Dare","mi_info":"Alamar manhaja ita ce alamar Darsi a allon farko. Tana canzawa idan ka saka Darsi a allon farko: idan Darsi tana nan tuni, cire ta sannan ka sake saka ta."},sw:{"mi_titre":"Mandhari na aikoni","mi_mini":"Aikoni ya programu","mi_nuit":"Usiku","mi_info":"Aikoni ya programu ni aikoni ya Darsi kwenye skrini ya mwanzo. Inabadilika unapoongeza Darsi kwenye skrini ya mwanzo: kama Darsi tayari ipo, iondoe kisha uiongeze tena."},
 tr:{mi_titre:"Tema ve simge",mi_mini:"Uygulama simgesi",mi_nuit:"Gece",mi_info:"Simge, ana ekrandaki Darsi simgesidir. Darsi'yi ana ekrana eklediğinde değişir: zaten ekliyse kaldırıp yeniden ekle."},
 de:{mi_titre:"Design und Symbol",mi_mini:"App-Symbol",mi_nuit:"Nacht",mi_info:"Das App-Symbol ist das Darsi-Symbol auf deinem Startbildschirm. Es ändert sich, wenn du Darsi zum Startbildschirm hinzufügst: Ist Darsi schon dort, entferne es und füge es neu hinzu."},
 nl:{mi_titre:"Thema en icoon",mi_mini:"App-icoon",mi_nuit:"Nacht",mi_info:"Het app-icoon is het Darsi-icoon op je beginscherm. Het verandert wanneer je Darsi aan je beginscherm toevoegt: staat Darsi er al, verwijder het dan en voeg het opnieuw toe."},
 es:{mi_titre:"Tema e icono",mi_mini:"Icono de la app",mi_nuit:"Noche",mi_info:"El icono es el de Darsi en tu pantalla de inicio. Cambia cuando añades Darsi a la pantalla de inicio: si ya está, quítalo y vuelve a añadirlo."},
 it:{mi_titre:"Tema e icona",mi_mini:"Icona dell'app",mi_nuit:"Notte",mi_info:"L'icona è quella di Darsi nella schermata Home. Cambia quando aggiungi Darsi alla schermata Home: se c'è già, rimuovila e aggiungila di nuovo."}
};
Object.keys(MI_TXT).forEach(l=>Object.assign(I18N[l],MI_TXT[l]));
const miNatif=()=>window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform();
function miniatures(){if(miNatif())return '';   // appli Android : icône fixe pour l'instant
  return `<label>${t('mi_mini')}</label><div class="themes-grille mini-grille" id="choix-icone" role="radiogroup" aria-label="${t('mi_mini')}">${THEME.ICONES.map(k=>
    `<button role="radio" aria-checked="${THEME.icone()===k}" data-ic="${k}" onclick="choisirIcone('${k}')"><img src="pwa/ic-${k}-180.png" alt="" width="60" height="60" loading="lazy"><small>${t(k==='nuit'?'mi_nuit':'th_'+k)}</small></button>`).join('')}</div><p class="petit">${t('mi_info')}</p>`}
function choisirIcone(k){THEME.choisirIcone(k);vibrer(12);document.querySelectorAll('#choix-icone button').forEach(b=>b.setAttribute('aria-checked',b.dataset.ic===k))}

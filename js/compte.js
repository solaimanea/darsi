/* Darsi — achats (stores) + compte FACULTATIF + sauvegarde de la progression (2026-12-03).
   Choix de l'utilisateur : abonnement 2,99 €/mois, 19,99 €/an, à vie 39,99 € (9,99 € « prix fondateur » jusqu'au Ramadan) ;
   compte proposé APRÈS l'achat (jamais à l'ouverture), avec Apple ou Google ; il garde l'achat ET la progression,
   pour changer de téléphone, même d'iPhone à Android. Sans compte : rien ne quitte le téléphone.
   - Achats : RevenueCat (vérifie les achats chez Apple et Google, droit « plus »). Clés publiques ci-dessous.
   - Compte : Supabase Auth (jeton Apple/Google), sauvegarde dans dz_sauvegardes (serveur/compte.sql).
   Chargé après en_ligne.js et avant plus.js. Dans le navigateur (web app) : rien de tout ça, plus.js garde les codes. */
'use strict';
const COMPTE_CFG={
  rcIos:'appl_WHDMoBwoPkPsJbcRKDJKjhBRGMM',  // RevenueCat → projet Darsi → API keys (clé PUBLIQUE, faite pour être dans l'appli)
  rcAndroid:'goog_OKEuAeQzfMAhgiwJnmVNbwEbByk', // clé PUBLIQUE Android (RevenueCat)
  droit:'darsi_plus', // identifiant du droit (entitlement « Darsi Plus ») dans RevenueCat
  googleWeb:'282455058976-uvc2uciiqvltrf4i6liusn8hn8s8roul.apps.googleusercontent.com',    // Google Cloud → identifiant client OAuth « Web » (sert aussi à Supabase)
  googleIos:'282455058976-9jugceogrutngc357sal3ejhsr79cvhh.apps.googleusercontent.com',    // identifiant client OAuth « iOS »
  appleService:'com.jinastudios.darsi.connexion', // Services ID Apple (connexion Apple sur Android, via Supabase)
  retour:'com.jinastudios.darsi://compte',         // retour dans l'appli après la connexion web
};
const CP_CLE='darsi-compte';   // session (jetons) gardée sur le téléphone
const CP_NATIF=(()=>{try{return !!(window.Capacitor&&Capacitor.isNativePlatform())}catch(e){return false}})();
const CP_OS=CP_NATIF?Capacitor.getPlatform():'web';
const CP_P=n=>CP_NATIF&&Capacitor.Plugins?Capacitor.Plugins[n]:null;

/* ---------- Session ---------- */
function cpSession(){try{return JSON.parse(localStorage.getItem(CP_CLE)||'null')}catch(e){return null}}
function cpGarder(s){try{s?localStorage.setItem(CP_CLE,JSON.stringify(s)):localStorage.removeItem(CP_CLE)}catch(e){}}
async function cpAuth(chemin,corps){
  const r=await fetch(DARSI_EN_LIGNE.url+'/auth/v1/'+chemin,{method:'POST',headers:{'Content-Type':'application/json',apikey:DARSI_EN_LIGNE.key},body:JSON.stringify(corps)});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.error_description||j.error||('auth '+r.status));return j;
}
function cpDepuisReponse(j,fournisseur){
  const s={a:j.access_token,r:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,id:j.user&&j.user.id,
    mail:j.user&&j.user.email||'',f:fournisseur||(j.user&&j.user.app_metadata&&j.user.app_metadata.provider)||''};
  cpGarder(s);return s;
}
async function cpJeton(){
  let s=cpSession();if(!s)return null;
  if(Date.now()<s.exp-60000)return s.a;
  try{const j=await cpAuth('token?grant_type=refresh_token',{refresh_token:s.r});s=cpDepuisReponse(j,s.f);return s.a}
  catch(e){if(/invalid|not found|revoked/i.test(e.message))cpGarder(null);return null}
}
async function cpRest(chemin,opt={}){
  const a=await cpJeton();if(!a)throw new Error('non_connecte');
  const r=await fetch(DARSI_EN_LIGNE.url+'/rest/v1/'+chemin,{...opt,headers:{'Content-Type':'application/json',apikey:DARSI_EN_LIGNE.key,Authorization:'Bearer '+a,...(opt.headers||{})}});
  if(!r.ok)throw new Error('rest '+r.status);const t=await r.text();return t?JSON.parse(t):null;
}

/* ---------- Nonce (Apple/Google le signent dans leur jeton, Supabase vérifie) ---------- */
async function cpNonce(){
  const brut=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(brut)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  return {brut,h};
}

/* ---------- Sauvegarde de la progression ---------- */
// On garde tout ce que l'appli range sur le téléphone, sauf la session et le déblocage (suivis à part).
const CP_EXCLUS=new Set([CP_CLE,'darsi-plus']);
function cpInstantane(){const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!CP_EXCLUS.has(k))o[k]=localStorage.getItem(k)}}catch(e){}return o}
// Fusion : les nombres gardent le plus grand (leçons, points, compteurs), le reste garde ce qui est sur ce téléphone.
function cpFusion(a,b){
  if(typeof a==='number'&&typeof b==='number')return Math.max(a,b);
  if(a&&b&&typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b)){
    const o={...b};for(const k in a)o[k]=k in b?cpFusion(a[k],b[k]):a[k];return o}
  return (a===undefined||a===null||a==='')?b:a;
}
async function cpEnvoyer(){
  const s=cpSession();if(!s)return;
  await cpRest('dz_sauvegardes?on_conflict=compte',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},
    body:JSON.stringify({compte:s.id,donnees:cpInstantane(),maj:new Date().toISOString()})});
}
// À la connexion : on récupère la sauvegarde du compte et on la fusionne avec ce téléphone.
async function cpRecuperer(){
  const r=await cpRest('dz_sauvegardes?select=donnees');const d=r&&r[0]&&r[0].donnees;
  if(d){
    for(const k in d){if(CP_EXCLUS.has(k))continue;let loc=null;try{loc=localStorage.getItem(k)}catch(e){}
      let v=d[k];
      if(loc!==null&&loc!==v){try{v=JSON.stringify(cpFusion(JSON.parse(loc),JSON.parse(v)))}catch(e){v=loc}}
      try{localStorage.setItem(k,v)}catch(e){}}
    try{Object.assign(S,JSON.parse(localStorage.getItem(CLE)||'{}'))}catch(e){}
  }
  await cpEnvoyer();return !!d;
}
// Envoi automatique, sans bloquer : 20 s après le dernier changement, et quand on quitte l'appli.
let cpMinuteur=null;
function cpPlanifier(){if(!cpSession())return;clearTimeout(cpMinuteur);cpMinuteur=setTimeout(()=>cpEnvoyer().catch(()=>{}),20000)}
if(typeof sauver==='function'){const _cpSauver=sauver;sauver=function(){_cpSauver();cpPlanifier()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cpSession()){clearTimeout(cpMinuteur);cpEnvoyer().catch(()=>{})}});

/* ---------- Achats (RevenueCat) ---------- */
const ACHATS={
  pret:false,paquets:[],
  cle(){return CP_OS==='ios'?COMPTE_CFG.rcIos:CP_OS==='android'?COMPTE_CFG.rcAndroid:''},
  dispo(){return !!(CP_P('Purchases')&&this.cle())},
  // Un seul démarrage à la fois ; configure une seule fois, les offres se rechargent si elles avaient échoué
  demarrer(){if(!this._cours)this._cours=this._demarrer().finally(()=>{this._cours=null});return this._cours},
  async _demarrer(){
    const P=CP_P('Purchases');if(!P||!this.cle())return;
    try{
      if(!this._config){const s=cpSession();await P.configure({apiKey:this.cle(),appUserID:s&&s.id||undefined});this._config=true;
      P.addCustomerInfoUpdateListener(i=>this.appliquer(i));}
      const r=await P.getCustomerInfo();this.appliquer(r.customerInfo);
      const o=await P.getOfferings();const cur=o&&o.current;
      this.paquets=cur?cur.availablePackages||[]:[];this.pret=this.paquets.length>0;
    }catch(e){this.pret=false}
  },
  // Le droit « plus » actif = Darsi Plus. Abonnement arrêté = on le retire (l'achat à vie, lui, reste toujours actif).
  appliquer(info){
    if(!info||!info.entitlements)return;const a=!!(info.entitlements.active&&info.entitlements.active[COMPTE_CFG.droit]);
    const avant=PLUS.actif();try{a?localStorage.setItem(PLUS_CLE,'1'):localStorage.removeItem(PLUS_CLE)}catch(e){}
    if(avant!==a){const e=document.querySelector('.ecran.actif');if(e&&e.id==='e-accueil')dessinerAccueil();else if(e&&e.id==='e-parametres')ouvrirParametres()}
  },
  // m = mois | an | vie
  paquet(m){const T={mois:'MONTHLY',an:'ANNUAL',vie:'LIFETIME'}[m];return this.paquets.find(p=>p.packageType===T)||null},
  async acheter(m){
    const P=CP_P('Purchases'),p=this.paquet(m);if(!P||!p)return 'erreur';
    try{const r=await P.purchasePackage({aPackage:p});this.appliquer(r.customerInfo);return PLUS.actif()?'ok':'erreur'}
    catch(e){return e&&(e.userCancelled||/cancel/i.test(String(e.code||e.message)))?'annule':'erreur'}
  },
  async restaurer(){
    const P=CP_P('Purchases');if(!P)return false;
    try{const r=await P.restorePurchases();this.appliquer(r.customerInfo);return PLUS.actif()}catch(e){return false}
  },
  // Identifiant d'achat RevenueCat, envoyé au serveur qui vérifie Darsi Plus auprès de RevenueCat (création de groupe).
  async idAchat(){const P=CP_P('Purchases');if(!P||!this.cle())return '';try{await this.demarrer();const r=await P.getAppUserID();return r&&r.appUserID||''}catch(e){return ''}},
  async lier(id){const P=CP_P('Purchases');if(!P||!this.cle())return;try{const r=await P.logIn({appUserID:id});this.appliquer(r.customerInfo)}catch(e){}},
  async delier(){const P=CP_P('Purchases');if(!P||!this.cle())return;try{await P.logOut()}catch(e){}},
};

/* ---------- Connexion Apple / Google ---------- */
const CPT={
  session:cpSession,
  connecte(){return !!cpSession()},
  // Apple : fenêtre native sur iPhone ; sur Android, page Apple ouverte par Supabase puis retour dans l'appli.
  // Google : fenêtre native partout.
  // 2026-12-03 : Google EN PREMIER (marche sur iPhone ET Android). Apple seulement sur iPhone ; passage Apple → Android = mail au support (clé Apple émise à ce moment-là).
  fournisseurs(){return !CP_NATIF?[]:CP_OS==='ios'?['google','apple']:['google']},
  async connecter(f){
    if(!enLigneOk())throw new Error('config');
    const SL=CP_P('SocialLogin');
    if(f==='apple'&&CP_OS==='android')return this.web('apple');
    if(!SL)throw new Error('natif');
    const n=await cpNonce();let jeton;
    if(f==='apple'){
      await SL.initialize({apple:{clientId:'com.jinastudios.darsi'}});
      const r=await SL.login({provider:'apple',options:{scopes:['email'],nonce:n.h}});jeton=r.result&&r.result.idToken;
    }else{
      await SL.initialize({google:{webClientId:COMPTE_CFG.googleWeb,iOSClientId:COMPTE_CFG.googleIos,iOSServerClientId:COMPTE_CFG.googleWeb,mode:'online'}});
      const r=await SL.login({provider:'google',options:{scopes:['email'],nonce:n.h}});jeton=r.result&&r.result.idToken;
    }
    if(!jeton)throw new Error('annule');
    const j=await cpAuth('token?grant_type=id_token',{provider:f,id_token:jeton,nonce:n.brut});
    return this.apres(cpDepuisReponse(j,f));
  },
  // Connexion par la page web de Supabase (Apple sur Android) ; le retour arrive par appUrlOpen.
  async web(f){
    const B=CP_P('Browser');const u=DARSI_EN_LIGNE.url+'/auth/v1/authorize?provider='+f+'&redirect_to='+encodeURIComponent(COMPTE_CFG.retour);
    this._attente=f;if(B)await B.open({url:u});else location.href=u;return 'attente';
  },
  async retourWeb(url){
    const h=new URLSearchParams((url.split('#')[1]||url.split('?')[1]||''));const a=h.get('access_token');
    try{const B=CP_P('Browser');B&&B.close()}catch(e){}
    if(!a)return;
    const r=await fetch(DARSI_EN_LIGNE.url+'/auth/v1/user',{headers:{apikey:DARSI_EN_LIGNE.key,Authorization:'Bearer '+a}});const u=await r.json();
    const s=cpDepuisReponse({access_token:a,refresh_token:h.get('refresh_token'),expires_in:+h.get('expires_in')||3600,user:u},this._attente||'apple');
    await this.apres(s);if(this._suite)this._suite(true);
  },
  async apres(s){
    await ACHATS.lier(s.id);
    try{await cpRecuperer()}catch(e){}
    vibrer([20,40,20]);return 'ok';
  },
  async deconnecter(){
    try{await cpEnvoyer()}catch(e){}
    try{const a=await cpJeton();a&&await fetch(DARSI_EN_LIGNE.url+'/auth/v1/logout',{method:'POST',headers:{apikey:DARSI_EN_LIGNE.key,Authorization:'Bearer '+a}})}catch(e){}
    cpGarder(null);await ACHATS.delier();
  },
  // Supprime le compte et sa sauvegarde sur le serveur. La progression reste sur ce téléphone ; l'achat reste chez Apple/Google.
  async supprimer(){
    const a=await cpJeton();if(!a)throw new Error('non_connecte');
    const r=await fetch(DARSI_EN_LIGNE.url+'/rest/v1/rpc/dz_supprimer_compte',{method:'POST',headers:{'Content-Type':'application/json',apikey:DARSI_EN_LIGNE.key,Authorization:'Bearer '+a},body:'{}'});
    if(!r.ok)throw new Error('supprimer '+r.status);
    cpGarder(null);await ACHATS.delier();
  },
};
(()=>{const A=CP_P('App');if(A)A.addListener('appUrlOpen',e=>{if(e&&e.url&&e.url.startsWith(COMPTE_CFG.retour))CPT.retourWeb(e.url)})})();
if(cpSession())cpEnvoyer().catch(()=>{});

/* ---------- Textes (9 langues) ---------- */
const CP_K=['mois','an','vie','parMois','parAn','fondateur','restaurer','restaureOk','restaureNon','erreur','legal','propT','propTxt','apple','google','plustard','compte','sans','avec','sauve','deco','suppr','supprQ','erreurCo','bientot','cgu','conf','appleNote'];
const CP_TXT={
fr:['1 mois','1 an','À vie','/ mois','/ an','Prix fondateur jusqu\'au Ramadan, ensuite 39,99 €','Restaurer mes achats','Darsi Plus est rétabli.','Aucun achat trouvé sur ce compte Apple ou Google.','L\'achat n\'a pas abouti. Réessayez dans un instant.','Les abonnements se renouvellent automatiquement. Vous pouvez les arrêter quand vous voulez dans les réglages de votre compte Apple ou Google.','Gardez tout si vous changez de téléphone','Connectez-vous avec Apple ou Google : votre achat et votre progression vous suivent, même sur un téléphone d\'une autre marque. C\'est facultatif.','Continuer avec Apple','Continuer avec Google','Plus tard','Mon compte','Facultatif : connectez-vous pour retrouver votre achat et votre progression sur un autre téléphone, même d\'une autre marque.','Connecté avec {f}','Votre progression est sauvegardée.','Se déconnecter','Supprimer mon compte','Supprimer votre compte ? Votre sauvegarde en ligne sera effacée. Votre progression reste sur ce téléphone et votre achat reste lié à votre compte Apple ou Google.','La connexion n\'a pas abouti. Réessayez.','La connexion sera bientôt disponible.','Conditions','Confidentialité','Vous passerez peut-être un jour sur Android ? Choisissez Google. Avec Apple, il faudra nous écrire à support@getdarsi.com pour récupérer votre achat.'],
en:['1 month','1 year','Lifetime','/ month','/ year','Founder price until Ramadan, then €39.99','Restore purchases','Darsi Plus has been restored.','No purchase found on this Apple or Google account.','The purchase did not go through. Please try again in a moment.','Subscriptions renew automatically. You can cancel at any time in your Apple or Google account settings.','Keep everything if you change phones','Sign in with Apple or Google: your purchase and your progress follow you, even to a phone of another brand. It is optional.','Continue with Apple','Continue with Google','Later','My account','Optional: sign in to get your purchase and progress back on another phone, even of another brand.','Signed in with {f}','Your progress is saved.','Sign out','Delete my account','Delete your account? Your online backup will be erased. Your progress stays on this phone and your purchase stays linked to your Apple or Google account.','Sign-in did not go through. Please try again.','Sign-in will be available soon.','Terms','Privacy','Might you switch to Android one day? Choose Google. With Apple, you will need to email us at support@getdarsi.com to recover your purchase.'],
ar:['شهر واحد','سنة واحدة','مدى الحياة','/ شهر','/ سنة','سعر المؤسسين حتى رمضان، ثم 39,99 €','استعادة المشتريات','تمت استعادة درسي بلس.','لم يُعثر على أي شراء في حساب Apple أو Google هذا.','لم تتم عملية الشراء. حاول مرة أخرى بعد لحظة.','تتجدد الاشتراكات تلقائيًا، ويمكنك إيقافها متى شئت من إعدادات حسابك في Apple أو Google.','احتفظ بكل شيء إذا غيّرت هاتفك','سجّل الدخول عبر Apple أو Google: يرافقك شراؤك وتقدّمك، حتى على هاتف من علامة أخرى. هذا اختياري.','المتابعة عبر Apple','المتابعة عبر Google','لاحقًا','حسابي','اختياري: سجّل الدخول لتستعيد شراءك وتقدّمك على هاتف آخر، حتى لو كان من علامة أخرى.','متصل عبر {f}','تقدّمك محفوظ.','تسجيل الخروج','حذف حسابي','حذف حسابك؟ ستُمحى نسختك الاحتياطية على الإنترنت. يبقى تقدّمك على هذا الهاتف ويبقى شراؤك مرتبطًا بحسابك في Apple أو Google.','لم يتم تسجيل الدخول. حاول مرة أخرى.','سيتوفر تسجيل الدخول قريبًا.','الشروط','الخصوصية','هل قد تنتقل يومًا إلى Android؟ اختر Google. مع Apple، ستحتاج إلى مراسلتنا على support@getdarsi.com لاستعادة مشترياتك.'],
id:['1 bulan','1 tahun','Seumur hidup','/ bulan','/ tahun','Harga pendiri sampai Ramadan, lalu €39,99','Pulihkan pembelian','Darsi Plus telah dipulihkan.','Tidak ada pembelian di akun Apple atau Google ini.','Pembelian tidak berhasil. Coba lagi sebentar lagi.','Langganan diperpanjang otomatis. Kamu bisa menghentikannya kapan saja di pengaturan akun Apple atau Google.','Simpan semuanya jika ganti ponsel','Masuk dengan Apple atau Google: pembelian dan kemajuanmu ikut pindah, bahkan ke ponsel merek lain. Ini opsional.','Lanjutkan dengan Apple','Lanjutkan dengan Google','Nanti','Akun saya','Opsional: masuk untuk mendapatkan kembali pembelian dan kemajuanmu di ponsel lain, bahkan merek lain.','Masuk dengan {f}','Kemajuanmu tersimpan.','Keluar','Hapus akun saya','Hapus akunmu? Cadangan online akan dihapus. Kemajuanmu tetap di ponsel ini dan pembelianmu tetap terhubung ke akun Apple atau Google.','Gagal masuk. Coba lagi.','Fitur masuk akan segera tersedia.','Ketentuan','Privasi','Mungkin suatu hari pindah ke Android? Pilih Google. Dengan Apple, kamu perlu mengirim email ke support@getdarsi.com untuk memulihkan pembelianmu.'],ms:["1 bulan","1 tahun","Seumur hidup","/ bulan","/ tahun","Harga perintis sehingga Ramadan, kemudian €39.99","Pulihkan pembelian","Darsi Plus telah dipulihkan.","Tiada pembelian pada akaun Apple atau Google ini.","Pembelian tidak berjaya. Sila cuba lagi sebentar nanti.","Langganan diperbaharui secara automatik. Anda boleh menghentikannya pada bila-bila masa dalam tetapan akaun Apple atau Google anda.","Simpan segalanya jika bertukar telefon","Log masuk dengan Apple atau Google: pembelian dan kemajuan anda turut berpindah, malah ke telefon jenama lain. Ini pilihan sahaja.","Teruskan dengan Apple","Teruskan dengan Google","Kemudian","Akaun saya","Pilihan: log masuk untuk mendapatkan semula pembelian dan kemajuan anda pada telefon lain, malah jenama lain.","Log masuk dengan {f}","Kemajuan anda telah disimpan.","Log keluar","Padam akaun saya","Padam akaun anda? Sandaran dalam talian akan dipadam. Kemajuan anda kekal pada telefon ini dan pembelian anda kekal dipautkan kepada akaun Apple atau Google anda.","Log masuk gagal. Sila cuba lagi.","Ciri log masuk akan tersedia tidak lama lagi.","Terma","Privasi","Mungkin suatu hari nanti beralih ke Android? Pilih Google. Dengan Apple, anda perlu menghantar e-mel ke support@getdarsi.com untuk memulihkan pembelian anda."],ur:["1 ماہ","1 سال","تاحیات","/ ماہ","/ سال","رمضان تک ابتدائی قیمت، اس کے بعد €39.99","میری خریداری بحال کریں","Darsi Plus بحال ہو گیا ہے۔","اس Apple یا Google اکاؤنٹ پر کوئی خریداری نہیں ملی۔","خریداری مکمل نہیں ہو سکی۔ تھوڑی دیر بعد دوبارہ کوشش کریں۔","سبسکرپشن خود بخود تجدید ہوتی ہے۔ آپ اسے کسی بھی وقت اپنے Apple یا Google اکاؤنٹ کی ترتیبات میں بند کر سکتے ہیں۔","فون بدلنے پر بھی سب کچھ محفوظ رکھیں","Apple یا Google کے ذریعے سائن اِن کریں: آپ کی خریداری اور پیش رفت آپ کے ساتھ رہتی ہے، چاہے فون کسی اور برانڈ کا ہو۔ یہ اختیاری ہے۔","Apple کے ساتھ جاری رکھیں","Google کے ساتھ جاری رکھیں","بعد میں","میرا اکاؤنٹ","اختیاری: دوسرے فون پر، چاہے کسی اور برانڈ کا ہو، اپنی خریداری اور پیش رفت واپس پانے کے لیے سائن اِن کریں۔","{f} کے ساتھ سائن اِن","آپ کی پیش رفت محفوظ ہے۔","سائن آؤٹ","میرا اکاؤنٹ حذف کریں","اپنا اکاؤنٹ حذف کریں؟ آپ کا آن لائن بیک اپ مٹا دیا جائے گا۔ آپ کی پیش رفت اسی فون پر رہے گی اور آپ کی خریداری آپ کے Apple یا Google اکاؤنٹ سے منسلک رہے گی۔","سائن اِن مکمل نہیں ہو سکا۔ دوبارہ کوشش کریں۔","سائن اِن جلد دستیاب ہوگا۔","شرائط","رازداری","کیا آپ کبھی Android پر جا سکتے ہیں؟ Google منتخب کریں۔ Apple کی صورت میں، اپنی خریداری واپس پانے کے لیے ہمیں support@getdarsi.com پر لکھنا ہوگا۔"],bn:["1 মাস","1 বছর","আজীবন","/ মাস","/ বছর","রমজান পর্যন্ত প্রারম্ভিক মূল্য, তারপর €39.99","আমার কেনাকাটা পুনরুদ্ধার করুন","Darsi Plus পুনরুদ্ধার হয়েছে।","এই Apple বা Google অ্যাকাউন্টে কোনো কেনাকাটা পাওয়া যায়নি।","কেনাকাটা সম্পন্ন হয়নি। একটু পরে আবার চেষ্টা করুন।","সাবস্ক্রিপশন স্বয়ংক্রিয়ভাবে নবায়ন হয়। আপনার Apple বা Google অ্যাকাউন্টের সেটিংসে যেকোনো সময় তা বন্ধ করতে পারেন।","ফোন বদলালেও সবকিছু রেখে দিন","Apple বা Google দিয়ে সাইন ইন করুন: আপনার কেনাকাটা ও অগ্রগতি আপনার সাথে থাকবে, অন্য ব্র্যান্ডের ফোনেও। এটি ঐচ্ছিক।","Apple দিয়ে চালিয়ে যান","Google দিয়ে চালিয়ে যান","পরে","আমার অ্যাকাউন্ট","ঐচ্ছিক: অন্য ফোনে, এমনকি অন্য ব্র্যান্ডের হলেও, আপনার কেনাকাটা ও অগ্রগতি ফিরে পেতে সাইন ইন করুন।","{f} দিয়ে সাইন ইন করা আছে","আপনার অগ্রগতি সংরক্ষিত।","সাইন আউট","আমার অ্যাকাউন্ট মুছুন","আপনার অ্যাকাউন্ট মুছবেন? আপনার অনলাইন ব্যাকআপ মুছে যাবে। আপনার অগ্রগতি এই ফোনে থাকবে এবং আপনার কেনাকাটা আপনার Apple বা Google অ্যাকাউন্টের সাথে যুক্ত থাকবে।","সাইন ইন সম্পন্ন হয়নি। আবার চেষ্টা করুন।","সাইন ইন শিগগিরই চালু হবে।","শর্তাবলি","গোপনীয়তা","কখনো Android-এ যেতে পারেন? Google বেছে নিন। Apple হলে, কেনাকাটা ফিরে পেতে আমাদের support@getdarsi.com-এ লিখতে হবে।"],fa:["1 ماه","1 سال","مادام‌العمر","/ ماه","/ سال","قیمت ویژهٔ آغاز تا رمضان، سپس €39.99","بازیابی خریدهای من","Darsi Plus بازیابی شد.","هیچ خریدی در این حساب Apple یا Google پیدا نشد.","خرید انجام نشد. لحظه‌ای دیگر دوباره تلاش کنید.","اشتراک‌ها خودکار تمدید می‌شوند. هر زمان بخواهید می‌توانید آن را در تنظیمات حساب Apple یا Google خود لغو کنید.","با عوض کردن گوشی، همه‌چیز را نگه دارید","با Apple یا Google وارد شوید: خرید و پیشرفت شما همراهتان می‌ماند، حتی روی گوشی برندی دیگر. این کار اختیاری است.","ادامه با Apple","ادامه با Google","بعداً","حساب من","اختیاری: وارد شوید تا خرید و پیشرفت خود را روی گوشی دیگری، حتی از برندی دیگر، بازیابی کنید.","واردشده با {f}","پیشرفت شما ذخیره شده است.","خروج از حساب","حذف حساب من","حساب خود را حذف می‌کنید؟ پشتیبان آنلاین شما پاک می‌شود. پیشرفت شما روی همین گوشی می‌ماند و خریدتان به حساب Apple یا Google شما متصل می‌ماند.","ورود انجام نشد. دوباره تلاش کنید.","ورود به‌زودی در دسترس خواهد بود.","شرایط","حریم خصوصی","شاید روزی به Android بروید؟ Google را انتخاب کنید. با Apple، برای بازیابی خرید باید به support@getdarsi.com ایمیل بزنید."],ru:["1 месяц","1 год","Навсегда","/ месяц","/ год","Цена для первых пользователей до Рамадана, затем 39,99 €","Восстановить покупки","Darsi Plus восстановлен.","На этом аккаунте Apple или Google покупок не найдено.","Покупка не прошла. Попробуйте ещё раз чуть позже.","Подписки продлеваются автоматически. Вы можете отменить их в любой момент в настройках аккаунта Apple или Google.","Сохраните всё при смене телефона","Войдите через Apple или Google: ваша покупка и прогресс останутся с вами, даже на телефоне другой марки. Это необязательно.","Продолжить с Apple","Продолжить с Google","Позже","Мой аккаунт","Необязательно: войдите, чтобы вернуть покупку и прогресс на другом телефоне, даже другой марки.","Вход через {f}","Ваш прогресс сохранён.","Выйти","Удалить аккаунт","Удалить аккаунт? Ваша резервная копия в сети будет стёрта. Прогресс останется на этом телефоне, а покупка — привязанной к вашему аккаунту Apple или Google.","Не удалось войти. Попробуйте ещё раз.","Вход скоро станет доступен.","Условия","Конфиденциальность","Возможно, когда-нибудь перейдёте на Android? Выберите Google. С Apple, чтобы вернуть покупку, нужно будет написать нам на support@getdarsi.com."],ha:["Wata 1","Shekara 1","Har abada","/ wata","/ shekara","Farashin farko har zuwa Ramadan, sannan €39.99","Maido da sayayyata","An maido da Darsi Plus.","Ba a sami wata sayayya a wannan asusun Apple ko Google ba.","Sayayyar ba ta yi nasara ba. Sake gwadawa nan ba da jimawa ba.","Biyan kuɗi yana sabunta kansa. Za ka iya dakatar da shi a kowane lokaci a saitunan asusunka na Apple ko Google.","Ka riƙe komai idan ka canza waya","Shiga da Apple ko Google: sayayyarka da ci gabanka suna bin ka, har a wayar wani kamfani. Ba dole ba ne.","Ci gaba da Apple","Ci gaba da Google","Daga baya","Asusuna","Ba dole ba: shiga don dawo da sayayyarka da ci gabanka a wata waya, har ta wani kamfani.","An shiga da {f}","An adana ci gabanka.","Fita","Goge asusuna","Goge asusunka? Za a goge ajiyarka ta intanet. Ci gabanka zai zauna a wannan waya, kuma sayayyarka za ta kasance tare da asusunka na Apple ko Google.","Shiga bai yi nasara ba. Sake gwadawa.","Shiga zai samu nan ba da jimawa ba.","Sharuɗɗa","Sirri","Wataƙila wata rana za ka koma Android? Zaɓi Google. Da Apple, sai ka rubuto mana a support@getdarsi.com don dawo da sayayyarka."],sw:["Mwezi 1","Mwaka 1","Maisha yote","/ mwezi","/ mwaka","Bei ya mwanzo hadi Ramadhani, kisha €39.99","Rejesha ununuzi wangu","Darsi Plus imerejeshwa.","Hakuna ununuzi uliopatikana kwenye akaunti hii ya Apple au Google.","Ununuzi haukufanikiwa. Jaribu tena baada ya muda mfupi.","Usajili hujirudia wenyewe. Unaweza kuusitisha wakati wowote katika mipangilio ya akaunti yako ya Apple au Google.","Hifadhi kila kitu ukibadilisha simu","Ingia kwa Apple au Google: ununuzi wako na maendeleo yako yanakufuata, hata kwenye simu ya chapa nyingine. Si lazima.","Endelea na Apple","Endelea na Google","Baadaye","Akaunti yangu","Si lazima: ingia ili kurejesha ununuzi na maendeleo yako kwenye simu nyingine, hata ya chapa nyingine.","Umeingia kwa {f}","Maendeleo yako yamehifadhiwa.","Toka","Futa akaunti yangu","Ufute akaunti yako? Nakala yako ya mtandaoni itafutwa. Maendeleo yako yanabaki kwenye simu hii na ununuzi wako unabaki umeunganishwa na akaunti yako ya Apple au Google.","Kuingia hakukufanikiwa. Jaribu tena.","Kuingia kutapatikana hivi karibuni.","Masharti","Faragha","Huenda siku moja ukahamia Android? Chagua Google. Ukitumia Apple, utahitaji kutuandikia kwa support@getdarsi.com ili kurejesha ununuzi wako."],
tr:['1 ay','1 yıl','Ömür boyu','/ ay','/ yıl','Ramazan\'a kadar kurucu fiyatı, sonra 39,99 €','Satın alımları geri yükle','Darsi Plus geri yüklendi.','Bu Apple veya Google hesabında satın alım bulunamadı.','Satın alma tamamlanamadı. Birazdan tekrar dene.','Abonelikler otomatik yenilenir. Apple veya Google hesap ayarlarından istediğin zaman iptal edebilirsin.','Telefon değiştirirsen her şeyi koru','Apple veya Google ile giriş yap: satın alımın ve ilerlemen, başka marka bir telefonda bile seninle gelir. İsteğe bağlıdır.','Apple ile devam et','Google ile devam et','Sonra','Hesabım','İsteğe bağlı: satın alımını ve ilerlemeni başka bir telefonda, farklı markada bile geri almak için giriş yap.','{f} ile giriş yapıldı','İlerlemen kaydedildi.','Çıkış yap','Hesabımı sil','Hesabın silinsin mi? Çevrimiçi yedeğin silinir. İlerlemen bu telefonda kalır, satın alımın Apple veya Google hesabına bağlı kalır.','Giriş yapılamadı. Tekrar dene.','Giriş yakında kullanılabilecek.','Koşullar','Gizlilik','Bir gün Android\'e geçebilir misin? Google\'ı seç. Apple ile, satın alımını geri almak için bize support@getdarsi.com adresine yazman gerekir.'],
de:['1 Monat','1 Jahr','Lebenslang','/ Monat','/ Jahr','Gründerpreis bis Ramadan, danach 39,99 €','Käufe wiederherstellen','Darsi Plus wurde wiederhergestellt.','Kein Kauf auf diesem Apple- oder Google-Konto gefunden.','Der Kauf hat nicht geklappt. Bitte gleich noch einmal versuchen.','Abos verlängern sich automatisch. Du kannst sie jederzeit in den Einstellungen deines Apple- oder Google-Kontos kündigen.','Alles behalten beim Handywechsel','Melde dich mit Apple oder Google an: Kauf und Fortschritt kommen mit, sogar auf ein Handy einer anderen Marke. Freiwillig.','Weiter mit Apple','Weiter mit Google','Später','Mein Konto','Freiwillig: Melde dich an, um Kauf und Fortschritt auf einem anderen Handy wiederzufinden, auch einer anderen Marke.','Angemeldet mit {f}','Dein Fortschritt ist gesichert.','Abmelden','Mein Konto löschen','Konto löschen? Deine Online-Sicherung wird gelöscht. Dein Fortschritt bleibt auf diesem Handy, dein Kauf bleibt mit deinem Apple- oder Google-Konto verknüpft.','Anmeldung fehlgeschlagen. Bitte erneut versuchen.','Die Anmeldung ist bald verfügbar.','Bedingungen','Datenschutz','Wechselst du vielleicht einmal zu Android? Wähle Google. Mit Apple musst du uns an support@getdarsi.com schreiben, um deinen Kauf zurückzubekommen.'],
nl:['1 maand','1 jaar','Levenslang','/ maand','/ jaar','Oprichtersprijs tot Ramadan, daarna € 39,99','Aankopen herstellen','Darsi Plus is hersteld.','Geen aankoop gevonden op dit Apple- of Google-account.','De aankoop is niet gelukt. Probeer het zo opnieuw.','Abonnementen worden automatisch verlengd. Je kunt ze altijd stopzetten in de instellingen van je Apple- of Google-account.','Houd alles als je van telefoon wisselt','Log in met Apple of Google: je aankoop en voortgang gaan mee, zelfs naar een telefoon van een ander merk. Het is optioneel.','Doorgaan met Apple','Doorgaan met Google','Later','Mijn account','Optioneel: log in om je aankoop en voortgang terug te vinden op een andere telefoon, ook van een ander merk.','Ingelogd met {f}','Je voortgang is opgeslagen.','Uitloggen','Mijn account verwijderen','Je account verwijderen? Je online back-up wordt gewist. Je voortgang blijft op deze telefoon en je aankoop blijft gekoppeld aan je Apple- of Google-account.','Inloggen is niet gelukt. Probeer opnieuw.','Inloggen is binnenkort beschikbaar.','Voorwaarden','Privacy','Stap je ooit over naar Android? Kies Google. Met Apple moet je ons mailen op support@getdarsi.com om je aankoop terug te krijgen.'],
es:['1 mes','1 año','De por vida','/ mes','/ año','Precio fundador hasta Ramadán, después 39,99 €','Restaurar compras','Darsi Plus se ha restaurado.','No se encontró ninguna compra en esta cuenta de Apple o Google.','La compra no se completó. Inténtalo de nuevo en un momento.','Las suscripciones se renuevan automáticamente. Puedes cancelarlas cuando quieras en los ajustes de tu cuenta de Apple o Google.','Conserva todo si cambias de teléfono','Inicia sesión con Apple o Google: tu compra y tu progreso te acompañan, incluso a un teléfono de otra marca. Es opcional.','Continuar con Apple','Continuar con Google','Más tarde','Mi cuenta','Opcional: inicia sesión para recuperar tu compra y tu progreso en otro teléfono, incluso de otra marca.','Sesión iniciada con {f}','Tu progreso está guardado.','Cerrar sesión','Eliminar mi cuenta','¿Eliminar tu cuenta? Tu copia en línea se borrará. Tu progreso se queda en este teléfono y tu compra sigue vinculada a tu cuenta de Apple o Google.','No se pudo iniciar sesión. Inténtalo de nuevo.','El inicio de sesión estará disponible pronto.','Condiciones','Privacidad','¿Quizá algún día pases a Android? Elige Google. Con Apple, tendrás que escribirnos a support@getdarsi.com para recuperar tu compra.'],
it:['1 mese','1 anno','A vita','/ mese','/ anno','Prezzo fondatore fino al Ramadan, poi 39,99 €','Ripristina acquisti','Darsi Plus è stato ripristinato.','Nessun acquisto trovato su questo account Apple o Google.','L\'acquisto non è andato a buon fine. Riprova tra un momento.','Gli abbonamenti si rinnovano automaticamente. Puoi disdirli quando vuoi nelle impostazioni del tuo account Apple o Google.','Tieni tutto se cambi telefono','Accedi con Apple o Google: il tuo acquisto e i tuoi progressi ti seguono, anche su un telefono di un\'altra marca. È facoltativo.','Continua con Apple','Continua con Google','Più tardi','Il mio account','Facoltativo: accedi per ritrovare il tuo acquisto e i tuoi progressi su un altro telefono, anche di un\'altra marca.','Accesso con {f}','I tuoi progressi sono salvati.','Esci','Elimina il mio account','Eliminare il tuo account? Il backup online verrà cancellato. I tuoi progressi restano su questo telefono e il tuo acquisto resta collegato al tuo account Apple o Google.','Accesso non riuscito. Riprova.','L\'accesso sarà presto disponibile.','Termini','Privacy','Un giorno potresti passare ad Android? Scegli Google. Con Apple, dovrai scriverci a support@getdarsi.com per recuperare il tuo acquisto.']};
for(const l in CP_TXT)if(I18N[l])CP_K.forEach((k,i)=>{I18N[l]['cp_'+k]=CP_TXT[l][i]});

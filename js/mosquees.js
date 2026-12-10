/* Darsi — « Choisis ta mosquée » sur la liste mondiale d'OpenStreetMap (reprise de Sunnati, 2026-12-10).
   Un fichier par pays (© les contributeurs d'OpenStreetMap, ODbL), fabriqué par SUNNATI/MOSQUEES/extraire.py.
   Ligne : [nom, autres noms (|), ville, lat, lng, id OSM]. Seul le fichier du pays entier est téléchargé :
   aucune position ni recherche n'est envoyée. Tout texte venu des données passe par esc() avant innerHTML.
   Mosquée gardée : imamEtat().mosquee = {osm, nom, ville, cc, id} ; id = mosquée partenaire Darsi (Supabase) ou null. */
'use strict';
const I18N_MQ={
fr:{mqNote:"Retrouve ta mosquée par son nom ou sa ville. Seule la liste du pays est téléchargée : ta position reste sur ton téléphone.",mqPays:"Pays",mqChercher:"Nom de la mosquée ou ville",mqChargement:"Chargement des mosquées…",mqHorsLigne:"Pas de connexion : réessaie plus tard.",mqReessayer:"Réessayer",mqVide:"Pas encore de liste de mosquées pour ce pays.",mqAucune:"Aucune mosquée trouvée. Essaie le nom de ta ville, ou une autre orthographe.",mqSansNom:"Mosquée",mqSurDarsi:"Sur Darsi",mqCredit:"Mosquées : © les contributeurs d'OpenStreetMap, ODbL",mqAttente:"Ta mosquée n'a pas encore rejoint Darsi. Ton choix est gardé : dès que son imam arrive, tu pourras lui poser tes questions ici, en anonyme.",mqEnAttente:"En attente de la mosquée",mqPasPartenaire:"Cette mosquée n'a pas encore rejoint Darsi."},
en:{mqNote:"Find your mosque by its name or city. Only the list for the whole country is downloaded: your location stays on your phone.",mqPays:"Country",mqChercher:"Mosque name or city",mqChargement:"Loading mosques…",mqHorsLigne:"No connection: try again later.",mqReessayer:"Try again",mqVide:"No list of mosques for this country yet.",mqAucune:"No mosque found. Try the name of your city, or another spelling.",mqSansNom:"Mosque",mqSurDarsi:"On Darsi",mqCredit:"Mosques: © OpenStreetMap contributors, ODbL",mqAttente:"Your mosque has not joined Darsi yet. Your choice is saved: as soon as its imam arrives, you can ask him your questions here, anonymously.",mqEnAttente:"Waiting for the mosque",mqPasPartenaire:"This mosque has not joined Darsi yet."},
ar:{mqNote:"ابحث عن مسجدك باسمه أو باسم مدينته. يُنزَّل فقط ملف البلد كله: يبقى موقعك على هاتفك.",mqPays:"البلد",mqChercher:"اسم المسجد أو المدينة",mqChargement:"جارٍ تحميل المساجد…",mqHorsLigne:"لا يوجد اتصال: حاول لاحقًا.",mqReessayer:"إعادة المحاولة",mqVide:"لا توجد بعد قائمة مساجد لهذا البلد.",mqAucune:"لم يُعثر على مسجد. جرّب اسم مدينتك أو كتابة أخرى.",mqSansNom:"مسجد",mqSurDarsi:"على دَرْسي",mqCredit:"المساجد: © المساهمون في OpenStreetMap، رخصة ODbL",mqAttente:"لم ينضم مسجدك إلى دَرْسي بعد. اختيارك محفوظ: حين ينضم إمامه، يمكنك أن تطرح عليه أسئلتك هنا دون ذكر اسمك.",mqEnAttente:"في انتظار المسجد",mqPasPartenaire:"لم ينضم هذا المسجد إلى دَرْسي بعد."},
de:{mqNote:"Finde deine Moschee über ihren Namen oder ihre Stadt. Es wird nur die Liste des ganzen Landes geladen: Dein Standort bleibt auf deinem Handy.",mqPays:"Land",mqChercher:"Name der Moschee oder Stadt",mqChargement:"Moscheen werden geladen…",mqHorsLigne:"Keine Verbindung: Versuche es später noch einmal.",mqReessayer:"Erneut versuchen",mqVide:"Für dieses Land gibt es noch keine Moscheeliste.",mqAucune:"Keine Moschee gefunden. Versuche den Namen deiner Stadt oder eine andere Schreibweise.",mqSansNom:"Moschee",mqSurDarsi:"Auf Darsi",mqCredit:"Moscheen: © OpenStreetMap-Mitwirkende, ODbL",mqAttente:"Deine Moschee ist Darsi noch nicht beigetreten. Deine Wahl ist gespeichert: Sobald ihr Imam dabei ist, kannst du ihm hier anonym deine Fragen stellen.",mqEnAttente:"Warten auf die Moschee",mqPasPartenaire:"Diese Moschee ist Darsi noch nicht beigetreten."},
nl:{mqNote:"Vind je moskee op naam of stad. Alleen de lijst van het hele land wordt gedownload: je locatie blijft op je telefoon.",mqPays:"Land",mqChercher:"Naam van de moskee of stad",mqChargement:"Moskeeën laden…",mqHorsLigne:"Geen verbinding: probeer het later opnieuw.",mqReessayer:"Opnieuw proberen",mqVide:"Nog geen lijst met moskeeën voor dit land.",mqAucune:"Geen moskee gevonden. Probeer de naam van je stad of een andere spelling.",mqSansNom:"Moskee",mqSurDarsi:"Op Darsi",mqCredit:"Moskeeën: © OpenStreetMap-bijdragers, ODbL",mqAttente:"Je moskee doet nog niet mee met Darsi. Je keuze is bewaard: zodra de imam erbij is, kun je hem hier anoniem je vragen stellen.",mqEnAttente:"Wachten op de moskee",mqPasPartenaire:"Deze moskee doet nog niet mee met Darsi."},
es:{mqNote:"Encuentra tu mezquita por su nombre o su ciudad. Solo se descarga la lista de todo el país: tu ubicación se queda en tu teléfono.",mqPays:"País",mqChercher:"Nombre de la mezquita o ciudad",mqChargement:"Cargando mezquitas…",mqHorsLigne:"Sin conexión: inténtalo más tarde.",mqReessayer:"Reintentar",mqVide:"Todavía no hay lista de mezquitas para este país.",mqAucune:"No se encontró ninguna mezquita. Prueba el nombre de tu ciudad u otra ortografía.",mqSansNom:"Mezquita",mqSurDarsi:"En Darsi",mqCredit:"Mezquitas: © colaboradores de OpenStreetMap, ODbL",mqAttente:"Tu mezquita todavía no se ha unido a Darsi. Tu elección queda guardada: en cuanto llegue su imam, podrás hacerle tus preguntas aquí, de forma anónima.",mqEnAttente:"Esperando a la mezquita",mqPasPartenaire:"Esta mezquita todavía no se ha unido a Darsi."},
it:{mqNote:"Trova la tua moschea per nome o città. Si scarica solo l'elenco di tutto il paese: la tua posizione resta sul telefono.",mqPays:"Paese",mqChercher:"Nome della moschea o città",mqChargement:"Caricamento delle moschee…",mqHorsLigne:"Nessuna connessione: riprova più tardi.",mqReessayer:"Riprova",mqVide:"Non esiste ancora un elenco di moschee per questo paese.",mqAucune:"Nessuna moschea trovata. Prova il nome della tua città o un'altra grafia.",mqSansNom:"Moschea",mqSurDarsi:"Su Darsi",mqCredit:"Moschee: © contributori di OpenStreetMap, ODbL",mqAttente:"La tua moschea non è ancora su Darsi. La tua scelta è salvata: appena arriva il suo imam, potrai fargli qui le tue domande, in forma anonima.",mqEnAttente:"In attesa della moschea",mqPasPartenaire:"Questa moschea non è ancora su Darsi."},
tr:{mqNote:"Camini adından veya şehrinden bul. Yalnızca bütün ülkenin listesi indirilir: konumun telefonunda kalır.",mqPays:"Ülke",mqChercher:"Cami adı veya şehir",mqChargement:"Camiler yükleniyor…",mqHorsLigne:"Bağlantı yok: daha sonra tekrar dene.",mqReessayer:"Tekrar dene",mqVide:"Bu ülke için henüz cami listesi yok.",mqAucune:"Cami bulunamadı. Şehrinin adını veya başka bir yazılışı dene.",mqSansNom:"Cami",mqSurDarsi:"Darsi'de",mqCredit:"Camiler: © OpenStreetMap katkıcıları, ODbL",mqAttente:"Camin henüz Darsi'ye katılmadı. Seçimin kaydedildi: imamı katılır katılmaz sorularını burada isimsiz olarak sorabileceksin.",mqEnAttente:"Caminin katılması bekleniyor",mqPasPartenaire:"Bu cami henüz Darsi'ye katılmadı."},
id:{mqNote:"Temukan masjidmu lewat nama atau kotanya. Hanya daftar seluruh negara yang diunduh: lokasimu tetap di ponselmu.",mqPays:"Negara",mqChercher:"Nama masjid atau kota",mqChargement:"Memuat masjid…",mqHorsLigne:"Tidak ada koneksi: coba lagi nanti.",mqReessayer:"Coba lagi",mqVide:"Belum ada daftar masjid untuk negara ini.",mqAucune:"Masjid tidak ditemukan. Coba nama kotamu atau ejaan lain.",mqSansNom:"Masjid",mqSurDarsi:"Di Darsi",mqCredit:"Masjid: © kontributor OpenStreetMap, ODbL",mqAttente:"Masjidmu belum bergabung dengan Darsi. Pilihanmu disimpan: begitu imamnya bergabung, kamu bisa mengajukan pertanyaan di sini tanpa nama.",mqEnAttente:"Menunggu masjid",mqPasPartenaire:"Masjid ini belum bergabung dengan Darsi."}
};
for(const l in I18N_MQ)Object.assign(I18N[l]=I18N[l]||{},I18N_MQ[l]);

const MQ=(()=>{
  const BASE='https://solaimanea.github.io/sunnati/mosquees/',MAX_CAR=60e6,FRAIS=90*864e5,PREF='darsi-mq-';
  const PAYS=('AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW').split(' ');
  const sans=s=>String(s).toLowerCase().replace(/ı/g,'i').normalize('NFD').replace(/[̀-ًͯ-ْٰ]/g,'')
    .replace(/[ʿʾ'’`\-.,()|/]/g,' ').replace(/\s+/g,' ').trim();
  const nomPays=cc=>{try{return new Intl.DisplayNames([S.langue||'fr'],{type:'region'}).of(cc)}catch(_){return cc}};
  const ID=/^[nwr]\d{1,12}$/,txt=(s,n)=>typeof s==='string'&&s.length<=n;
  function valider(brut){
    if(!Array.isArray(brut))return null;const l=[];
    for(const r of brut){if(!Array.isArray(r)||r.length<6)continue;const [n,a,v,lat,lng,id]=r;
      if(!txt(n,120)||!txt(a,240)||!txt(v,60)||!Number.isFinite(lat)||!Number.isFinite(lng)||typeof id!=='string'||!ID.test(id))continue;
      l.push({n,a,v,id,k:null})}
    return l;
  }
  const memo={};
  async function charger(cc){
    if(!PAYS.includes(cc))throw 'vide';if(memo[cc])return memo[cc];
    let c=null;try{c=JSON.parse(localStorage.getItem(PREF+cc)||'null')}catch(_){}
    const lc=c&&typeof c.t==='string'&&c.t.length<MAX_CAR?(()=>{try{return valider(JSON.parse(c.t))}catch(_){return null}})():null;
    if(lc&&lc.length&&Date.now()-c.d<FRAIS)return memo[cc]=lc;
    let r;try{r=await fetch(BASE+cc+'.json',{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache'})}catch(_){if(lc&&lc.length)return memo[cc]=lc;throw 'reseau'}
    if(r.status===404)throw 'vide';if(!r.ok){if(lc&&lc.length)return memo[cc]=lc;throw 'reseau'}
    const t2=await r.text();let l=null;try{l=t2.length<MAX_CAR?valider(JSON.parse(t2)):null}catch(_){}
    if(!l)throw 'illisible';
    try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith(PREF))localStorage.removeItem(k)}
      if(t2.length<2e6)localStorage.setItem(PREF+cc,JSON.stringify({d:Date.now(),t:t2}))}catch(_){}
    for(const k in memo)delete memo[k];return memo[cc]=l;
  }
  function chercher(liste,q){
    const mots=sans(q).split(' ').filter(Boolean);if(mots.join(' ').length<2)return [];
    const q1=mots.join(' '),res=[];
    for(const m of liste){if(m.k===null)m.k=sans(m.n+' '+m.a+' '+m.v);if(mots.every(w=>m.k.includes(w)))res.push(m);if(res.length>=3000)break}
    const rang=m=>(' '+sans(m.n+' '+m.a)).includes(' '+q1)?0:sans(m.v).startsWith(q1)?1:2;
    return res.sort((x,y)=>rang(x)-rang(y)||(x.n||'').localeCompare(y.n||'')).slice(0,50);
  }
  // Mosquée partenaire Darsi (liste Supabase) : même id OSM, sinon même nom et même ville.
  const partenaire=(m,P)=>(P||[]).find(p=>(p.osm&&p.osm===m.id)||(sans(p.nom)===sans(m.n)&&sans(p.ville)===sans(m.v)))||null;
  let pays=null,liste=null,res=[],partenaires=[],pour='fidele',minut=0;
  function ouvrir(o,P){
    pour=o;partenaires=P||[];const I=imamEtat();
    pays=(I.mosquee&&I.mosquee.cc)||pays||(((navigator.language||'').split('-')[1]||'').toUpperCase())||'FR';if(!PAYS.includes(pays))pays='FR';
    $('e-mosquees').innerHTML=boutonRetour(o==='imam'?'ouvrirParametres()':'ouvrirFamille()')+`<h2>${t('imamChoisir')}</h2>
      <p class="doux" style="line-height:1.5">${t('mqNote')}</p>
      <label for="mq-pays">${t('mqPays')}</label><select id="mq-pays" onchange="MQ.pays(this.value)">${PAYS.map(c=>[c,nomPays(c)]).sort((a,b)=>a[1].localeCompare(b[1])).map(([c,n])=>`<option value="${c}"${c===pays?' selected':''}>${esc(n)}</option>`).join('')}</select>
      <input id="mq-q" type="search" autocomplete="off" enterkeyhint="search" maxlength="60" placeholder="${t('mqChercher')}" oninput="MQ.saisie()">
      <div id="mq-liste" aria-live="polite"></div><p class="petit doux" style="margin-top:12px">${t('mqCredit')}</p>`;
    aller('mosquees');chargerPays();
  }
  function chargerPays(){
    const cc=pays,z=$('mq-liste');liste=null;z.innerHTML=`<div class="carte"><p class="doux">${t('mqChargement')}</p></div>`;
    charger(cc).then(l=>{if(cc!==pays)return;liste=l;afficher()}).catch(e=>{if(cc!==pays)return;
      z.innerHTML=`<div class="carte"><p class="doux">${t(e==='vide'?'mqVide':'mqHorsLigne')}</p>${e==='vide'?'':`<button class="btn sec" style="margin-top:10px" onclick="MQ.pays(MQ.cc())">${t('mqReessayer')}</button>`}</div>`});
  }
  function afficher(){
    const z=$('mq-liste');if(!z||!liste)return;const q=($('mq-q')||{}).value||'';
    res=chercher(liste,q);
    if(!res.length){z.innerHTML=sans(q).length<2?'':`<div class="carte"><p class="doux">${t('mqAucune')}</p></div>`;return}
    z.innerHTML=`<div class="carte">${res.map((m,i)=>{const p=partenaire(m,partenaires),autres=m.a?m.a.split('|').filter(x=>x&&x!==m.n).slice(0,1).join(''):'';
      return `<div class="ligne-theme" onclick="MQ.prendre(${i})"><div class="pastille">${ic('mosquee')}</div>
      <div class="milieu"><b>${esc(m.n||t('mqSansNom'))}</b>${autres?`<div class="petit">${esc(autres)}</div>`:''}<div class="petit">${esc(m.v)}</div></div>
      ${p?`<span class="mq-darsi">${t('mqSurDarsi')}</span>`:''}${ic('droite','sm')}</div>`}).join('')}</div>`;
  }
  function prendre(i){
    const m=res[i];if(!m)return;const p=partenaire(m,partenaires);
    const choix={osm:m.id,nom:m.n||t('mqSansNom'),ville:m.v,cc:pays,id:p?p.id:null,jour_reponse:p?p.jour_reponse:null};
    if(pour==='imam'){if(p)ouvrirEspaceImam(p);else notifier(t('mqPasPartenaire'));return}
    imamEtat().mosquee=choix;sauver();ouvrirImam();
  }
  return {ouvrir,prendre,partenaire,sans,cc:()=>pays,pays:c=>{if(PAYS.includes(c)){pays=c;chargerPays()}},saisie:()=>{clearTimeout(minut);minut=setTimeout(afficher,120)}};
})();

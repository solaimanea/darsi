/* Liens entre les applis JINA Studios (2026-12-09) : Darsi, Sunnati, Qur'ani. Même fichier dans les trois applis.
   - Un élément [data-appli="sunnati:wudu"] ouvre l'autre appli à cet endroit (schéma darsi:// sunnati:// qurani://).
   - Appli absente (rien ne s'est ouvert en 1,6 s) : sa fiche sur l'App Store ou Play. Sur le web : sa web app ou sa fiche.
   - Appli pas encore sortie (enLigne: false) : sa page sur getdarsi.com, jamais une fiche introuvable (2026-12-22).
     Le jour de sa sortie sur les 2 stores : passer enLigne à true dans les trois applis.
   - Lien reçu : seuls des chemins courts en lettres et chiffres passent (LIENS.ecouter). */
'use strict';
const APPLIS_JINA = {
  darsi:   { nom: 'Darsi',   ar: 'درسي',  sch: 'darsi://',   ios: '6841630938', and: 'com.jinastudios.darsi', web: 'https://app.getdarsi.com/', page: 'https://getdarsi.com/', enLigne: false },
  sunnati: { nom: 'Sunnati', ar: 'سنّتي', sch: 'sunnati://', ios: '6844760483', and: 'com.jinastudios.sunnati', page: 'https://getdarsi.com/nos-applis', enLigne: false },
  qurani:  { nom: "Qur'ani", ar: 'قرآني', sch: 'qurani://',  ios: '6843818249', and: 'com.jinastudios.qurani', page: 'https://getdarsi.com/nos-applis', enLigne: false }
};
const LIENS = (() => {
  const C = () => window.Capacitor;
  const natif = () => !!(C() && C().isNativePlatform && C().isNativePlatform());
  const store = A => !A.enLigne ? A.page : (/android/i.test(navigator.userAgent) ? 'https://play.google.com/store/apps/details?id=' + A.and : 'https://apps.apple.com/app/id' + A.ios);
  const CHEMIN = /^[a-z]{1,20}(\/[a-z0-9-]{1,20}){0,2}$/;
  function ouvrir(cle, chemin) {
    const A = APPLIS_JINA[cle]; if (!A) return;
    chemin = CHEMIN.test(chemin || '') ? chemin : '';
    if (!natif()) { window.open(A.web || store(A), '_blank', 'noopener'); return; }
    let parti = false; const v = () => { if (document.hidden) parti = true; };
    document.addEventListener('visibilitychange', v);
    location.href = A.sch + chemin;
    setTimeout(() => { document.removeEventListener('visibilitychange', v); if (!parti && !document.hidden) location.href = store(A); }, 1600);
  }
  function ecouter(traiter) {
    const P = natif() && C().Plugins && C().Plugins.App; if (!P) return;
    const lire = u => { try {
      const m = /^([a-z]+):\/\/([^?#]*)/.exec(u || ''); if (!m || !APPLIS_JINA[m[1]]) return;
      const c = m[2].replace(/\/$/, ''); if (CHEMIN.test(c)) traiter(c.split('/'));
    } catch (_) {} };
    P.addListener('appUrlOpen', e => lire(e && e.url));
    if (P.getLaunchUrl) P.getLaunchUrl().then(r => setTimeout(() => lire(r && r.url), 400)).catch(() => {});
  }
  // Ligne « JINA Studios » : les deux autres applis, avec leur icône (rien à traduire).
  function carte(moi, dossier, chemins) {
    return Object.entries(APPLIS_JINA).filter(([k]) => k !== moi).map(([k, A]) =>
      `<button class="app-soeur" data-appli="${k}:${(chemins && chemins[k]) || ''}"><img src="${dossier}${k}.png" alt="" width="40" height="40"><span><b>${A.nom}</b><span lang="ar" dir="rtl">${A.ar}</span></span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></button>`).join('');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-appli]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const i = b.dataset.appli.indexOf(':'); ouvrir(i < 0 ? b.dataset.appli : b.dataset.appli.slice(0, i), i < 0 ? '' : b.dataset.appli.slice(i + 1));
  }, true);
  return { ouvrir, ecouter, carte };
})();

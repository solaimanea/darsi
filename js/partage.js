/* Partage entre les applis JINA Studios sur le même téléphone (2026-12-09) : Darsi, Sunnati, Qur'ani.
   iPhone : App Group « group.com.jinastudios.partage » ; Android : ContentProvider de chaque appli, réservé aux deux autres.
   Chaque appli écrit SON état du jour (petit JSON) et lit celui des autres. Rien ne quitte le téléphone.
   Le jour commence à 4 h, comme dans les applis (jourCle / dhJourCle). Même fichier dans les trois applis. */
'use strict';
const PARTAGE = (() => {
  let mod = null;
  const P = () => { const C = window.Capacitor; if (!(C && C.isNativePlatform && C.isNativePlatform())) return null;
    if (!mod) mod = C.registerPlugin ? C.registerPlugin('Partage') : C.Plugins && C.Plugins.Partage; return mod; };
  const jour = () => { const x = new Date(Date.now() - 4 * 3600e3); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  const PR = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  let dernier = '';
  async function ecrire(cle, etat) {
    const p = P(); if (!p) return;
    const v = JSON.stringify(Object.assign({ j: jour() }, etat)); if (v === dernier) return; dernier = v;
    try { await p.ecrire({ cle, valeur: v }); } catch (_) {}
  }
  // État du jour d'une autre appli, contrôlé (types, listes permises) ; null si absent, ancien ou illisible.
  async function lire(cle) {
    const p = P(); if (!p) return null;
    try {
      const r = await p.lire({ cle }); const t = r && r.valeur; if (typeof t !== 'string' || !t || t.length > 4000) return null;
      const o = JSON.parse(t); if (!o || o.j !== jour()) return null;
      const liste = l => (Array.isArray(l) ? l.filter(k => PR.includes(k)) : []);
      return { j: o.j, brut: t, prieres: liste(o.prieres), apres: liste(o.apres), matin: o.matin === true, soir: o.soir === true, coran: o.coran === true, page: o.page === true };
    } catch (_) { return null; }
  }
  // Relit les autres applis au démarrage et à chaque retour dans l'appli.
  function suivre(f) {
    if (!P()) return;
    setTimeout(f, 1500);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(f, 300); });
  }
  return { ecrire, lire, suivre, jour, PR };
})();

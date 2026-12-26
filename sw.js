/* Darsi — service worker de la web app (généré par outils/preparer_web.sh à partir de outils/sw-modele.js).
   - À l'installation : met en cache TOUS les fichiers de l'appli → elle s'ouvre et fonctionne sans réseau.
   - Fichiers de l'appli : servis depuis le cache (instantané, hors ligne) ; page d'accueil et manifeste : en ligne d'abord.
   - Polices Google : gardées en cache après le premier chargement.
   - Serveur « Demander à l'imam » (Supabase) : toujours en direct, jamais mis en cache.
   - Vidéo d'ouverture : servie depuis le cache avec gestion des « plages » (Safari/iPhone l'exige pour les vidéos).
   - Nouvelle version mise en ligne → nouveau cache, l'ancien est supprimé. */
'use strict';
const VERSION = '21fb6cd2c225';
const CACHE = 'darsi-' + VERSION, POLICES = 'darsi-polices';
const FICHIERS = ["./", ".well-known/apple-app-site-association", ".well-known/assetlinks.json", "CNAME", "apple-touch-icon.png", "contenu/ar-ajouts.js", "contenu/ar-argent.js", "contenu/ar-expert.js", "contenu/ar-noms-sourates.js", "contenu/ar-plus.js", "contenu/ar.js", "contenu/bn-ajouts.js", "contenu/bn-argent.js", "contenu/bn-expert.js", "contenu/bn-noms-sourates.js", "contenu/bn-plus.js", "contenu/bn.js", "contenu/calendrier-ar.js", "contenu/calendrier-bn.js", "contenu/calendrier-de.js", "contenu/calendrier-en.js", "contenu/calendrier-es.js", "contenu/calendrier-fa.js", "contenu/calendrier-fr.js", "contenu/calendrier-ha.js", "contenu/calendrier-id.js", "contenu/calendrier-it.js", "contenu/calendrier-ms.js", "contenu/calendrier-nl.js", "contenu/calendrier-ru.js", "contenu/calendrier-sw.js", "contenu/calendrier-tr.js", "contenu/calendrier-ur.js", "contenu/contextes-ar.js", "contenu/contextes-bn.js", "contenu/contextes-de.js", "contenu/contextes-en.js", "contenu/contextes-es.js", "contenu/contextes-fa.js", "contenu/contextes-fr.js", "contenu/contextes-ha.js", "contenu/contextes-id.js", "contenu/contextes-it.js", "contenu/contextes-ms.js", "contenu/contextes-nl.js", "contenu/contextes-ru.js", "contenu/contextes-sw.js", "contenu/contextes-tr.js", "contenu/contextes-ur.js", "contenu/de-ajouts.js", "contenu/de-argent.js", "contenu/de-expert.js", "contenu/de-noms-sourates.js", "contenu/de-plus.js", "contenu/de.js", "contenu/en-ajouts.js", "contenu/en-argent.js", "contenu/en-expert.js", "contenu/en-noms-sourates.js", "contenu/en-plus.js", "contenu/en.js", "contenu/es-ajouts.js", "contenu/es-argent.js", "contenu/es-expert.js", "contenu/es-noms-sourates.js", "contenu/es-plus.js", "contenu/es.js", "contenu/fa-ajouts.js", "contenu/fa-argent.js", "contenu/fa-expert.js", "contenu/fa-noms-sourates.js", "contenu/fa-plus.js", "contenu/fa.js", "contenu/fr-ajouts.js", "contenu/fr-argent.js", "contenu/fr-expert.js", "contenu/fr-noms-sourates.js", "contenu/fr-plus.js", "contenu/fr.js", "contenu/ha-ajouts.js", "contenu/ha-argent.js", "contenu/ha-expert.js", "contenu/ha-noms-sourates.js", "contenu/ha-plus.js", "contenu/ha.js", "contenu/id-ajouts.js", "contenu/id-argent.js", "contenu/id-expert.js", "contenu/id-noms-sourates.js", "contenu/id-plus.js", "contenu/id.js", "contenu/invocations-ar.js", "contenu/invocations-bn.js", "contenu/invocations-de.js", "contenu/invocations-en.js", "contenu/invocations-es.js", "contenu/invocations-fa.js", "contenu/invocations-fr.js", "contenu/invocations-ha.js", "contenu/invocations-id.js", "contenu/invocations-it.js", "contenu/invocations-ms.js", "contenu/invocations-nl.js", "contenu/invocations-ru.js", "contenu/invocations-sw.js", "contenu/invocations-tr.js", "contenu/invocations-ur.js", "contenu/it-ajouts.js", "contenu/it-argent.js", "contenu/it-expert.js", "contenu/it-noms-sourates.js", "contenu/it-plus.js", "contenu/it.js", "contenu/legal-ar.js", "contenu/legal-bn.js", "contenu/legal-de.js", "contenu/legal-en.js", "contenu/legal-es.js", "contenu/legal-fa.js", "contenu/legal-fr.js", "contenu/legal-ha.js", "contenu/legal-id.js", "contenu/legal-it.js", "contenu/legal-ms.js", "contenu/legal-nl.js", "contenu/legal-ru.js", "contenu/legal-sw.js", "contenu/legal-tr.js", "contenu/legal-ur.js", "contenu/ms-ajouts.js", "contenu/ms-argent.js", "contenu/ms-expert.js", "contenu/ms-noms-sourates.js", "contenu/ms-plus.js", "contenu/ms.js", "contenu/nl-ajouts.js", "contenu/nl-argent.js", "contenu/nl-expert.js", "contenu/nl-noms-sourates.js", "contenu/nl-plus.js", "contenu/nl.js", "contenu/rappels.js", "contenu/ru-ajouts.js", "contenu/ru-argent.js", "contenu/ru-expert.js", "contenu/ru-noms-sourates.js", "contenu/ru-plus.js", "contenu/ru.js", "contenu/sw-ajouts.js", "contenu/sw-argent.js", "contenu/sw-expert.js", "contenu/sw-noms-sourates.js", "contenu/sw-plus.js", "contenu/sw.js", "contenu/tr-ajouts.js", "contenu/tr-argent.js", "contenu/tr-expert.js", "contenu/tr-noms-sourates.js", "contenu/tr-plus.js", "contenu/tr.js", "contenu/ur-ajouts.js", "contenu/ur-argent.js", "contenu/ur-expert.js", "contenu/ur-noms-sourates.js", "contenu/ur-plus.js", "contenu/ur.js", "css/barre-verre.css", "css/nour.css", "css/polices/amiri-arabic-bd662c.woff2", "css/polices/amiri-arabic-dcbe32.woff2", "css/polices/amiri-latin-a5e2ba.woff2", "css/polices/amiri-latin-cea212.woff2", "css/polices/amiri-latin-ext-64001b.woff2", "css/polices/amiri-latin-ext-c417e9.woff2", "css/polices/fraunces-latin-5d2835.woff2", "css/polices/fraunces-latin-ext-359211.woff2", "css/polices/inter-latin-65850a.woff2", "css/polices/inter-latin-ext-01ba6c.woff2", "css/polices/polices.css", "css/polices/tajawal-arabic-69e227.woff2", "css/polices/tajawal-arabic-9dedb6.woff2", "css/polices/tajawal-arabic-cd125f.woff2", "css/polices/tajawal-latin-ae2ff2.woff2", "css/polices/tajawal-latin-fc0025.woff2", "css/polices/tajawal-latin-fc627d.woff2", "css/themes/figue.css", "css/themes/grenade.css", "css/themes/mono.css", "css/themes/terracotta.css", "css/themes/terre.css", "css/themes/terre2.css", "css/themes/vert.css", "favicon.png", "index.html", "js/ajuste-versets.js", "js/app.js", "js/barre-verre.js", "js/compte.js", "js/coran-audio.js", "js/decouvrir.js", "js/dhikr-voix.js", "js/dhikr.js", "js/distinctions.js", "js/en_ligne.js", "js/fonds-mini.js", "js/geomag.js", "js/glisser-retour.js", "js/grades.js", "js/groupes.js", "js/i18n.js", "js/icones.js", "js/imam.js", "js/invitation.js", "js/liens-applis.js", "js/lune.js", "js/mosquees.js", "js/niveau.js", "js/notifs.js", "js/partage-applis.js", "js/partage.js", "js/plus.js", "js/prieres.js", "js/pwa.js", "js/ramadan-soir.js", "js/reglages.js", "js/signaler.js", "js/sources.js", "js/structure.js", "js/theme.js", "js/tirer.js", "media/applis/qurani.png", "media/applis/sunnati.png", "media/jina.webp", "pwa/apple-touch-icon.png", "pwa/ic-cafe-180.png", "pwa/ic-cafe-192.png", "pwa/ic-cafe-512.png", "pwa/ic-figue-180.png", "pwa/ic-figue-192.png", "pwa/ic-figue-512.png", "pwa/ic-grenade-180.png", "pwa/ic-grenade-192.png", "pwa/ic-grenade-512.png", "pwa/ic-nuit-180.png", "pwa/ic-nuit-192.png", "pwa/ic-nuit-512.png", "pwa/ic-sable-180.png", "pwa/ic-sable-192.png", "pwa/ic-sable-512.png", "pwa/ic-vert-180.png", "pwa/ic-vert-192.png", "pwa/ic-vert-512.png", "pwa/icone-192.png", "pwa/icone-512.png", "pwa/index.html", "pwa/logo-darsi-plus.png", "pwa/logo-darsi.png", "pwa/manifest-cafe.webmanifest", "pwa/manifest-figue.webmanifest", "pwa/manifest-grenade.webmanifest", "pwa/manifest-nuit.webmanifest", "pwa/manifest-sable.webmanifest", "pwa/manifest-vert.webmanifest", "pwa/manifest.webmanifest"];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })));   // jamais un ancien fichier gardé par le navigateur
    // 2026-11-30 : plus de vidéo d'ouverture à mettre en cache (logo + halo en CSS)
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('darsi-') && k !== CACHE && k !== POLICES) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function plage(req) {   // réponse 206 pour la vidéo (Safari demande la vidéo par morceaux)
  const r = await caches.match('media/intro.mp4');
  if (!r) return fetch(req);
  const b = await r.blob(), m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m) return new Response(b, { headers: { 'Content-Type': 'video/mp4', 'Content-Length': b.size, 'Accept-Ranges': 'bytes' } });
  const debut = m[1] ? +m[1] : 0, fin = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
  return new Response(b.slice(debut, fin + 1), { status: 206, headers: {
    'Content-Type': 'video/mp4', 'Content-Range': `bytes ${debut}-${fin}/${b.size}`, 'Content-Length': fin - debut + 1, 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;                                   // envois au serveur : jamais interceptés
  if (url.hostname.endsWith('supabase.co')) return;                   // questions à l'imam : toujours en direct
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const c = await caches.open(POLICES), r = await c.match(req);
      const frais = fetch(req).then(n => { if (n.ok || n.type === 'opaque') c.put(req, n.clone()); return n; }).catch(() => r);
      return r || frais;
    })());
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('/media/intro.mp4')) { e.respondWith(plage(req)); return; }
  // Page d'accueil, manifeste et pages de secours : TOUJOURS en ligne d'abord (versions à jour, adresse de démarrage juste),
  // le cache ne sert que sans réseau.
  if (req.mode === 'navigate' || url.pathname.endsWith('.webmanifest')) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try { const n = await fetch(req, { cache: 'no-store' }); if (n.ok && req.mode !== 'navigate') c.put(req, n.clone()); return n; }
      catch (x) { return (req.mode === 'navigate' ? ((await c.match('./')) || (await c.match('index.html'))) : (await c.match(req, { ignoreSearch: true }))) || new Response('', { status: 504 }); }
    })());
    return;
  }
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    // La page demande ses fichiers avec ?v=version : on ne sert le cache que s'il est de CETTE version (pas de mélange ancien / nouveau)
    const v = url.searchParams.get('v'), r = await c.match(req, { ignoreSearch: true });
    if (r && (!v || v === VERSION)) return r;
    try { const n = await fetch(req); if (n.ok && !v) c.put(req, n.clone()); return n; }
    catch (x) { return r || new Response('', { status: 504 }); }
  })());
});

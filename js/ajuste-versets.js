/* 2026-12-10 : textes du Coran (avec ﴿n﴾) : si une taille un peu plus petite (jusqu'à −12 %) fait gagner une ligne, on la prend.
   Évite une dernière ligne presque vide (numéro de verset seul en dessous). Le numéro reste collé au mot d'avant (esc, app.js). */
'use strict';
(() => {
  const vu = new WeakMap();
  function lignes(el) {
    const r = document.createRange(); r.selectNodeContents(el); const tops = [];
    for (const x of r.getClientRects()) { if (x.width < 1) continue; if (!tops.some(y => Math.abs(y - x.top) < x.height * 0.5)) tops.push(x.top); }
    return tops.length;
  }
  function ajuster(el) {
    const w = el.clientWidth; if (!w || vu.get(el) === w) return; vu.set(el, w);
    el.style.fontSize = ''; const f0 = parseFloat(getComputedStyle(el).fontSize), n0 = lignes(el); if (n0 < 2) return;
    for (const k of [0.96, 0.92, 0.88]) { el.style.fontSize = (f0 * k) + 'px'; if (lignes(el) < n0) return; }
    el.style.fontSize = '';
  }
  function tout() { document.querySelectorAll('.ar').forEach(el => { if (/[﴾﴿]/.test(el.textContent)) ajuster(el); }); }
  let att = 0;
  new MutationObserver(() => { if (att) return; att = requestAnimationFrame(() => { att = 0; tout(); }); }).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', tout);
})();

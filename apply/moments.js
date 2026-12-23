'use strict';
// Freera Moments: 30 Folien über dem Player (26 Zitate, 4 eigene Texte). Unabhängig von der Musik: ein Wechsel berührt den Player nicht.
(() => {
  const root = document.getElementById('moments'); if (!root) return;
  const deck = root.querySelector('.deck'), count = root.querySelector('.count'), toggle = root.querySelector('.toggle'), prev = root.querySelector('.prev'), next = root.querySelector('.next');
  const t = (s, v) => window.siteI18n ? siteI18n.t(s, v) : s, rtl = () => document.documentElement.dir === 'rtl', key = 'freera.moments.history.v1';
  const quotes = [...deck.querySelectorAll('article:not(.calmtext)')], own = [...deck.querySelectorAll('.calmtext')]; let seen = [];
  try { const s = JSON.parse(localStorage.getItem(key)); if (Array.isArray(s)) seen = [...new Set(s.filter(i => Number.isInteger(i) && quotes[i]))]; } catch {}
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Noch nicht gesehene Zitate zuerst; waren alle dran, beginnt eine neue Runde
  const ids = quotes.map((_, i) => i); if (seen.length === ids.length) seen = seen.slice(-1);
  const slides = [...shuffle(ids.filter(i => !seen.includes(i))), ...shuffle([...seen])].map(i => quotes[i]); own.forEach((card, i) => slides.splice(1 + i * 7, 0, card)); deck.replaceChildren(...slides);
  let pos = 0, visible = false, paused = matchMedia('(prefers-reduced-motion:reduce)').matches, x, y;
  const bar = root.querySelector('.clock i').animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 15000, fill: 'forwards' });
  function remember() { const id = quotes.indexOf(slides[pos]); if (id < 0 || !visible || document.hidden) return; seen = [...seen.filter(i => i !== id), id]; try { localStorage.setItem(key, JSON.stringify(seen)); } catch {} }
  function sync() {
    remember(); toggle.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paused ? 'M8 5v14l11-7z' : 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z'}"/></svg>`;
    toggle.setAttribute('aria-label', t(paused ? 'Folien abspielen' : 'Folien anhalten')); deck.setAttribute('aria-live', paused ? 'polite' : 'off'); if (visible && !paused && !document.hidden) bar.play(); else bar.pause();
  }
  // Fehlt eine Übersetzung, steht das Zitat auf Englisch da: dann nicht doppelt zeigen
  function labels() { for (const a of quotes) a.querySelector('.orig').hidden = a.querySelector('.orig').textContent === a.querySelector('q').textContent; root.setAttribute('aria-roledescription', t('Karussell')); prev.setAttribute('aria-label', t('Vorherige Folie')); next.setAttribute('aria-label', t('Nächste Folie')); slides.forEach((s, i) => s.setAttribute('aria-label', t('Folie {n} von {m}', { n: i + 1, m: slides.length }))); sync(); }
  function show(i) { pos = (i + slides.length) % slides.length; slides.forEach((s, k) => { s.inert = k !== pos; s.setAttribute('aria-hidden', String(k !== pos)); }); count.textContent = String(pos + 1).padStart(2, '0') + ' / ' + slides.length; bar.currentTime = 0; sync(); }
  // SVG ohne Zeigerereignisse (CSS): sonst wäre das Klickziel nach dem Symbolwechsel nicht mehr im Bereich und die Musik ginge an
  toggle.onclick = () => { paused = !paused; sync(); }; prev.onclick = () => show(pos - 1); next.onclick = () => show(pos + 1); bar.onfinish = () => show(pos + 1);
  root.addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); show(pos + ((e.key === 'ArrowRight') !== rtl() ? 1 : -1)); });
  deck.addEventListener('focusin', () => { paused = true; sync(); });
  deck.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  deck.addEventListener('touchend', e => { const p = e.changedTouches[0], dx = p.clientX - x; if (Math.abs(dx) > Math.max(45, Math.abs(p.clientY - y))) show(pos + ((dx < 0) !== rtl() ? 1 : -1)); });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(e => { visible = e[e.length - 1].intersectionRatio >= 0.3; sync(); }, { threshold: 0.3 }).observe(root);
  if (window.siteI18n) siteI18n.onChange(labels); show(0); labels();
})();

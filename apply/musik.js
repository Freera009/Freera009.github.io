'use strict';
// Musik auf der Startseite: jeder Besuch beginnt mit dem nächsten Stück. Start erst nach dem ersten Klick (Browser erlauben Ton nicht früher).
// Wer stoppt, hört beim nächsten Besuch nichts mehr, bis er selbst wieder startet. Die MP3 liegen nur im Website-Repository unter apply/musik/.
(() => {
  const K = 'Kevin MacLeod', BY = 'CC BY 4.0', L4 = 'https://creativecommons.org/licenses/by/4.0/';
  // Datei, Titel, Stimmung (j = Jazz, m = Ruhe); abwechselnd sortiert
  const T = `backbay-lounge|Backbay Lounge|j
cuencos-tibetanos|Cuencos tibetanos|m
night-in-venice|Night in Venice|j
himalayan-atmosphere|Himalayan Atmosphere|m
bossa-antigua|Bossa Antigua|j
that-zen-moment|That Zen Moment|m
cool-vibes|Cool Vibes|j
water-lily|Water Lily|m
lobby-time|Lobby Time|j
frozen-star|Frozen Star|m
vibing-over-venus|Vibing Over Venus|j
ripples|Ripples|m
airport-lounge|Airport Lounge|j
ethereal-relaxation|Ethereal Relaxation|m
bossabossa|BossaBossa|j
meditation-impromptu-01|Meditation Impromptu 01|m
jazz-brunch|Jazz Brunch|j
river-fire|River Fire|m
late-night-radio|Late Night Radio|j
dream-culture|Dream Culture|m
apero-hour|Apero Hour|j
enchanted-journey|Enchanted Journey|m
study-and-relax|Study And Relax|j
nightdreams|Nightdreams|m
smooth-lovin|Smooth Lovin|j
gymnopedie-no-1|Gymnopedie No. 1|m
ultralounge|Ultralounge|j
silver-flame|Silver Flame|m
on-hold-for-you|On Hold for You|j
clear-air|Clear Air|m
fresh-air|Fresh Air|m
reawakening|Reawakening|m
windswept|Windswept|m
water-droplets-on-the-river|Water Droplets on the River|m
cherry-blossom|Cherry Blossom|m
truth-in-the-stones|Truth in the Stones|m
living-voyage|Living Voyage|m
finding-movement|Finding Movement|m`.split('\n').map(l => { const [file, title, mood] = l.split('|'); return { file, title, mood, by: K, site: 'https://incompetech.com', lic: BY, url: L4 }; });
  Object.assign(T.find(x => x.file === 'cuencos-tibetanos'), { by: 'Luis Alvaz', site: 'https://commons.wikimedia.org/wiki/File:Cuencos_tibetanos_al_ser_percutidos.wav', lic: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' });
  Object.assign(T.find(x => x.file === 'himalayan-atmosphere'), { lic: 'CC BY 3.0', url: 'https://creativecommons.org/licenses/by/3.0/us/' });
  const box = document.getElementById('musik'); if (!box) return;
  const $ = s => box.querySelector(s), t = s => window.siteI18n ? siteI18n.t(s) : s, get = k => { try { return localStorage.getItem(k); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const audio = new Audio(); audio.preload = 'none'; let mood = '', fails = 0, fade = 0, vol = Math.min(1, Math.max(0.05, +get('fa-musik-laut') || 0.25)), resume = false;
  let at = ((+get('fa-musik-nr') || 0) % T.length + T.length) % T.length; put('fa-musik-nr', at + 1); // nächster Besuch, nächstes Stück
  // Kleiner Regler, der beim Scrollen sichtbar bleibt
  const mini = document.createElement('div'); mini.id = 'fa-musik'; mini.hidden = true; mini.innerHTML = '<button type="button" data-m="play"></button><a href="#musik"></a><button type="button" data-m="next">⏭</button>'; document.body.append(mini);
  const rise = () => { clearInterval(fade); audio.volume = 0; fade = setInterval(() => { audio.volume = Math.min(vol, audio.volume + vol / 25); if (audio.volume >= vol) clearInterval(fade); }, 100); };
  function paint() {
    const x = T[at], on = !audio.paused; box.classList.toggle('on', on); $('.now b').textContent = x.title;
    const by = $('.now small'); by.replaceChildren(Object.assign(document.createElement('a'), { href: x.site, target: '_blank', rel: 'noopener', textContent: x.by }), ' · ', Object.assign(document.createElement('a'), { href: x.url, target: '_blank', rel: 'noopener license', textContent: x.lic }));
    for (const b of document.querySelectorAll('[data-m=play]')) { b.textContent = on ? '⏸' : '▶'; b.setAttribute('aria-label', t(on ? 'Musik anhalten' : 'Musik abspielen')); }
    for (const b of document.querySelectorAll('[data-m=next]')) b.setAttribute('aria-label', t('Nächstes Stück'));
    mini.querySelector('a').textContent = '♪ ' + x.title;
    for (const b of box.querySelectorAll('[data-mood]')) b.setAttribute('aria-pressed', String(b.dataset.mood === mood));
  }
  async function play() {
    const src = '/apply/musik/' + T[at].file + '.mp3'; if (!audio.src.endsWith(src)) audio.src = src;
    rise(); try { await audio.play(); fails = 0; mini.hidden = false; } catch (e) { if (e.name === 'NotAllowedError') arm(); } paint();
  }
  const stop = () => { audio.pause(); paint(); };
  function next() { do at = (at + 1) % T.length; while (mood && T[at].mood !== mood); put('fa-musik-nr', at + 1); return play(); }
  audio.onended = next; audio.onerror = () => { if (audio.src && ++fails < 4) next(); else paint(); };
  const act = e => {
    const b = e.target.closest('[data-m],[data-mood]'); if (!b) return; disarm();
    if (b.dataset.m === 'next') { put('fa-musik', 'an'); next(); } else if (b.dataset.m === 'play') { if (audio.paused) { put('fa-musik', 'an'); play(); } else { put('fa-musik', 'aus'); stop(); } }
    else { mood = b.dataset.mood; put('fa-musik', 'an'); mood && T[at].mood !== mood ? next() : audio.paused ? play() : paint(); }
  };
  box.addEventListener('click', act); mini.addEventListener('click', act);
  $('input').value = vol * 100; $('input').oninput = e => { clearInterval(fade); vol = audio.volume = e.target.value / 100; put('fa-musik-laut', vol); };
  // Im Hintergrund-Tab Pause, danach weiter
  document.addEventListener('visibilitychange', () => { if (document.hidden) { resume = !audio.paused; if (resume) audio.pause(); } else if (resume) play(); });
  // Start beim ersten Klick, aber nicht bei Links, die von der Seite wegführen
  const first = e => { if (box.contains(e.target) || mini.contains(e.target)) return; const a = e.target.closest?.('a[href]'); if (a && !(a.getAttribute('href') || '').startsWith('#')) return; disarm(); play(); };
  const arm = () => document.addEventListener('click', first), disarm = () => document.removeEventListener('click', first);
  if (get('fa-musik') !== 'aus' && !navigator.connection?.saveData) arm();
  const list = $('.credits ul'); for (const x of T) list.append(Object.assign(document.createElement('li'), { textContent: `„${x.title}“ – ${x.by}, ${x.lic}` }));
  if (window.siteI18n) siteI18n.onChange(paint); paint();
})();

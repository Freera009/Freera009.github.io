'use strict';
// Support-Chat (KI) für Website, Kundenkonto und Webversion. Nachrichten werden nicht gespeichert.
// Im Konto ergänzt support-tools.js Schnellaktionen, Karten und das Einlesen von Einladungen (window.faChatTools).
(() => {
  if (window.top !== window) return; // im Kabinett eingebettet: Der Chat gehört zur äußeren Seite
  const BASE = 'https://zsmtyajbbyqnximmsrzn.supabase.co/functions/v1/api/v1/', tools = window.faChatTools || null;
  const t = s => (window.siteI18n ? window.siteI18n.t(s) : s);
  const css = `
#fa-chat,#fa-chat *{box-sizing:border-box}#fa-chat [hidden]{display:none!important}
@property --fa-a{syntax:'<angle>';inherits:false;initial-value:0deg}
#fa-chat-btn{position:fixed;bottom:22px;inset-inline-end:22px;z-index:60;height:60px;padding:0 24px 0 7px;border-radius:32px;border:2px solid transparent;cursor:pointer;color:#fff;font:700 15px/1 Inter,system-ui,sans-serif;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#0b2a30,#14505a) padding-box,conic-gradient(from var(--fa-a),#ff6a35,#ffc38a,#2fb8a6,#0f3a41,#ff6a35) border-box;box-shadow:0 16px 36px -8px #0b2a3099;transition:transform .2s,box-shadow .2s;animation:fa-ring 7s linear infinite}
@keyframes fa-ring{to{--fa-a:360deg}}#fa-chat-btn i{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 30% 22%,#ffc08f,#ff6a35 48%,#d83c10)}#fa-chat-btn svg{width:27px;height:27px;fill:#fff;stroke:none}#fa-chat-btn span{white-space:nowrap}
#fa-chat-btn:hover{transform:translateY(-3px);color:#fff;box-shadow:0 24px 44px -10px #0b2a30b3}#fa-chat-btn[aria-expanded=true]{padding-inline:7px}#fa-chat-btn[aria-expanded=true] span{display:none}@media(max-width:900px){#fa-chat-btn{padding:5px!important;width:auto!important;height:auto!important}#fa-chat-btn span{display:none}}
#fa-chat{position:fixed;bottom:94px;inset-inline-end:22px;z-index:60;width:min(420px,calc(100vw - 24px));height:min(680px,calc(100vh - 116px));background:#f4f6f4;border-radius:22px;box-shadow:0 24px 70px rgba(15,35,40,.3);display:flex;flex-direction:column;overflow:hidden;font:15px/1.5 Inter,system-ui,sans-serif;color:#14343b;animation:fa-in .2s ease-out}
#fa-chat[hidden]{display:none}@keyframes fa-in{from{opacity:0;transform:translateY(14px)}}
#fa-chat button{font:600 14px/1.35 Inter,system-ui,sans-serif;cursor:pointer;border:0;margin:0;display:inline-flex;align-items:center;gap:8px;text-align:start;color:inherit;background:none;padding:0}
#fa-chat svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
#fa-chat header{all:unset;display:flex;align-items:center;gap:11px;background:linear-gradient(120deg,#0b2a30,#14505a);color:#fff;padding:15px 16px}
#fa-chat header i{width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 30% 22%,#ffc08f,#ff6a35 48%,#d83c10);display:grid;place-items:center;font:800 18px "Inter Tight",Inter,sans-serif}
#fa-chat header div{flex:1;min-width:0}#fa-chat header b{display:block;font-size:15px}#fa-chat header small{color:#c0d6d3;font-size:12px}
#fa-chat header button{width:36px;height:36px;justify-content:center;border-radius:10px;color:#fff}#fa-chat header button:hover{background:#ffffff1f}
#fa-msgs{flex:1;overflow:auto;overscroll-behavior:contain;padding:16px 14px;display:flex;flex-direction:column;gap:10px}
.fa-m{max-width:88%;padding:11px 14px;border-radius:17px;overflow-wrap:anywhere;animation:fa-in .18s ease-out}.fa-m p{margin:0;color:inherit;font-size:15px}.fa-m p+p,.fa-m ul+p,.fa-m p+ul{margin-top:8px}.fa-m ul{margin:0;padding-inline-start:18px}
.fa-m.a{background:#fff;align-self:flex-start;border-end-start-radius:5px;box-shadow:0 1px 2px #122c3314}.fa-m.u{background:#14474e;color:#fff;align-self:flex-end;border-end-end-radius:5px}.fa-m a{display:inline;color:#b5401c;text-decoration:underline}.fa-m img{display:block;max-width:180px;max-height:160px;border-radius:10px}
.fa-dots{display:flex;gap:5px;padding:5px 2px}.fa-dots i{width:8px;height:8px;border-radius:50%;background:#8da2a4;animation:fa-b 1s infinite}.fa-dots i:nth-child(2){animation-delay:.15s}.fa-dots i:nth-child(3){animation-delay:.3s}@keyframes fa-b{30%{transform:translateY(-5px)}60%{transform:none}}
#fa-acts{display:grid;grid-template-columns:1fr 1fr;gap:9px}#fa-acts button{flex-direction:column;align-items:flex-start;gap:9px;background:#fff;border:1px solid #dce5e2;border-radius:15px;padding:13px 14px}#fa-acts button:hover{border-color:#8fb0b0;color:#14343b}#fa-acts svg{width:22px;height:22px;color:#c2491f}#fa-acts .big{grid-column:1/-1;flex-direction:row;align-items:center;background:#fff1e9;border-color:#ffd0b8}
#fa-chips{display:flex;flex-wrap:wrap;gap:7px}#fa-chips button{border:1px solid #cfdad7;background:#fff;border-radius:20px;padding:8px 13px;font-size:13px}#fa-chips button:hover{border-color:#8fb0b0;color:#14343b}
.fa-card{align-self:stretch;background:#fff;border-radius:17px;padding:15px 16px;box-shadow:0 1px 2px #122c3314;display:grid;gap:11px;animation:fa-in .18s ease-out}.fa-card h4{margin:0;font:700 16px "Inter Tight",Inter,sans-serif;display:flex;gap:9px;align-items:center}.fa-card p{margin:0;font-size:14px;color:#526a6e}.fa-card.ok{background:#e6f4ee}.fa-card.ok h4 svg{color:#1d7a5a}
.fa-card dl{margin:0;display:grid;gap:7px;font-size:14px}.fa-card dl div{display:grid;grid-template-columns:88px 1fr;gap:10px}.fa-card dt{color:#607477}.fa-card dd{margin:0;font-weight:600;overflow-wrap:anywhere}
.fa-card .row{display:flex;flex-wrap:wrap;gap:8px}#fa-chat .go{background:#14373c;color:#fff;border-radius:11px;padding:10px 15px}#fa-chat .go:hover{background:#23505a;color:#fff}#fa-chat .go:disabled{opacity:.6}#fa-chat .alt{border:1px solid #c8d6d3;background:#fff;border-radius:11px;padding:9px 14px}#fa-chat .alt:hover{background:#f4f7f6;color:#14343b}
.fa-card label{display:grid;gap:4px;font-size:13px;font-weight:600}.fa-card input,.fa-card textarea{width:100%;font:15px Inter,system-ui,sans-serif;border:1px solid #cfdad7;border-radius:10px;padding:9px 11px;background:#fff;color:#14343b;margin:0}.fa-card textarea{min-height:84px;resize:vertical}.fa-card .two{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.fa-line{display:flex;gap:11px;align-items:center;border-top:1px solid #e8eeeb;padding-top:11px;color:inherit;text-decoration:none}.fa-line>span{flex:1;min-width:0;display:grid}.fa-line b,.fa-line small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fa-line b{font-size:14px}.fa-line small{color:#607477;font-size:12.5px}.fa-day{width:46px;text-align:center;border-radius:11px;background:#efe7ff;color:#5b3a94;font-size:11px;line-height:1.2;padding:6px 0;flex:none}.fa-day b{display:block;font-size:19px}
#fa-chat.drop:after{content:attr(data-drop);position:absolute;inset:10px;border:3px dashed #f04a1d;border-radius:16px;background:#fff1e9f2;display:grid;place-items:center;font-weight:700;text-align:center;padding:30px}
#fa-note{font-size:11.5px;line-height:1.4;color:#526a6e;padding:8px 16px 0;background:#fff}
#fa-form{display:flex;gap:7px;padding:10px 12px 12px;background:#fff;align-items:flex-end;margin:0}#fa-form textarea{flex:1;border:1px solid #cfdad7;border-radius:20px;padding:10px 15px;font:15px/1.4 Inter,system-ui,sans-serif;min-width:0;min-height:42px;height:42px;max-height:130px;resize:none;margin:0;color:inherit;background:#fff}
#fa-form button{width:42px;height:42px;justify-content:center;border-radius:50%;flex:none}#fa-form [type=submit]{background:#f04a1d;color:#fff}#fa-form [type=submit]:hover{background:#d63f14}#fa-clip:hover{background:#eef3f1;color:#14343b}
@media(max-width:560px){#fa-chat{inset:auto 0 0 0!important;width:100%;height:min(88dvh,760px)!important;border-radius:22px 22px 0 0;z-index:70}#fa-chat-btn{bottom:16px;inset-inline-end:16px}}
@media(prefers-reduced-motion:reduce){#fa-chat,.fa-m,.fa-card,.fa-dots i,#fa-chat-btn{animation:none;transition:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const ICONS = { chat: 'M4 5h16v11H8l-4 4zM8 9h8M8 12h5', x: 'M6 6l12 12M18 6 6 18', send: 'M5 12h14M13 6l6 6-6 6', clip: 'M20 11l-8.500 8.500a5 5 0 0 1-7-7L13 4a3.500 3.500 0 0 1 5 5l-8.500 8.500a2 2 0 0 1-3-3L14 7', mail: 'M3 6h18v13H3zM3 7l9 7 9-7', cal: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16', search: 'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14M15.500 15.500 21 21', star: 'M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z', chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2', check: 'M4 12l5 5L20 6', again: 'M20 5v6h-6M20 11a8 8 0 1 0-2 7' };
  const icon = k => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS(s.namespaceURI, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICONS[k]); s.append(p); return s; };
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.flat().filter(k => k != null && k !== false)); return e; };
  // Sprechblase mit Funken: eigenes Zeichen für den KI-Support
  const spark = () => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS(s.namespaceURI, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.style.cssText = 'fill:#fff;stroke:none'; p.setAttribute('fill-rule', 'evenodd'); p.setAttribute('d', 'M12 2.500c5.800 0 10 3.600 10 8.500s-4.200 8.500-10 8.500c-1 0-2-.1-2.900-.3L4.600 21.500c-.5.200-1-.2-.9-.7l.7-3.500C2.900 15.700 2 13.500 2 11c0-4.900 4.200-8.500 10-8.500zM11 6.200l-1.100 3.200-3.200 1.100 3.200 1.100L11 14.800l1.100-3.200 3.200-1.100-3.200-1.100zM16.400 11.800l-.6 1.700-1.700.6 1.700.6.6 1.700.6-1.700 1.700-.6-1.700-.6z'); s.append(p); return s; };
  const btnText = el('span'), btn = el('button', { id: 'fa-chat-btn', type: 'button' }, el('i', {}, spark()), btnText); btn.setAttribute('aria-expanded', 'false');
  const msgs = el('div', { id: 'fa-msgs' }), acts = el('div', { id: 'fa-acts' }), chips = el('div', { id: 'fa-chips' }); msgs.setAttribute('aria-live', 'polite');
  const input = el('textarea', { id: 'fa-in', rows: 1, maxLength: tools ? 12000 : 1000, autocomplete: 'off' }), x = el('button', { type: 'button', id: 'fa-x' }, icon('x')), again = el('button', { type: 'button' }, icon('again')), submit = el('button', { type: 'submit' }, icon('send'));
  const file = el('input', { type: 'file', hidden: true, accept: 'image/*,application/pdf,.pdf,.eml,.txt,.ics,message/rfc822,text/plain,text/calendar' }), clip = el('button', { type: 'button', id: 'fa-clip' }, icon('clip'));
  const name = el('b'), sub = el('small'), note = el('div', { id: 'fa-note' });
  const form = el('form', { id: 'fa-form' }, tools ? [clip, file] : null, input, submit), box = el('div', { id: 'fa-chat', hidden: true }, el('header', {}, el('i', {}, spark()), el('div', {}, name, sub), tools ? again : null, x), msgs, note, form);
  box.setAttribute('role', 'dialog'); document.body.append(btn, box);
  let hist = [], busy = false, started = false, run = 0;
  const CHIPS = tools ? ['Mein Profil ist fertig. Was jetzt?', 'Warum finde ich wenige Stellen?', 'Wie funktioniert der Automatik-Modus?'] : ['Was kostet Freera Apply?', 'Wie funktioniert der Automatik-Modus?', 'Muss mein Computer an sein?', 'Läuft es auf dem Handy?'];
  const down = () => { msgs.scrollTop = msgs.scrollHeight; };
  // Antwort der KI: nur Absätze, Listen, Fettdruck und https-Links. Nie als HTML einsetzen.
  function inline(text) { return text.split(/(\*\*[^*]+\*\*|https:\/\/[^\s<>()]+[^\s<>().,;:!?])/g).map(p => /^\*\*.+\*\*$/.test(p) ? el('strong', {}, p.slice(2, -2)) : /^https:\/\//.test(p) ? el('a', { href: p, target: '_blank', rel: 'noopener' }, p.replace(/^https:\/\//, '')) : p); }
  function rich(text) { const out = []; let ul = null; for (const line of String(text).split('\n').map(l => l.trim())) { const m = /^(?:[-•*]|\d+\.)\s+(.+)$/.exec(line); if (m) { if (!ul) out.push(ul = el('ul')); ul.append(el('li', {}, inline(m[1]))); } else { ul = null; if (line) out.push(el('p', {}, inline(line.replace(/^#+\s*/, '')))); } } return out; }
  const bubble = (cls, ...kids) => { const b = el('div', { className: 'fa-m ' + cls }, ...kids); msgs.append(b); down(); return b; };
  const ui = {
    el, icon, t, down, base: BASE, clear: () => { acts.remove(); chips.remove(); },
    me: (...k) => bubble('u', ...k.map(v => typeof v === 'string' ? el('p', {}, v) : v)), say: v => bubble('a', ...(typeof v === 'string' ? rich(v) : [v])),
    card: (title, ico, ...kids) => { const c = el('div', { className: 'fa-card' }, title ? el('h4', {}, ico ? icon(ico) : null, title) : null, ...kids); msgs.append(c); down(); return c; },
    wait: () => { const b = bubble('a', el('div', { className: 'fa-dots' }, el('i'), el('i'), el('i'))); b.setAttribute('aria-label', '…'); return b; },
    pick: () => file.click(), close: () => toggle(false),
  };
  function labels() {
    btnText.textContent = t('KI-Support'); name.textContent = t('Freera Apply Assistent'); sub.textContent = t('KI-Assistent – kein Mensch'); note.textContent = t(tools ? tools.note : 'Antworten können Fehler enthalten. Bitte keine sensiblen Daten eingeben. Verbindlich sind AGB und Widerrufsbelehrung.');
    btn.setAttribute('aria-label', t('Fragen? Chat mit dem KI-Assistenten')); box.setAttribute('aria-label', t('Freera Apply Assistent')); x.setAttribute('aria-label', t('Chat schließen')); submit.setAttribute('aria-label', t('Senden')); input.placeholder = t('Ihre Frage …'); input.setAttribute('aria-label', t('Ihre Frage …'));
    if (tools) { clip.setAttribute('aria-label', t('Datei hinzufügen')); clip.title = t('Datei hinzufügen'); again.setAttribute('aria-label', t('Neuer Chat')); again.title = t('Neuer Chat'); box.dataset.drop = t('Einladung hier ablegen'); }
    if (started && !hist.length && acts.isConnected | chips.isConnected) hello();
  }
  function hello() {
    msgs.replaceChildren(); ui.say(t(tools ? tools.hello : 'Hallo! Ich beantworte Fragen zu Freera Apply – Funktionen, Preise, Installation. Schreiben Sie gern in Ihrer Sprache.'));
    if (tools) { acts.replaceChildren(...tools.actions.map((a, i) => el('button', { type: 'button', className: i ? '' : 'big', onclick: () => { ui.clear(); ui.me(t(a.label)); a.run(ui); } }, icon(a.icon), t(a.label)))); msgs.append(acts); }
    chips.replaceChildren(...CHIPS.map(c => el('button', { type: 'button', onclick: () => send(t(c)) }, t(c)))); msgs.append(chips);
  }
  async function send(text) {
    text = String(text || '').trim(); if (!text || busy) return; ui.clear();
    if (tools && tools.text(ui, text)) return;
    text = text.slice(0, 1000); busy = true; ui.me(text); hist.push({ role: 'user', content: text }); const w = ui.wait(), my = run;
    let answer = '', extra = {};
    try {
      const r = await fetch(BASE + 'support', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: hist.slice(-10), ...(tools?.account ? { account: tools.account() } : {}) }) });
      const j = await r.json().catch(() => ({})); if (r.ok && j.reply) { answer = j.reply; extra = j; if (my === run) hist.push({ role: 'assistant', content: j.reply }); } else if (r.status === 429) answer = t('Zu viele Nachrichten. Bitte später erneut versuchen.');
    } catch (e) { /* Hinweis unten */ }
    busy = false; w.remove(); if (my !== run) return; ui.say(answer || t('Gerade nicht erreichbar. Schreiben Sie uns: contact@freeraconsulting.com'));
    if (tools?.links && Array.isArray(extra.open)) tools.links(ui, extra.open);
    if (extra.human) team(text);
  }
  // Frage an das Team weitergeben: gleiches Postfach wie das Kontaktformular, erst nach Klick.
  function team(question) {
    const me = tools?.account ? tools.account() : {}, who = el('input', { value: me.name || '', maxLength: 120, required: true, autocomplete: 'name' }), mail = el('input', { type: 'email', value: me.email || '', maxLength: 200, required: true, autocomplete: 'email' }), area = el('textarea', { value: question, maxLength: 3000, required: true });
    const go = el('button', { type: 'submit', className: 'go' }, t('Senden')), hint = el('p', {}, t('Unser Team antwortet Ihnen per E-Mail.'));
    const f = el('form', { className: 'fa-card' }, el('h4', {}, icon('mail'), t('Frage an das Team senden')), hint, el('label', {}, t('Name'), who), el('label', {}, t('E-Mail'), mail), el('label', {}, t('Ihre Frage …'), area), el('div', { className: 'row' }, go));
    f.onsubmit = async e => { e.preventDefault(); go.disabled = true;
      try { const r = await fetch(BASE + 'contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: who.value, email: mail.value, message: '[Support] ' + area.value, lang: (document.documentElement.lang || 'de').slice(0, 2) }) }); if (!r.ok) throw Error(); f.remove(); ui.say(t('Danke, Ihre Frage ist angekommen. Wir antworten per E-Mail.')); }
      catch { go.disabled = false; hint.textContent = t('Gerade nicht erreichbar. Schreiben Sie uns: contact@freeraconsulting.com'); } };
    msgs.append(f); down();
  }
  function toggle(open) { box.hidden = !open; btn.setAttribute('aria-expanded', String(open)); if (open) { if (!started) { started = true; hello(); } if (matchMedia('(min-width:561px)').matches) input.focus(); } else btn.focus(); }
  const grow = () => { input.style.height = '42px'; input.style.height = Math.min(130, input.scrollHeight + 2) + 'px'; };
  const take = f => { if (f) { ui.clear(); tools.file(ui, f); } };
  btn.onclick = () => toggle(box.hidden); x.onclick = () => toggle(false); again.onclick = () => { run++; hist = []; busy = false; hello(); };
  form.onsubmit = e => { e.preventDefault(); if (busy) return; const v = input.value; input.value = ''; grow(); send(v); };
  input.oninput = grow; input.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } };
  box.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  if (tools) {
    clip.onclick = ui.pick; file.onchange = () => { const f = file.files[0]; file.value = ''; take(f); };
    box.addEventListener('paste', e => { const f = [...(e.clipboardData?.files || [])][0]; if (f) { e.preventDefault(); take(f); } });
    box.addEventListener('dragover', e => { e.preventDefault(); box.classList.add('drop'); }); box.addEventListener('dragleave', e => { if (!box.contains(e.relatedTarget)) box.classList.remove('drop'); }); box.addEventListener('drop', e => { e.preventDefault(); box.classList.remove('drop'); take(e.dataTransfer.files[0]); });
  }
  labels(); window.faChat = { open: () => toggle(true), ui };
  if (window.siteI18n) window.siteI18n.onChange(labels);
})();

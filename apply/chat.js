'use strict';
// Support-Chat der Website (KI). Nachrichten gehen an unseren Server und das KI-Modell, werden nicht gespeichert.
(() => {
  const API = 'https://zsmtyajbbyqnximmsrzn.supabase.co/functions/v1/api/v1/support';
  const t = s => (window.siteI18n ? window.siteI18n.t(s) : s);
  const css = `
#fa-chat-btn{position:fixed;bottom:22px;inset-inline-end:22px;z-index:60;width:60px;height:60px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(135deg,#ff5a1f,#e5341b);color:#fff;box-shadow:0 12px 30px rgba(229,52,27,.4);display:grid;place-items:center}
#fa-chat-btn svg{width:28px;height:28px}
#fa-chat{position:fixed;bottom:94px;inset-inline-end:22px;z-index:60;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 120px));background:#fff;border-radius:22px;box-shadow:0 24px 70px rgba(15,23,32,.28);display:flex;flex-direction:column;overflow:hidden;font:15px/1.5 Inter,system-ui,sans-serif;color:#0f1720}
#fa-chat[hidden]{display:none}
#fa-chat header{background:#16262f;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}
#fa-chat header i{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#ff5a1f,#e5341b);display:grid;place-items:center;font-style:normal;font-weight:800}
#fa-chat header b{display:block;font-size:15px}#fa-chat header small{color:#a9bccb;font-size:12px}
#fa-chat header button{margin-inline-start:auto;background:none;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1}
#fa-msgs{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f4f6f7}
.fa-m{max-width:85%;padding:10px 13px;border-radius:16px;white-space:pre-wrap;word-wrap:break-word}
.fa-m.a{background:#fff;border:1px solid #e6e9ec;align-self:flex-start;border-end-start-radius:4px}
.fa-m.u{background:#ff5a1f;color:#fff;align-self:flex-end;border-end-end-radius:4px}
.fa-m.w{color:#55606b;font-style:italic}
#fa-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px;background:#f4f6f7}
#fa-chips button{border:1.5px solid #e6e9ec;background:#fff;border-radius:999px;padding:6px 11px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer;color:#16262f}
#fa-note{font-size:11.5px;color:#55606b;padding:8px 14px;border-top:1px solid #eef1f3}
#fa-form{display:flex;gap:8px;padding:10px;border-top:1px solid #eef1f3}
#fa-form input{flex:1;border:1.5px solid #e6e9ec;border-radius:999px;padding:10px 14px;font:15px Inter,system-ui,sans-serif;min-width:0}
#fa-form button{border:0;border-radius:999px;background:#ff5a1f;color:#fff;font-weight:700;padding:0 16px;cursor:pointer}
@media(max-width:480px){#fa-chat{bottom:86px;inset-inline-end:12px}#fa-chat-btn{bottom:16px;inset-inline-end:16px}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const btn = document.createElement('button'); btn.id = 'fa-chat-btn'; btn.type = 'button';
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 5h16v11H8l-4 4z"/><path d="M8 10h8M8 13h5"/></svg>';
  const box = document.createElement('div'); box.id = 'fa-chat'; box.hidden = true; box.setAttribute('role', 'dialog');
  box.innerHTML = `<header><i>F</i><div><b data-k="Freera Apply Assistent"></b><small data-k="KI-Assistent – kein Mensch"></small></div><button type="button" id="fa-x">×</button></header>
<div id="fa-msgs" aria-live="polite"></div><div id="fa-chips"></div>
<div id="fa-note" data-k="Antworten können Fehler enthalten. Bitte keine sensiblen Daten eingeben. Verbindlich sind AGB und Widerrufsbelehrung."></div>
<form id="fa-form"><input id="fa-in" maxlength="1000" autocomplete="off"><button type="submit" data-k="Senden"></button></form>`;
  document.body.append(btn, box);
  const $ = id => document.getElementById(id);
  const hist = []; let busy = false, started = false;
  const CHIPS = ['Was kostet Freera Apply?', 'Wie funktioniert der Automatik-Modus?', 'Muss mein Computer an sein?', 'Läuft es auf dem Handy?'];
  function labels() {
    box.querySelectorAll('[data-k]').forEach(e => { e.textContent = t(e.dataset.k); });
    btn.setAttribute('aria-label', t('Fragen? Chat mit dem KI-Assistenten')); $('fa-x').setAttribute('aria-label', t('Chat schließen'));
    $('fa-in').placeholder = t('Ihre Frage …');
    $('fa-chips').textContent = '';
    if (!hist.length) for (const c of CHIPS) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t(c); b.onclick = () => send(t(c)); $('fa-chips').append(b); }
    const w = $('fa-msgs').querySelector('.fa-m.hello'); if (w) w.textContent = t('Hallo! Ich beantworte Fragen zu Freera Apply – Funktionen, Preise, Installation. Schreiben Sie gern in Ihrer Sprache.');
  }
  function add(cls, text) { const d = document.createElement('div'); d.className = 'fa-m ' + cls; d.textContent = text; $('fa-msgs').append(d); $('fa-msgs').scrollTop = 1e9; return d; }
  async function send(text) {
    text = String(text || '').trim(); if (!text || busy) return;
    busy = true; $('fa-chips').textContent = ''; add('u', text); hist.push({ role: 'user', content: text });
    const w = add('a w', '…');
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: hist.slice(-10) }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.reply) { w.className = 'fa-m a'; w.textContent = j.reply; hist.push({ role: 'assistant', content: j.reply }); }
      else w.textContent = r.status === 429 ? t('Zu viele Nachrichten. Bitte später erneut versuchen.') : t('Gerade nicht erreichbar. Schreiben Sie uns: contact@freeraconsulting.com');
    } catch (e) { w.textContent = t('Gerade nicht erreichbar. Schreiben Sie uns: contact@freeraconsulting.com'); }
    busy = false; $('fa-msgs').scrollTop = 1e9;
  }
  btn.onclick = () => { box.hidden = !box.hidden; if (!box.hidden) { if (!started) { started = true; add('a hello', ''); labels(); } $('fa-in').focus(); } };
  $('fa-x').onclick = () => { box.hidden = true; btn.focus(); };
  $('fa-form').onsubmit = e => { e.preventDefault(); const v = $('fa-in').value; $('fa-in').value = ''; send(v); };
  labels();
  if (window.siteI18n) window.siteI18n.onChange(labels);
})();

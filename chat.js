/* =====================================================
   Chat panel: asks the Kurakani-Portfolio model through /api/ask.
   Loaded on demand by script.js when the chat button is clicked.

   - One question per request: no history, no system prompt
     (the model was trained without either).
   - The answer streams back as Server-Sent Events from llama.cpp:
     each "data:" line has { content }, the last one has stop: true.
   - The free Space sleeps when idle, so the panel pings /api/health
     on open and shows a waking message if the first token is slow.
===================================================== */
(() => {
  if (window.SiteChat) return;

  const API = '/api';
  const MAX_LEN = 500;
  const WAKE_HINT_MS = 5000;      // no first token by then: say the model is waking
  const GIVE_UP_MS = 180000;      // a cold start can take a while; stop after 3 minutes
  const STARTERS = [
    'Ankit Pokhrel ko ho?',
    'What projects has Ankit built?',
    'Where does Ankit work?',
    'Ankit lai kasari sampark garne?',
  ];

  /* ---------- markup ---------- */
  const panel = document.createElement('section');
  panel.className = 'chat';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'false');
  panel.setAttribute('aria-labelledby', 'chat-title');
  panel.hidden = true;
  panel.innerHTML = `
    <header class="chat-head">
      <span class="chat-mark" aria-hidden="true"></span>
      <div class="chat-id">
        <h2 id="chat-title">Ask my AI</h2>
        <p class="chat-model">Kurakani-Portfolio <span class="tag tag-sun">test model</span></p>
      </div>
      <button type="button" class="chat-x" aria-label="Close chat">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </header>

    <dl class="chat-specs">
      <div><dt>base</dt><dd>Qwen3.5-2B, fine-tuned</dd></div>
      <div><dt>weights</dt><dd>GGUF Q5_K_M, 1.4 GB</dd></div>
    </dl>

    <div class="chat-log" aria-live="polite">
      <div class="chat-intro">
        <p>A small model I fine-tuned on my own profile. It answers in English or Romanised Nepali. Try one:</p>
        <div class="chat-starters"></div>
      </div>
    </div>

    <form class="chat-form" novalidate>
      <label class="sr-only" for="chat-q">Your question</label>
      <textarea id="chat-q" rows="1" maxlength="${MAX_LEN}" placeholder="Ask about my work, projects or skills" autocomplete="off"></textarea>
      <button type="submit" class="chat-send" aria-label="Send question">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </form>
    <p class="chat-note"><b>Test model.</b> Answers can be wrong, so don't rely on them; this site is the source of truth. Questions and answers are saved (no IP addresses) so I can improve the model, so please don't share personal details.<span class="chat-count" aria-hidden="true"></span></p>
  `;
  document.body.appendChild(panel);

  const log = panel.querySelector('.chat-log');
  const form = panel.querySelector('.chat-form');
  const input = panel.querySelector('textarea');
  const send = panel.querySelector('.chat-send');
  const count = panel.querySelector('.chat-count');
  const starters = panel.querySelector('.chat-starters');

  STARTERS.forEach(q => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chat-chip';
    b.textContent = q;
    b.addEventListener('click', () => ask(q));
    starters.appendChild(b);
  });

  /* ---------- helpers ---------- */
  // answers can contain links and emails: turn them into anchors, never inject HTML
  const LINK = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+|(?:www\.)?pokhrelankit\.com\.np[^\s)]*|(?:github\.com|linkedin\.com|medium\.com)\/[^\s)]+)/g;
  const fill = (el, text) => {
    el.textContent = '';
    let last = 0;
    for (const m of text.matchAll(LINK)) {
      const raw = m[0].replace(/[.,;:]+$/, '');
      if (m.index > last) el.append(text.slice(last, m.index));
      const a = document.createElement('a');
      a.textContent = raw;
      a.href = /^[\w.+-]+@[\w-]+\.[\w.]+$/.test(raw) ? `mailto:${raw}` : raw.startsWith('http') ? raw : `https://${raw}`;
      a.target = '_blank';
      a.rel = 'noopener';
      el.append(a);
      last = m.index + raw.length;
    }
    el.append(text.slice(last));
  };

  const bubble = (who, text = '') => {
    const row = document.createElement('div');
    row.className = `chat-msg chat-${who}`;
    const label = document.createElement('span');
    label.className = 'chat-who';
    label.textContent = who === 'me' ? 'you' : 'kurakani';
    const body = document.createElement('div');
    body.className = 'chat-text';
    body.textContent = text;
    row.append(label, body);
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
    return { row, body };
  };

  const setBusy = busy => {
    panel.classList.toggle('is-busy', busy);
    input.disabled = busy;
    send.disabled = busy;
    starters.querySelectorAll('button').forEach(b => { b.disabled = busy; });
  };

  const autosize = () => {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 140)}px`;
    const n = input.value.length;
    count.textContent = n > MAX_LEN - 80 ? ` ${n}/${MAX_LEN}` : '';
  };

  /* ---------- talking to the backend ---------- */
  let warmed = false;
  const wake = () => {
    if (warmed) return;
    warmed = true;
    fetch(`${API}/health`, { cache: 'no-store' }).catch(() => {});
  };

  const failText = status => {
    if (status === 429) return 'Too many questions in a minute. Wait a moment and ask again.';
    if (status === 400) return 'That question could not be sent. Keep it under 500 characters.';
    if (status === 403) return 'The chat only works on pokhrelankit.com.np.';
    return 'Could not reach the model right now. Try again in a minute.';
  };

  async function ask(raw) {
    const question = raw.trim();
    if (!question || panel.classList.contains('is-busy')) return;
    if (question.length > MAX_LEN) return;

    log.querySelector('.chat-intro')?.classList.add('is-used');
    bubble('me', question);
    const { row, body } = bubble('ai');
    row.classList.add('is-pending');
    body.innerHTML = '<span class="chat-dots" aria-label="thinking"><i></i><i></i><i></i></span>';
    input.value = '';
    autosize();
    setBusy(true);

    const ctrl = new AbortController();
    let text = '';
    let gotToken = false;
    const status = document.createElement('p');
    status.className = 'chat-status';
    const wakeTimer = setTimeout(() => {
      if (gotToken) return;
      status.textContent = 'Waking up the model, about a minute...';
      row.appendChild(status);
      log.scrollTop = log.scrollHeight;
    }, WAKE_HINT_MS);
    const giveUp = setTimeout(() => ctrl.abort(), GIVE_UP_MS);

    try {
      const res = await fetch(`${API}/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) throw Object.assign(new Error('http'), { status: res.status });

      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = '';
      let done = false;
      while (!done) {
        const chunk = await reader.read();
        if (chunk.done) break;
        buf += dec.decode(chunk.value, { stream: true });
        let cut;
        while ((cut = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, cut).trim();
          buf = buf.slice(cut + 1);
          if (!line.startsWith('data:')) continue;
          let evt;
          try { evt = JSON.parse(line.slice(5)); } catch { continue; }
          if (evt.content) {
            if (!gotToken) {
              gotToken = true;
              row.classList.remove('is-pending');
              status.remove();
            }
            text += evt.content;
            fill(body, text);
            log.scrollTop = log.scrollHeight;
          }
          if (evt.stop) { done = true; break; }
        }
      }
      if (!text.trim()) throw new Error('empty');
      fill(body, text.trim());
    } catch (err) {
      row.classList.remove('is-pending');
      row.classList.add('is-error');
      status.remove();
      body.textContent = err.name === 'AbortError'
        ? 'The model did not wake up in time. Try again in a minute.'
        : failText(err.status);
    } finally {
      clearTimeout(wakeTimer);
      clearTimeout(giveUp);
      setBusy(false);
      input.focus();
    }
  }

  /* ---------- open / close ---------- */
  let opener = null;
  const open = from => {
    opener = from || document.activeElement;
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add('is-open'));
    document.documentElement.classList.add('chat-open');
    wake();
    setTimeout(() => input.focus({ preventScroll: true }), 60);
  };
  const close = () => {
    panel.classList.remove('is-open');
    document.documentElement.classList.remove('chat-open');
    setTimeout(() => { panel.hidden = true; }, 220);
    opener?.focus?.();
  };

  panel.querySelector('.chat-x').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) close(); });
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });
  input.addEventListener('input', autosize);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(input.value); }
  });

  window.SiteChat = { open, close, toggle: from => (panel.hidden ? open(from) : close()) };
})();

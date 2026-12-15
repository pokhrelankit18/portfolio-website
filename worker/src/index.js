/* Cloudflare Worker: the private backend for the chat panel on pokhrelankit.com.np.
   POST /api/ask    { question }  ->  streams llama.cpp Server-Sent Events back
   GET  /api/health               ->  wakes the Space and reports if it's up
   GET  /api/admin                ->  the saved questions (HTTP Basic auth, ADMIN_PASSWORD)
   The Hugging Face token only lives here (wrangler secret), never in the page.
   Each question and its answer are saved to D1 with the time and country; no IPs. */

const ORIGINS = new Set(['https://pokhrelankit.com.np', 'https://www.pokhrelankit.com.np']);
const MAX_LEN = 500;
const WAKE_RETRY_MS = 5000;   // a sleeping or starting Space answers with an error page for a while
const WAKE_LIMIT_MS = 170000; // the page gives up at 3 minutes, so stop just before that

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const sleep = ms => new Promise(r => setTimeout(r, ms));

// the exact format the model was trained on: no system prompt, empty think block
const prompt = q => `<|im_start|>user\n${q}<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n`;

async function ask(request, env, ctx) {
  if (!ORIGINS.has(request.headers.get('Origin'))) return json(403, { error: 'forbidden' });

  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const { success } = await env.ASK_LIMIT.limit({ key: ip });
  if (!success) return json(429, { error: 'too many requests' });

  let question;
  try {
    ({ question } = await request.json());
  } catch {
    return json(400, { error: 'invalid json' });
  }
  // strip chat-template markers so nobody can fake a turn and put words in the model's mouth
  question = typeof question === 'string' ? question.replace(/<\|[^|>]*\|>|<\/?think>/gi, ' ').replace(/\s+/g, ' ').trim() : '';
  if (!question || question.length > MAX_LEN) return json(400, { error: 'question must be 1-500 characters' });

  const body = JSON.stringify({
    prompt: prompt(question),
    n_predict: 256,
    temperature: 0.3,
    top_k: 40,
    repeat_penalty: 1.15,
    stop: ['<|im_end|>'],
    stream: true,
  });

  const country = request.cf?.country || null;
  // returns the insert promise; callers hand it to ctx.waitUntil exactly once
  const save = (status, answer, ms) =>
    env.DB.prepare('INSERT INTO questions (question, answer, status, country, ms) VALUES (?, ?, ?, ?, ?)')
      .bind(question, answer, status, country, ms)
      .run()
      .catch(err => console.error('log insert failed:', err.message));

  // while the Space wakes up, HF answers with non-stream error pages; keep trying until llama.cpp replies
  const start = Date.now();
  for (;;) {
    let res;
    try {
      res = await fetch(`${env.SPACE_URL}/completion`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.HF_TOKEN}`, 'Content-Type': 'application/json' },
        body,
      });
    } catch {
      res = null;
    }
    if (res && res.ok && (res.headers.get('Content-Type') || '').includes('text/event-stream')) {
      // pass every chunk straight to the visitor while collecting the text; save when the stream ends.
      // (a background tee + waitUntil gets cancelled on long answers, so the save rides on the stream itself)
      const dec = new TextDecoder();
      let buf = '';
      let answer = '';
      const tap = new TransformStream({
        transform(chunk, ctrl) {
          ctrl.enqueue(chunk);
          buf += dec.decode(chunk, { stream: true });
          let cut;
          while ((cut = buf.indexOf('\n')) >= 0) {
            const line = buf.slice(0, cut).trim();
            buf = buf.slice(cut + 1);
            if (line.startsWith('data:')) {
              try { answer += JSON.parse(line.slice(5)).content || ''; } catch {}
            }
          }
        },
        async flush() {
          await save(answer.trim() ? 'answered' : 'error', answer.trim(), Date.now() - start);
        },
      });
      return new Response(res.body.pipeThrough(tap), {
        headers: {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Accel-Buffering': 'no',
        },
      });
    }
    if (res) res.body?.cancel();
    if (Date.now() - start > WAKE_LIMIT_MS) {
      ctx.waitUntil(save('waking_timeout', null, Date.now() - start));
      return json(503, { error: 'model is waking up, try again' });
    }
    await sleep(WAKE_RETRY_MS);
  }
}

// constant-time compare, so the password can't be guessed one character at a time
const same = (a, b) => {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
};

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

async function admin(request, env) {
  const auth = request.headers.get('Authorization') || '';
  const pass = auth.startsWith('Basic ') ? (atob(auth.slice(6)).split(':').slice(1).join(':')) : '';
  if (!env.ADMIN_PASSWORD || !same(pass, env.ADMIN_PASSWORD)) {
    return new Response('Login required', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="kurakani admin"', 'Cache-Control': 'no-store' } });
  }
  const url = new URL(request.url);
  const { results } = await env.DB.prepare('SELECT * FROM questions ORDER BY id DESC LIMIT 500').all();
  if (url.searchParams.get('format') === 'json') return json(200, results);
  const { results: [stats] } = await env.DB.prepare(
    "SELECT COUNT(*) AS total, SUM(status = 'answered') AS answered, SUM(ts >= datetime('now', '-1 day')) AS today FROM questions",
  ).all();
  const rows = results.map(r => `<tr><td class="m">${esc(r.ts.replace('T', ' ').slice(0, 16))}</td><td class="m">${esc(r.country)}</td><td><b>${esc(r.question)}</b><p>${esc(r.answer) || '<i>no answer</i>'}</p></td><td class="m">${esc(r.status)}<br>${r.ms ? (r.ms / 1000).toFixed(1) + 's' : ''}</td></tr>`).join('');
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Chat questions</title>
<style>body{font:14px/1.5 Inter,system-ui,sans-serif;background:#eee9df;color:#2b2a27;margin:0;padding:28px}h1{font-weight:900;text-transform:uppercase;letter-spacing:-.04em;margin:0 0 6px}
.s{font:12px ui-monospace,monospace;color:#6b665c;margin-bottom:18px}table{width:100%;border-collapse:collapse;background:#f8f5ee;border:2px solid #2b2a27;box-shadow:4px 4px 0 #3a3833}
td{border-top:2px solid #2b2a27;padding:10px 12px;vertical-align:top}td p{margin:4px 0 0;color:#55514a;white-space:pre-wrap}.m{font:12px ui-monospace,monospace;color:#6b665c;white-space:nowrap}</style>
<h1>Chat questions</h1><div class="s">${stats.total} total · ${stats.answered || 0} answered · ${stats.today || 0} in the last 24h · newest first, last 500 · <a href="?format=json">json</a></div>
<table>${rows || '<tr><td>No questions yet.</td></tr>'}</table>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}

async function health(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const { success } = await env.HEALTH_LIMIT.limit({ key: ip });
  if (!success) return json(429, { status: 'slow down' });
  try {
    const res = await fetch(`${env.SPACE_URL}/health`, { headers: { Authorization: `Bearer ${env.HF_TOKEN}` } });
    const text = await res.text();
    const ok = res.ok && text.includes('"ok"');
    return json(ok ? 200 : 503, { status: ok ? 'ok' : 'waking' });
  } catch {
    return json(503, { status: 'waking' });
  }
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/ask' && request.method === 'POST') return ask(request, env, ctx);
    if (pathname === '/api/admin' && request.method === 'GET') return admin(request, env);
    if (pathname === '/api/health' && request.method === 'GET') return health(request, env);
    return json(404, { error: 'not found' });
  },
};

/* Cloudflare Worker: lets the study site (a browser page) talk to the Evren API.
   The Evren server does not allow browser (CORS) requests, so the site sends its request here,
   and this Worker forwards it to Evren and adds the CORS headers on the way back.
   The API key is NOT stored here: the site sends the key the student typed, and it is passed through unchanged.
   Only the site's own address may use this Worker, and it only forwards to Evren's /v1/messages. */
const TARGET = 'https://evren-llmapi.ssyz.org.tr';
const ALLOWED = ['https://ahmura09-droid.github.io'];

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const ok = ALLOWED.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    const cors = {
      'Access-Control-Allow-Origin': ok ? origin : ALLOWED[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type, authorization, x-api-key, anthropic-version',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin'
    };
    const reply = (status, msg) => new Response(JSON.stringify({ type: 'error', error: { type: 'proxy_error', message: msg } }),
      { status, headers: { ...cors, 'content-type': 'application/json' } });

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const path = new URL(req.url).pathname;
    if (req.method === 'GET' && path === '/') return new Response('Evren proxy çalışıyor.', { headers: { ...cors, 'content-type': 'text/plain; charset=utf-8' } });
    if (req.method !== 'POST' || !/\/v1\/messages$/.test(path)) return reply(404, 'Only POST /v1/messages is supported.');
    if (!ok) return reply(403, 'This proxy only serves the study site.');

    const h = new Headers({ 'content-type': 'application/json', 'anthropic-version': req.headers.get('anthropic-version') || '2023-06-01' });
    for (const k of ['authorization', 'x-api-key']) { const v = req.headers.get(k); if (v) h.set(k, v); }
    let up;
    try {
      up = await fetch((env && env.TARGET) || TARGET + '/v1/messages', { method: 'POST', headers: h, body: req.body });
    } catch (e) {
      return reply(502, 'Proxy could not reach the Evren server: ' + (e && e.message || e));
    }
    const out = new Headers(cors);
    for (const k of ['content-type', 'cache-control', 'request-id']) { const v = up.headers.get(k); if (v) out.set(k, v); }
    return new Response(up.body, { status: up.status, headers: out });
  }
};

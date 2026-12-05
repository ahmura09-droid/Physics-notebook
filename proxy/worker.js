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
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type, authorization, x-api-key, anthropic-version',
      'Access-Control-Max-Age': '86400',
      'Access-Control-Expose-Headers': 'x-proxy',
      'Vary': 'Origin'
    };
    const reply = (status, msg) => new Response(JSON.stringify({ type: 'error', error: { type: 'proxy_error', message: msg } }),
      { status, headers: { ...cors, 'content-type': 'application/json', 'x-proxy': 'evren-proxy' } });

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const path = new URL(req.url).pathname;
    if (req.method === 'GET' && path === '/') return new Response('Evren proxy çalışıyor (v1.2).', { headers: { ...cors, 'content-type': 'text/plain; charset=utf-8' } });
    // allowed routes: chat, and reading / accepting Evren's terms of use (the student accepts them in the site's panel)
    const ROUTES = { 'POST /v1/messages': 1, 'GET /v1/terms/text': 1, 'POST /v1/terms/accept': 1 };
    const route = (path.match(/\/v1\/(messages|terms\/text|terms\/accept)$/) || [])[0];
    if (!route || !ROUTES[req.method + ' ' + route]) return reply(404, 'Not supported: ' + req.method + ' ' + path);
    if (!ok) return reply(403, 'This proxy only serves the study site; this request came from ' + (origin || 'an unknown address') + '.');

    const body = req.method === 'POST' ? await req.text() : undefined;
    const key = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '') || req.headers.get('x-api-key') || '';
    if (!key) return reply(401, 'No API key was sent.');
    const first = req.headers.get('x-api-key') ? 'x-api-key' : 'bearer';
    const call = mode => {
      const h = new Headers({ 'anthropic-version': req.headers.get('anthropic-version') || '2023-06-01',
        'user-agent': req.headers.get('user-agent') || 'evren-proxy/1.1' });
      if (body !== undefined) h.set('content-type', 'application/json');
      if (mode === 'bearer') h.set('authorization', 'Bearer ' + key); else h.set('x-api-key', key);
      return fetch(((env && env.TARGET) || TARGET) + route, { method: req.method, headers: h, body });
    };
    let up;
    try {
      up = await call(first);
      if (up.status === 401 || up.status === 403) {   // some gateways want the other key header: try it once
        const again = await call(first === 'bearer' ? 'x-api-key' : 'bearer');
        if (again.ok) up = again;
      }
    } catch (e) {
      return reply(502, 'Proxy could not reach the Evren server: ' + (e && e.message || e));
    }
    if (!up.ok) {   // say clearly that the error came from Evren, with the start of its answer
      const t = await up.text();
      let m = t; try { const j = JSON.parse(t); m = (j.error && (j.error.message || j.error.type)) || j.message || t; } catch (e) {}
      m = String(m).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
      return new Response(JSON.stringify({ type: 'error', error: { type: 'upstream_error', message: 'Evren answered ' + up.status + (m ? ': ' + m : '') } }),
        { status: up.status, headers: { ...cors, 'content-type': 'application/json', 'x-proxy': 'evren-proxy' } });
    }
    const out = new Headers(cors);
    out.set('x-proxy', 'evren-proxy');
    for (const k of ['content-type', 'cache-control', 'request-id']) { const v = up.headers.get(k); if (v) out.set(k, v); }
    return new Response(up.body, { status: up.status, headers: out });
  }
};

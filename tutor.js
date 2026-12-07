/* AI tutor panel: "Anlamadığın yeri sor".
   Talks to an Anthropic-compatible Messages API (default: Evren). The API key is typed by the user
   and kept ONLY in this browser's localStorage; it is never part of the site's code. */
(function () {
'use strict';

const DEF = { base: 'https://evren-proxy.ahmura09.workers.dev',   // CORS relay to https://evren-llmapi.ssyz.org.tr (proxy/worker.js); it does not store keys
  model: 'glm-5.3', auth: 'bearer' };
const MODELS = [
  ['glm-5.3', 'en güçlü düşünen model, ama yavaş'],
  ['deepseek-v4.1-flash', 'hızlı, matematikte iyi'],
  ['qwen3-vl-30b', 'hızlı, resim de okuyabilir'],
  ['qwen3.8-flash-next', 'en hızlı, kısa sorular için'],
  ['gemma-4-31b', 'genel amaçlı'],
  ['auto', 'Evren modeli kendisi seçer']
];
const K = { key: 'tutor:key', base: 'tutor:base', model: 'tutor:model', auth: 'tutor:auth' };
function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
function set(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }
const cfg = () => ({ key: get(K.key), base: get(K.base) || DEF.base, model: get(K.model) || DEF.model, auth: get(K.auth) || DEF.auth });
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

/* Light markdown; math ($...$, $$...$$, \(...\), \[...\]) is kept as is for MathJax. */
function md(text) {
  const math = [], keep = m => { math.push(m); return '\u0000' + (math.length - 1) + '\u0000'; };
  let s = String(text)
    // fenced blocks: ```latex / ```math / ```tex become display math, other code stays code
    .replace(/```([a-zA-Z]*)[^\n]*\n([\s\S]*?)(?:```|$)/g, (m, lang, body) => {
      body = body.replace(/\s+$/, '');
      if (/^(latex|tex|math|katex)$/i.test(lang)) return keep(/^\s*(\$\$|\\\[|\\begin\{)/.test(body) ? body : '$$' + body + '$$');
      return keep('<pre><code>' + esc(body) + '</code></pre>', true);
    })
    .replace(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\\begin\{([a-zA-Z*]+)\}[\s\S]+?\\end\{\1\}|\$(?!\s)[^$\n]+?\$/g, keep);
  s = esc(s)
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>');
  const out = []; let list = null;
  s.split('\n').forEach(line => {
    const li = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    const h = line.match(/^\s*#{1,6}\s+(.*)$/);
    if (li) { if (!list) { list = []; out.push(list); } list.push(li[1]); return; }
    list = null;
    if (h) out.push('<p><b>' + h[1] + '</b></p>');
    else if (line.trim()) out.push('<p>' + line + '</p>');
  });
  return out.map(x => Array.isArray(x) ? '<ul>' + x.map(i => '<li>' + i + '</li>').join('') + '</ul>' : x).join('')
    .replace(/<p>\u0000(\d+)\u0000<\/p>/g, (m, i) => /^<pre>/.test(math[+i]) ? math[+i] : m)
    .replace(/\u0000(\d+)\u0000/g, (m, i) => /^<pre>/.test(math[+i]) ? math[+i] : esc(math[+i]));
}
const noThink = a => String(a).replace(/<think>[\s\S]*?(<\/think>|$)/g, '').replace(/^\s+/, '');   // some models stream their reasoning inside <think> tags
function typeset(el) {
  if (window.MathJax && MathJax.startup && MathJax.startup.promise)
    MathJax.startup.promise.then(() => MathJax.typesetPromise && MathJax.typesetPromise([el])).catch(() => {});
}

const chats = {};   // problem id -> [{role, content}]  (this visit only)
/* Answers the student chose to keep: saved per problem in this browser, shown again next time and sent as context. */
const savedKey = id => 'tutor:saved:' + id;
function loadSaved(id) { try { return JSON.parse(localStorage.getItem(savedKey(id)) || '[]'); } catch (e) { return []; } }
function storeSaved(id, arr) { try { if (arr.length) localStorage.setItem(savedKey(id), JSON.stringify(arr)); else localStorage.removeItem(savedKey(id)); } catch (e) {} badge(id); }
function badge(id) {
  const b = document.getElementById('askBadge'); if (!b) return;
  const n = loadSaved(id).length; b.hidden = !n; b.textContent = n;
  b.parentElement.title = 'Yapay zekâ öğretmen' + (n ? ' · ' + n + ' kayıtlı cevap' : '');
}
let cur = null, panel = null, busy = null;

function build() {
  panel = document.createElement('aside');
  panel.className = 'tutor'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Yapay zekâ öğretmen');
  panel.innerHTML =
    '<div class="thead"><div><strong>Anlamadığın yeri sor</strong><small id="tTitle"></small></div>' +
      '<span><button class="tbtn" id="tNew" title="Yeni sohbet">Yeni</button>' +
      '<button class="tbtn" id="tSet" title="Ayarlar" aria-expanded="false">⚙</button>' +
      '<button class="x" id="tClose" aria-label="Kapat">×</button></span></div>' +
    '<form class="tset" id="tSetBox" hidden autocomplete="off">' +
      '<label>API anahtarı<input type="password" id="tKey" placeholder="API anahtarını gir" autocomplete="off" spellcheck="false"></label>' +
      '<p class="tnote">Anahtar yalnızca bu cihazdaki tarayıcıda saklanır. Sadece aşağıdaki API adresine gönderilir. <a href="kilavuz.html" target="_blank" rel="noopener">Kurulum kılavuzu</a></p>' +
      '<label>Model<select id="tModelSel">' + MODELS.map(m => '<option value="' + m[0] + '">' + m[0] + ' · ' + m[1] + '</option>').join('') + '<option value="">Diğer (adını kendim yazacağım)</option></select></label>' +
      '<label id="tModelBox" hidden>Model adı<input id="tModel" spellcheck="false" placeholder="ör. glm-5.3"></label>' +
      '<details><summary>Gelişmiş</summary>' +
        '<label>API adresi<input id="tBase" spellcheck="false" placeholder="' + DEF.base + '"></label>' +
        '<label>Anahtar başlığı<select id="tAuth"><option value="bearer">Authorization: Bearer</option><option value="x-api-key">x-api-key</option></select></label>' +
      '</details>' +
      '<div class="trow"><button class="btn primary" type="submit">Kaydet</button><button class="btn" type="button" id="tDel">Anahtarı sil</button></div>' +
    '</form>' +
    '<div class="tmsgs" id="tMsgs" aria-live="polite"></div>' +
    '<div class="tchips" id="tChips">' +
      '<button class="tchip">Bana bir ipucu ver, çözümü söyleme</button>' +
      '<button class="tchip">Çözümü adım adım daha basit anlat</button>' +
      '<button class="tchip">Bu formülü neden kullandık?</button></div>' +
    '<form class="tform" id="tForm"><textarea id="tIn" rows="2" placeholder="Neyi anlamadın? (ör. 2. adımda işaret neden eksi?)"></textarea>' +
      '<button class="btn primary" id="tSend" type="submit">Gönder</button></form>';
  document.body.appendChild(panel);
  const $ = id => panel.querySelector('#' + id);
  $('tClose').onclick = close;
  $('tSet').onclick = () => showSettings($('tSetBox').hidden);
  $('tNew').onclick = () => { if (busy) busy.abort(); if (cur) chats[cur.id] = []; draw(); };
  $('tSetBox').onsubmit = e => {
    e.preventDefault();
    const k = $('tKey').value.trim();
    if (k) set(K.key, k);
    set(K.base, $('tBase').value.trim().replace(/\/+$/, '')); { const m = $('tModelSel').value || $('tModel').value.trim(); set(K.model, m === DEF.model ? '' : m); }
    set(K.auth, $('tAuth').value === DEF.auth ? '' : $('tAuth').value);
    $('tKey').value = '';
    if (!cfg().key) { note('Önce API anahtarını gir.'); return; }
    if (cur) $('tTitle').textContent = cur.title + ' · ' + cfg().model;
    showSettings(false); note('Kaydedildi (model: ' + cfg().model + '). Artık sorunu yazabilirsin.');
  };
  $('tModelSel').onchange = () => { $('tModelBox').hidden = !!$('tModelSel').value; if (!$('tModelSel').value) $('tModel').focus(); };
  $('tDel').onclick = () => { set(K.key, ''); $('tKey').value = ''; fillSettings(); note('Anahtar bu cihazdan silindi.'); };
  $('tForm').onsubmit = e => { e.preventDefault(); send($('tIn').value); };
  $('tIn').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send($('tIn').value); } });
  $('tMsgs').onclick = e => {
    const b = e.target.closest('button[data-save],button[data-del],button[data-add]'); if (!b || !cur) return;
    const sv = loadSaved(cur.id);
    if (b.hasAttribute('data-add')) {
      const qa = b.closest('.tmsg')._qa; if (!qa) return;
      if (addNote(qa.q, qa.a)) { b.textContent = '✓ Sayfaya eklendi'; b.disabled = true; note('Cevap sayfaya not olarak eklendi. Paneli kapatınca görürsün; tutup sürükleyebilir, 📌 ile sabitleyebilirsin.'); }
    } else if (b.hasAttribute('data-save')) {
      const qa = b.closest('.tmsg')._qa; if (!qa || sv.some(s => s.a === qa.a)) return;
      sv.push({ q: qa.q, a: qa.a, t: Date.now() }); storeSaved(cur.id, sv);
      b.disabled = true; b.textContent = '★ Kaydedildi';
    } else {
      sv.splice(+b.dataset.del, 1); storeSaved(cur.id, sv); draw();
    }
  };
  $('tChips').onclick = e => { const b = e.target.closest('.tchip'); if (b) send(b.textContent); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) close(); });
  window.addEventListener('hashchange', close);
  window.addEventListener('resize', place);
}

function fillSettings() {
  const c = cfg(), $ = id => panel.querySelector('#' + id);
  $('tKey').placeholder = c.key ? 'Kayıtlı anahtar: ••••' + c.key.slice(-4) + ' (değiştirmek için yenisini yaz)' : 'API anahtarını gir';
  $('tBase').value = get(K.base); $('tAuth').value = c.auth;
  const known = MODELS.some(m => m[0] === c.model);
  $('tModelSel').value = known ? c.model : ''; $('tModel').value = known ? '' : c.model; $('tModelBox').hidden = known;
  $('tDel').hidden = !c.key;
}
function showSettings(on) {
  const box = panel.querySelector('#tSetBox');
  box.hidden = !on; panel.querySelector('#tSet').setAttribute('aria-expanded', on);
  if (on) { fillSettings(); panel.querySelector('#tKey').focus(); }
}
function note(t) {
  if (!t) return;
  const m = panel.querySelector('#tMsgs');
  const d = document.createElement('p'); d.className = 'tsys'; d.textContent = t; m.appendChild(d); m.scrollTop = m.scrollHeight;
}

function bubble(role, content) {
  const d = document.createElement('div');
  d.className = 'tmsg ' + (role === 'user' ? 'me' : 'ai');
  d.innerHTML = role === 'user' ? '<p>' + esc(content).replace(/\n/g, '<br>') + '</p>' : md(content);
  panel.querySelector('#tMsgs').appendChild(d);
  return d;
}
function actions(d, q, a) {
  d._qa = { q, a };
  const done = loadSaved(cur.id).some(s => s.a === a);
  d.insertAdjacentHTML('beforeend', '<div class="tact"><button class="tlink" data-add title="Bu cevabı sayfaya not olarak ekle">＋ Sayfaya ekle</button><button class="tlink" data-save' + (done ? ' disabled>★ Kaydedildi' : '>☆ Cevabı kaydet') + '</button></div>');
}
function draw() {
  const m = panel.querySelector('#tMsgs'); m.innerHTML = '';
  const list = chats[cur.id] || [], sv = loadSaved(cur.id);
  if (sv.length) {
    note('Kaydettiğin cevaplar (' + sv.length + ')');
    sv.forEach((x, i) => {
      bubble('user', x.q);
      const d = bubble('assistant', x.a); d.classList.add('saved');
      d._qa = { q: x.q, a: x.a };
      d.insertAdjacentHTML('beforeend', '<div class="tact"><span>★ Kaydedildi · ' + new Date(x.t).toLocaleDateString('tr-TR') + '</span><button class="tlink" data-add>＋ Sayfaya ekle</button><button class="tlink" data-del="' + i + '">Sil</button></div>');
    });
    note(list.length ? '' : 'Bunların üzerine sohbete devam edebilirsin.');
  } else if (!list.length) note(cur.kind === 'chapter' ? 'Bu bölümün konu anlatımını ve sorularını biliyorum. Anlamadığın kısmı ya da denklemi yaz.' : 'Bu sorunun metnini, sitedeki çözümünü ve bölümün konu anlatımını biliyorum. Hangi adımı ya da kavramı anlamadığını yaz.');
  list.forEach((x, i) => { const d = bubble(x.role, x.content); if (x.role === 'assistant' && list[i - 1]) actions(d, list[i - 1].content, x.content); });
  panel.querySelector('#tChips').hidden = list.length > 0;
  typeset(m); m.scrollTop = list.length || !sv.length ? m.scrollHeight : 0;
}

function place() {   // open over the problem area (desktop); bottom sheet on phones
  if (!panel || panel.hidden) return;
  const a = cur && cur.anchor && document.body.contains(cur.anchor) ? cur.anchor.getBoundingClientRect() : null;
  if (!a || innerWidth <= 600) { panel.style.left = panel.style.width = ''; return; }
  const left = Math.max(8, a.left), width = Math.max(320, Math.min(a.width, innerWidth - left - 8));
  panel.style.left = left + 'px'; panel.style.width = width + 'px';
}
function open(ctx) {
  if (!panel) build();
  if (!cur || cur.id !== ctx.id) { if (busy) busy.abort(); }
  cur = ctx; chats[ctx.id] = chats[ctx.id] || [];
  panel.querySelector('#tTitle').textContent = ctx.title + ' · ' + cfg().model;
  panel.hidden = false; document.body.classList.add('tutor-open');
  place(); draw(); badge(ctx.id);
  if (!cfg().key) showSettings(true); else { showSettings(false); panel.querySelector('#tIn').focus(); }
}
function close() { if (!panel || panel.hidden) return; panel.hidden = true; document.body.classList.remove('tutor-open'); }

function system(ctx) {
  return 'You are a patient, friendly tutor (physics and mathematics) inside a university study website. ' +
    (ctx.kind === 'chapter'
      ? 'The student is reading the THEORY PAGE of one chapter (below, with the list of the chapter\'s problems). Help them understand the part they are stuck on; point to the sections and equation numbers of the page.\n'
      : 'The student is looking at ONE problem; its statement and the step-by-step solution shown on the site are below, with the references the site cites ' +
        '(lecture-note pages and textbook equations), followed by the theory page of the same chapter. Help the student understand the part they are stuck on, using the theory page when it helps.\n') +
    'Rules:\n- Reply in the language the student writes in (usually Turkish). Keep technical terms clear; you may give the English term in parentheses.\n' +
    '- Be concise and focused on their exact question. Follow the method and notation of the site solution, and point to its steps, equations and note pages when useful.\n' +
    '- If they ask for a hint, give only the next idea, not the final answer.\n' +
    '- Write all math in LaTeX: $...$ inline, $$...$$ for display. Do not use HTML.\n' +
    '- If you think the site solution has a mistake, say so carefully and explain why.\n' +
    '- The conversation may begin with earlier answers the student saved; build on them.\n\n' + ctx.text;
}

function apiRoot(base) { return (base || DEF.base).replace(/\/+$/, '').replace(/\/v1(\/messages)?$/, ''); }
function authHeaders(c, json) {
  const h = { 'anthropic-version': '2023-06-01' };
  if (json) h['content-type'] = 'application/json';
  if (c.auth === 'x-api-key') h['x-api-key'] = c.key; else h['authorization'] = 'Bearer ' + c.key;
  if (/api\.anthropic\.com/.test(c.base)) h['anthropic-dangerous-direct-browser-access'] = 'true';
  return h;
}
async function errText(res) {
  let msg = '';
  try { const t = await res.text(); msg = t; try { const j = JSON.parse(t); msg = (j.error && (j.error.message || j.error.type)) || j.message || t; } catch (e) {} } catch (e) {}
  return String(msg).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
}

/* Evren asks each user to accept its terms of use once. The student reads the text here and accepts it with their own click. */
function termsCard(out, version, question) {
  out.classList.remove('err'); out.classList.add('terms');
  out.innerHTML = '<p><b>Evren, kullanım şartlarını kabul etmeni istiyor.</b> Bu senin hesabın için bir kerelik onay. Önce metni oku; kabul edip etmemek sana kalmış.</p>' +
    '<div class="trow"><button class="btn" data-t="show">Şartları göster</button></div>';
  out.onclick = async e => {
    const b = e.target.closest('button[data-t]'); if (!b) return;
    const c = cfg(), root = apiRoot(c.base);
    if (b.dataset.t === 'show') {
      b.disabled = true; b.textContent = 'Yükleniyor…';
      try {
        const res = await fetch(root + '/v1/terms/text', { headers: authHeaders(c, false) });
        if (!res.ok) throw new Error('(' + res.status + ') ' + await errText(res));
        const t = await res.text(); let text = t;
        try { const j = JSON.parse(t); text = j.text || j.terms || j.content || j.body || JSON.stringify(j, null, 2); if (j.version) version = j.version; } catch (_) {}
        out.innerHTML = '<p><b>Evren kullanım şartları' + (version ? ' (v' + esc(version) + ')' : '') + '</b></p>' +
          '<div class="ttext">' + esc(text) + '</div>' +
          '<div class="trow"><button class="btn primary" data-t="accept">Okudum, kabul ediyorum</button><button class="btn" data-t="no">Vazgeç</button></div>';
      } catch (err) {
        b.disabled = false; b.textContent = 'Şartları göster';
        out.insertAdjacentHTML('beforeend', '<p class="tsys">Metin alınamadı ' + esc(err.message || err) + '. Worker kodunun güncel olduğundan emin ol.</p>');
      }
    } else if (b.dataset.t === 'no') {
      out.innerHTML = '<p>Şartlar kabul edilmedi. Kabul etmeden Evren cevap vermiyor; istediğinde soruyu tekrar sorabilirsin.</p>'; out.onclick = null;
    } else if (b.dataset.t === 'accept') {
      b.disabled = true; b.textContent = 'Gönderiliyor…';
      try {
        const res = await fetch(root + '/v1/terms/accept', { method: 'POST', headers: authHeaders(c, true), body: JSON.stringify({ version: +version || version || 1 }) });
        if (!res.ok) throw new Error('(' + res.status + ') ' + await errText(res));
        out.innerHTML = '<p>Şartlar kabul edildi. Sorunu şimdi tekrar soruyorum.</p>'; out.onclick = null;
        if (question) setTimeout(() => send(question), 300);
      } catch (err) {
        b.disabled = false; b.textContent = 'Okudum, kabul ediyorum';
        out.insertAdjacentHTML('beforeend', '<p class="tsys">Onay gönderilemedi ' + esc(err.message || err) + '.</p>');
      }
    }
    panel.querySelector('#tMsgs').scrollTop = panel.querySelector('#tMsgs').scrollHeight;
  };
}

function endpoint(base) {
  base = (base || DEF.base).replace(/\/+$/, '');
  if (/\/v1\/messages$/.test(base)) return base;
  return base + (/\/v1$/.test(base) ? '/messages' : '/v1/messages');
}

function history(list) {
  const sv = loadSaved(cur.id).filter(s => !list.some(x => x.content === s.a));
  return sv.flatMap(s => [{ role: 'user', content: s.q }, { role: 'assistant', content: s.a }]).concat(list.map(x => ({ role: x.role, content: x.content })));
}
async function send(text) {
  text = String(text || '').trim();
  const inp = panel.querySelector('#tIn');
  if (!text || busy) return;
  const c = cfg();
  if (!c.key) { showSettings(true); note('Önce API anahtarını gir.'); return; }
  const list = chats[cur.id];
  list.push({ role: 'user', content: text }); inp.value = '';
  panel.querySelector('#tChips').hidden = true;
  bubble('user', text);
  const out = bubble('assistant', ''); out.classList.add('typing');
  const msgs = panel.querySelector('#tMsgs'); msgs.scrollTop = msgs.scrollHeight;
  const sendBtn = panel.querySelector('#tSend');
  const ctrl = new AbortController(); busy = ctrl;
  sendBtn.textContent = 'Durdur'; sendBtn.type = 'button'; sendBtn.onclick = () => ctrl.abort();
  const headers = authHeaders(c, true);
  let acc = '', raf = 0, termsAt = null, thinking = false, stop = '';
  const t0 = Date.now();
  const tick = setInterval(() => {   // show that the model is working (thinking models can be silent for a while)
    if (noThink(acc)) return;
    const sec = Math.round((Date.now() - t0) / 1000);
    out.innerHTML = '<p class="twait">' + (thinking ? 'Düşünüyor' : 'Bekleniyor') + '… ' + sec + ' sn' + (sec > 40 ? '<br><small>Bu model yavaş olabilir. ⚙ → Gelişmiş\'ten daha hızlı bir model seçebilirsin.</small>' : '') + '</p>';
  }, 1000);
  const paint = () => { raf = 0; if (!noThink(acc)) { thinking = true; return; } out.innerHTML = md(noThink(acc)); const near = msgs.scrollHeight - msgs.scrollTop - msgs.clientHeight < 120; if (near) msgs.scrollTop = msgs.scrollHeight; };
  const add = t => { acc += t; if (!raf) raf = requestAnimationFrame(paint); };
  try {
    const res = await fetch(endpoint(c.base), {
      method: 'POST', headers, signal: ctrl.signal,
      body: JSON.stringify({ model: c.model, max_tokens: 8192, stream: true, system: system(cur), messages: history(list) })
    });
    if (!res.ok) {
      let msg = '', kind = '';
      try { const t = await res.text(); msg = t; try { const j = JSON.parse(t); kind = (j.error && j.error.type) || ''; msg = (j.error && (j.error.message || j.error.type)) || j.message || t; } catch (e) {} } catch (e) {}
      msg = String(msg).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
      if (res.status === 403 && /terms\/accept|kullanım şart/i.test(msg)) {
        const err = new Error(msg); err.terms = ((msg.match(/\(v(\d+)\)|"version"\s*:\s*(\d+)/) || []).slice(1).find(Boolean)) || 1; throw err;
      }
      const viaProxy = !!res.headers.get('x-proxy');
      const where = kind === 'proxy_error' ? 'Aracı sunucu (Worker) isteği reddetti' : kind === 'upstream_error' ? 'Evren sunucusu hata verdi' : viaProxy ? 'Evren sunucusu hata verdi' : 'Sunucu hata verdi';
      let hint = res.status === 401 || res.status === 403 ? ' Anahtar yanlış ya da süresi dolmuş olabilir (⚙ ayarlarından kontrol et; gerekirse "Anahtar başlığı"nı x-api-key yap).'
        : res.status === 404 ? ' API adresi ya da model adı yanlış olabilir (⚙ → Gelişmiş).' : res.status === 429 ? ' Çok fazla istek; biraz bekleyip tekrar dene.' : res.status >= 500 ? ' Evren şu an yoğun ya da bakımda olabilir. Birkaç dakika sonra tekrar dene ya da ⚙ ayarlarından başka bir model seç.' : '';
      if (kind === 'proxy_error' && res.status === 403) hint = ' Siteyi https://ahmura09-droid.github.io adresinden açtığından emin ol.';
      if (kind === 'upstream_error' && res.status === 403 && !/key|token|auth|anahtar/i.test(msg)) hint = ' Anahtar doğruysa Evren, Cloudflare üzerinden gelen istekleri engelliyor olabilir.';
      throw new Error(where + ' (' + res.status + ')' + (msg ? ': ' + msg : '') + '.' + hint);
    }
    if (/json/.test(res.headers.get('content-type') || '')) {
      const j = await res.json();
      add((j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''));
    } else {
      const rd = res.body.getReader(), dec = new TextDecoder();
      let buf = '';
      for (;;) {
        const { value, done } = await rd.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split(/\r?\n/); buf = lines.pop();
        for (const line of lines) {
          if (!line.startsWith('data:')) continue;
          const d = line.slice(5).trim(); if (!d || d === '[DONE]') continue;
          let ev; try { ev = JSON.parse(d); } catch (e) { continue; }
          if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') add(ev.delta.text);
          else if (ev.type === 'content_block_start' && ev.content_block && /thinking/.test(ev.content_block.type)) thinking = true;
          else if (ev.type === 'content_block_delta' && ev.delta && /thinking/.test(ev.delta.type)) thinking = true;
          else if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason) stop = ev.delta.stop_reason;
          else if (ev.type === 'error') throw new Error('Sunucu hatası: ' + ((ev.error && ev.error.message) || 'bilinmiyor'));
        }
      }
    }
    acc = noThink(acc);
    if (!acc.trim()) throw new Error(stop === 'max_tokens' ? 'Model cevap yazmadan düşünme sınırına ulaştı. Daha kısa bir soru dene ya da ⚙ → Gelişmiş\'ten başka bir model seç.' : 'Boş cevap geldi. Model adını kontrol et (⚙ → Gelişmiş).');
  } catch (e) {
    if (e.name === 'AbortError') { if (!acc) acc = '_(durduruldu)_'; }
    else {
      const net = e instanceof TypeError;
      out.classList.add('err');
      acc = (acc ? acc + '\n\n' : '') + (net
        ? 'Bağlantı kurulamadı. İnternetini kontrol et. İnternet varsa, API sunucusu tarayıcıdan gelen isteklere (CORS) izin vermiyor olabilir; bu durumda ⚙ → Gelişmiş → API adresine kendi proxy adresini yazman gerekir.'
        : e.message);
      if (list[list.length - 1].role === 'user') list.pop();   // let the student resend
      if (e.terms) termsAt = { out, version: e.terms };
    }
  } finally {
    clearInterval(tick);
    if (raf) cancelAnimationFrame(raf);
    acc = noThink(acc); out.classList.remove('typing'); out.innerHTML = md(acc); typeset(out);
    if (termsAt) termsCard(termsAt.out, termsAt.version, text);
    if (!out.classList.contains('err') && !termsAt) { list.push({ role: 'assistant', content: acc }); if (acc && acc !== '_(durduruldu)_') actions(out, text, acc); }
    busy = null; sendBtn.textContent = 'Gönder'; sendBtn.type = 'submit'; sendBtn.onclick = null;
    msgs.scrollTop = msgs.scrollHeight;
  }
}

/* ---------- answer notes pinned on the page ----------
   "Sayfaya ekle" drops the answer on the page as a small round note. It lives inside the scaled page (#sheet), so it
   scrolls and zooms with the content. Drag it by its dot or title bar; 📌 locks it in place. Saved per page in this browser. */
const notesKey = id => 'tutor:notes:' + id;
let page = null;   // { id, sheet } of the page on screen
function loadNotes(id) { try { return JSON.parse(localStorage.getItem(notesKey(id)) || '[]'); } catch (e) { return []; } }
function storeNotes(id, arr) { try { if (arr.length) localStorage.setItem(notesKey(id), JSON.stringify(arr)); else localStorage.removeItem(notesKey(id)); } catch (e) {} }
function mount(id, sheet) { page = { id, sheet }; loadNotes(id).forEach(n => sheet.appendChild(noteEl(n))); }
function scaleOf(sheet) { return (sheet.getBoundingClientRect().width / sheet.offsetWidth) || 1; }
function addNote(q, a) {
  if (!page || !cur || page.id !== cur.id || !document.body.contains(page.sheet)) return false;
  const sh = page.sheet, k = scaleOf(sh), r = sh.getBoundingClientRect();
  const n = { id: Date.now().toString(36), q, a, open: true, pinned: false,
    x: Math.max(0, sh.offsetWidth - 380), y: Math.round(Math.min(Math.max(0, (90 - r.top) / k), Math.max(0, sh.offsetHeight - 60))) };
  const arr = loadNotes(page.id); arr.push(n); storeNotes(page.id, arr);
  const el = noteEl(n); sh.appendChild(el); typeset(el.querySelector('.abody'));
  return true;
}
function noteEl(n) {
  const id = page.id, sh = page.sheet;
  const el = document.createElement('div');
  el.className = 'anote' + (n.open ? ' open' : '') + (n.pinned ? ' pinned' : '');
  el.style.left = n.x + 'px'; el.style.top = n.y + 'px';
  el.innerHTML = '<button class="adot" title="Yapay zekâ notu" aria-label="Yapay zekâ notunu aç">AI</button>' +
    '<div class="acard" role="note"><div class="ahead"><span class="agrip">Yapay zekâ notu</span>' +
      '<button class="apin" title="Sabitle / serbest bırak" aria-pressed="' + !!n.pinned + '">📌</button><button class="amin" title="Küçült">–</button><button class="adel" title="Notu sil">×</button></div>' +
    '<div class="aq">' + esc(n.q) + '</div><div class="abody">' + md(n.a) + '</div></div>';
  const upd = patch => { Object.assign(n, patch); const arr = loadNotes(id), i = arr.findIndex(x => x.id === n.id); if (i >= 0) { arr[i] = n; storeNotes(id, arr); } };
  let typed = false;
  const show = on => { el.classList.toggle('open', on); upd({ open: on }); if (on && !typed) { typed = true; typeset(el.querySelector('.abody')); } };
  if (n.open) { typed = true; setTimeout(() => typeset(el.querySelector('.abody')), 0); }
  el.querySelector('.amin').onclick = () => show(false);
  el.querySelector('.adel').onclick = () => {   // ask first
    if (el.querySelector('.aconf')) return;
    el.querySelector('.acard').insertAdjacentHTML('beforeend', '<div class="aconf"><p>Bu notu silmek istiyor musun?</p><div><button class="btn danger" data-y>Sil</button> <button class="btn" data-n>Vazgeç</button></div></div>');
    const box = el.querySelector('.aconf');
    box.querySelector('[data-n]').onclick = () => box.remove();
    box.querySelector('[data-y]').onclick = () => { storeNotes(id, loadNotes(id).filter(x => x.id !== n.id)); el.remove(); };
    box.querySelector('[data-n]').focus();
  };
  el.querySelector('.apin').onclick = e => { const p = !n.pinned; el.classList.toggle('pinned', p); e.currentTarget.setAttribute('aria-pressed', p); upd({ pinned: p }); };
  // drag (dot or title bar); a tap on the dot opens the note
  el.addEventListener('pointerdown', e => {
    const handle = e.target.closest('.adot,.ahead'); if (!handle || (e.target.closest('.ahead button'))) return;
    e.stopPropagation();
    const k = scaleOf(sh), sx = e.clientX, sy = e.clientY, ox = n.x, oy = n.y;
    let moved = false;
    if (!n.pinned) { e.preventDefault(); try { handle.setPointerCapture(e.pointerId); } catch (_) {} }
    const mv = ev => {
      if (n.pinned) return;
      const dx = (ev.clientX - sx) / k, dy = (ev.clientY - sy) / k;
      if (!moved && Math.hypot(dx, dy) * k < 5) return;
      moved = true;
      n.x = Math.round(Math.min(Math.max(0, ox + dx), sh.offsetWidth - 40)); n.y = Math.round(Math.min(Math.max(0, oy + dy), sh.offsetHeight - 40));
      el.style.left = n.x + 'px'; el.style.top = n.y + 'px';
    };
    const up = () => {
      handle.removeEventListener('pointermove', mv); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up);
      if (moved) upd({ x: n.x, y: n.y }); else if (handle.classList.contains('adot')) show(true);
    };
    handle.addEventListener('pointermove', mv); handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up);
  });
  return el;
}

window.TUTOR = { open, close, badge, mount };
})();

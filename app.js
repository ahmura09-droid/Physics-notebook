/* Physics Study Notebook — core app.
   Content files (content/*.js) call SITE.add({...}). New chapters are added as new files; old files stay unchanged. */
(function () {
'use strict';

const COURSES = {
  p201: {
    code: 'PHYS 201', name: 'Electricity and Magnetism',
    about: 'Theory: Young & Freedman, University Physics 15th ed. Problems: Serway & Jewett, Physics for Scientists and Engineers 9th ed. Solutions follow the lecture-note method first.',
    plan: [
      ['21', 'Electric Charge and Electric Field'], ['22', "Gauss's Law"], ['23', 'Electric Potential'],
      ['24', 'Capacitance and Dielectrics'], ['25', 'Current, Resistance, and Electromotive Force'], ['26', 'Direct-Current Circuits'],
      ['27', 'Magnetic Field and Magnetic Forces'], ['28', 'Sources of Magnetic Field'], ['29', 'Electromagnetic Induction'], ['30', 'Inductance']
    ]
  },
  p221: {
    code: 'PHYS 221', name: 'Statistical Physics',
    about: 'Theory and problems: Reif, Statistical Physics (Berkeley Physics Course, Vol. 5).',
    plan: [
      ['1', 'Characteristic Features of Macroscopic Systems'], ['2', 'Basic Probability Concepts'], ['3', 'Statistical Description of Systems of Particles'],
      ['4', 'Thermal Interaction'], ['5', 'Microscopic Theory and Macroscopic Measurements'], ['6', 'Canonical Distribution in the Classical Approximation'], ['7', 'General Thermodynamic Interaction']
    ]
  },
  m201: {
    code: 'MATH 201', name: 'Linear Algebra',
    about: 'Theory and exercises: Gilbert Strang, Linear Algebra and Its Applications, 4th ed. Each exercise shows only the answer from the book\'s answer key.',
    plan: [
      ['1', 'Matrices and Gaussian Elimination'], ['2', 'Vector Spaces'], ['3', 'Orthogonality'], ['4', 'Determinants'], ['5', 'Eigenvalues and Eigenvectors']
    ]
  }
};

const CH = {};        // 'p201-21' -> chapter
const EQ = {};        // 'p201' -> { '21.2': {...} }  (separate per course, numbers never collide)
const app = document.getElementById('app');
const crumbs = document.getElementById('crumbs');

function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function plain(h) { return String(h).replace(/<[^>]+>/g, ' ').replace(/@@[^@]+@@/g, '').replace(/\\(mu|times|theta|lambda|sigma|pi|ell|infty|approx|circ|rho|alpha|omega|kappa|epsilon|Delta|phi)\b/g, (m, w) => ({ mu: 'μ', times: '×', theta: 'θ', lambda: 'λ', sigma: 'σ', pi: 'π', ell: 'ℓ', infty: '∞', approx: '≈', circ: '°', rho: 'ρ', alpha: 'α', omega: 'ω', kappa: 'κ', epsilon: 'ε', Delta: 'Δ', phi: 'φ' }[w])).replace(/\\[ ,;]/g, ' ').replace(/\\[a-zA-Z]+|[$_{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, 150); }
function eqKey(n) { return n.replace(/\./g, '-'); }
function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

/* ---------- content markup ----------
   @@E:21.2@@   numbered display equation
   @@e:21.2@@   clickable "Eq. (21.2)"   (other course: @@e:p221:1.5@@)
   @@k:21.2@@   source badge "Book Eq. 21.2" (clickable)
   @@n:4@@      source badge "Notes p.4"  ("Phys 201 genel not")
   @@f:4@@      source badge "Final notes p.4"  ("Finale kadar" notes, Ch. 29–30 and Maxwell)
   @@s:685@@    "Book p.685"                                  */
function plab(ch, p) { return p.label || (ch.pfx + p.n); }
function ptitle(ch, p) { return p.title || (p.label ? p.label : 'Problem ' + ch.pfx + p.n); }
function fmt(html, course) {
  return html.replace(/@@([EekKnsf]):([^@]+)@@/g, (m, t, arg) => {
    let c = course, n = arg;
    if (/^[a-z]\d+:/.test(arg)) { c = arg.split(':')[0]; n = arg.split(':')[1]; }
    const q = EQ[c] && EQ[c][n];
    if (t === 'E') {
      if (!q) return '<p>[equation ' + esc(n) + ' not found]</p>';
      return '<div class="deq" id="eq-' + c + '-' + eqKey(n) + '"><div class="m">\\[' + q.tex + '\\]</div><div class="n">(' + esc(n) + ')</div></div>';
    }
    if (t === 'e') return '<a class="eqref" role="button" tabindex="0" data-c="' + c + '" data-n="' + esc(n) + '">Eq. (' + esc(n) + ')</a>';
    if (t === 'k') return '<a class="src book eqref" role="button" tabindex="0" data-c="' + c + '" data-n="' + esc(n) + '">Book Eq. ' + esc(n) + '</a>';
    if (t === 'K') return '<span class="src book">Book: ' + esc(n) + '</span>';
    if (t === 'n') return '<span class="src note">Notes p.' + esc(n) + '</span>';
    if (t === 'f') return '<span class="src note">Final notes p.' + esc(n) + '</span>';
    if (t === 's') return '<span class="src book">Book p.' + esc(n) + '</span>';
    return m;
  });
}

/* Plain-text copy of a problem (statement, solution, references) for the AI tutor. */
function aiText(html, course) {
  return String(html).replace(/@@([EekKnsf]):([^@]+)@@/g, (m, t, arg) => {
    let c = course, n = arg;
    if (/^[a-z]\d+:/.test(arg)) { c = arg.split(':')[0]; n = arg.split(':')[1]; }
    const q = EQ[c] && EQ[c][n];
    const tex = q ? ' $' + q.tex + '$' : '';
    const name = q && q.desc ? ' (' + q.desc.replace(/<[^>]+>/g, '') + ')' : '';
    if (t === 'E') return '\n$$' + (q ? q.tex : '?') + '$$ (Eq. ' + n + ')\n';
    if (t === 'e') return 'Eq. (' + n + ')' + tex;
    if (t === 'k') return '[Book Eq. ' + n + name + ':' + tex + ']';
    if (t === 'K') return '[Book: ' + n + ']';
    if (t === 'n') return '[Lecture notes p.' + n + ']';
    if (t === 'f') return '[Lecture notes "Finale kadar" p.' + n + ']';
    if (t === 's') return '[Book p.' + n + ']';
    return m;
  }).replace(/<div class="step">/g, '\n- ').replace(/<div class="ans">/g, '\nFinal answer: ').replace(/<p class="meth">/g, '\n')
    .replace(/<br\s*\/?>|<\/p>|<\/div>|<\/li>/g, '\n').replace(/<li>/g, '\n- ').replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
function tutorText(ch, p) {
  const c = COURSES[ch.course];
  return 'Course: ' + c.code + ' ' + c.name + '\nChapter ' + ch.id + ': ' + ch.title +
    '\nProblem: ' + ptitle(ch, p) + ' (' + (p.book || ch.problemBook) + ', ' + p.sec + (p.level ? ', level: ' + p.level : '') + (p.topic ? ', topic: ' + p.topic : '') + ')' +
    '\n\nPROBLEM STATEMENT:\n' + aiText(p.q, ch.course) + (p.fig ? '\n(The problem has a figure that you cannot see; ask the student to describe it if it matters.)' : '') +
    '\n\nSTEP-BY-STEP SOLUTION SHOWN ON THE SITE:\n' + aiText(p.sol, ch.course) +
    '\n\nOTHER PROBLEMS IN THIS CHAPTER: ' + ch.problems.filter(x => x !== p).map(x => ptitle(ch, x) + (x.topic ? ' (' + x.topic + ')' : '')).join('; ') +
    '\n\nCHAPTER ' + ch.id + ' THEORY PAGE ON THE SITE (lecture-note summary; equation numbers match the site):\n' +
    (ch.sections || []).map(x => '## ' + x.title + (x.pages ? ' (Book pp. ' + x.pages + ')' : '') + '\n' + aiText(x.html, ch.course)).join('\n\n');
}

function chapterTutorText(ch) {
  const c = COURSES[ch.course];
  return 'Course: ' + c.code + ' ' + c.name + '\nChapter ' + ch.id + ': ' + ch.title + (ch.source ? '\nSource: ' + ch.source : '') +
    '\n\nPROBLEMS OF THIS CHAPTER ON THE SITE: ' + ch.problems.map(x => ptitle(ch, x) + (x.topic ? ' (' + x.topic + ')' : '')).join('; ') +
    '\n\nTHEORY PAGE THE STUDENT IS READING (lecture-note summary; equation numbers match the site):\n' +
    (ch.sections || []).map(x => '## ' + x.title + (x.pages ? ' (Book pp. ' + x.pages + ')' : '') + '\n' + aiText(x.html, ch.course)).join('\n\n');
}

function typeset(el) {
  const go = () => { if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetClear && MathJax.typesetClear([el]); MathJax.typesetPromise([el]).then(() => window.dispatchEvent(new Event('typeset'))).catch(() => {}); } };
  if (window.MathJax && MathJax.startup && MathJax.startup.promise) MathJax.startup.promise.then(go);
  else window.addEventListener('load', () => setTimeout(go, 50), { once: true });
}

function setCrumbs(list) {
  crumbs.innerHTML = list.map(([t, h]) => h ? '<a href="#' + h + '">' + esc(t) + '</a>' : '<span>' + esc(t) + '</span>').join('<span class="sep">/</span>');
}

/* ---------- views ---------- */
function viewHome() {
  setCrumbs([]);
  document.title = 'Physics Study Notebook';
  app.innerHTML = '<h1>Your study notebook</h1><p class="lead">Pick a chapter: theory first, then each problem on its own page. Everything you write with the pen is saved automatically.</p>' +
    '<div class="courses">' + Object.entries(COURSES).map(([cid, c]) =>
      '<section class="course"><h2>' + c.code + '</h2><p class="sub">' + esc(c.name) + '. ' + esc(c.about) + '</p><ul class="chlist">' +
      c.plan.map(([n, t]) => {
        const ch = CH[cid + '-' + n];
        return ch ? '<li><a href="#' + cid + '-' + n + '"><b>' + n + '</b><span>' + esc(ch.title) + '</span><small>' + ch.problems.length + ' problems</small></a></li>'
                  : '<li><span><b>' + n + '</b>' + esc(t) + '<small>coming soon</small></span></li>';
      }).join('') + '</ul></section>').join('') + '</div>';
}

function chapterTitleBar(ch, tab) {
  const c = COURSES[ch.course];
  return '<div class="chhead"><span class="tag">' + c.code + ' · Chapter ' + ch.id + '</span></div><h1>' + esc(ch.title) + '</h1>' +
    '<p class="src-line">' + esc(ch.source) + '</p>' +
    '<div class="tabs"><a class="btn ' + (tab === 'k' ? 'on' : '') + '" href="#' + ch.course + '-' + ch.id + '">Theory</a>' +
    '<a class="btn ' + (tab === 'q' ? 'on' : '') + '" href="#' + ch.course + '-' + ch.id + '-problems">Problems (' + ch.problems.length + ')</a></div>';
}

function viewChapter(ch, target) {
  const c = COURSES[ch.course];
  setCrumbs([[c.code, 'home'], ['Chapter ' + ch.id, '']]);
  document.title = c.code + ' · ' + ch.id + ' ' + ch.title;
  app.innerHTML = chapterTitleBar(ch, 'k') +
    '<nav class="toc">' + ch.sections.map(s => '<a href="#' + ch.course + '-' + ch.id + '-' + s.id + '">' + esc(s.title) + '</a>').join('') + '</nav>' +
    '<div class="inkfit"><div class="inksheet" id="sheet">' +
    ch.sections.map(s => '<section class="sec" id="sec-' + s.id + '"><h2>' + esc(s.title) + '</h2>' + (s.pages ? '<div class="pg">Book pp. ' + esc(s.pages) + '</div>' : '') + fmt(s.html, ch.course) + '</section>').join('') +
    '<canvas class="ink" id="ink"></canvas></div></div>' +
    '<div class="navrow"><a class="btn primary" href="#' + ch.course + '-' + ch.id + '-problems">Go to problems</a></div>';
  typeset(app);
  const kid = 'k-' + ch.course + '-' + ch.id;
  curPad = Pad(document.getElementById('sheet'), null, document.getElementById('ink'), kid);
  curTutor = { id: kid, kind: 'chapter', title: 'Chapter ' + ch.id + ': ' + ch.title, text: chapterTutorText(ch), anchor: app.querySelector('.inkfit') };
  if (window.TUTOR) { TUTOR.badge(kid); TUTOR.mount(kid, document.getElementById('sheet')); }
  scrollToTarget(target);
}

function scrollToTarget(target) {
  if (pendingY !== null) return;
  if (!target) { window.scrollTo(0, 0); return; }
  const el = document.getElementById(target);
  if (!el) { window.scrollTo(0, 0); return; }
  const blk = target.startsWith('eq-') ? 'center' : 'start';
  requestAnimationFrame(() => {
    el.scrollIntoView({ block: blk });
    if (el.classList.contains('deq')) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
    setTimeout(() => el.scrollIntoView({ block: blk }), 700);   // re-align after MathJax layout
  });
}

function hasInk(pid) { const v = store('pad:' + pid); return v && v.length > 40; }

function viewProblems(ch) {
  const c = COURSES[ch.course];
  setCrumbs([[c.code, 'home'], ['Chapter ' + ch.id, ch.course + '-' + ch.id], ['Problems', '']]);
  document.title = c.code + ' · ' + ch.id + ' Problems';
  app.innerHTML = chapterTitleBar(ch, 'q') +
    '<p class="lead">' + esc(ch.problemSource) + '. Tap a problem to open its page. Orange dot: you have written on it.</p>' +
    (ch.groupBySec ? '<div>' : '<div class="pgrid">') + ch.problems.map((p, i) =>
      (ch.groupBySec && (i === 0 || ch.problems[i - 1].sec !== p.sec) ? (i ? '</div>' : '') + '<h2 class="psec">' + esc(p.sec) + '</h2><div class="pgrid">' : '') +
      '<a class="pcard" href="#' + ch.course + '-' + ch.id + '-q' + p.n + '"><b>' + esc(plab(ch, p)) + (hasInk(ch.course + '-' + ch.id + '-' + p.n) ? '<span class="dot" title="Has writing"></span>' : '') +
      (p.level ? ' <span class="lvl lvl-' + esc(p.level.toLowerCase()) + '">' + esc(p.level) + '</span>' : '') + '</b>' +
      (p.topic ? '<p class="ptopic">' + esc(p.topic) + '</p>' : '') + '<p>' + esc(p.brief || plain(p.q)) + '</p></a>').join('') + '</div>' + (ch.groupBySec ? '</div>' : '');
  window.scrollTo(0, 0);
}

let curPad = null, curTutor = null;   // curTutor: what the AI tutor knows about the page on screen
function viewProblem(ch, n) {
  const c = COURSES[ch.course];
  const i = ch.problems.findIndex(p => String(p.n) === String(n));
  const p = ch.problems[i];
  if (!p) return viewProblems(ch);
  const prev = ch.problems[i - 1], next = ch.problems[i + 1];
  const pid = ch.course + '-' + ch.id + '-' + p.n;
  setCrumbs([[c.code, 'home'], ['Chapter ' + ch.id, ch.course + '-' + ch.id], ['Problems', ch.course + '-' + ch.id + '-problems'], [ptitle(ch, p), '']]);
  document.title = ptitle(ch, p);
  const link = q => q ? '#' + ch.course + '-' + ch.id + '-q' + q.n : '';
  app.innerHTML =
    '<div class="qbar"><span class="tag">' + esc(p.book || ch.problemBook) + ' · ' + esc(p.sec) + (p.level ? ' · ' + esc(p.level) : '') + '</span><span>' +
      (prev ? '<a class="btn" href="' + link(prev) + '">‹ ' + esc(plab(ch, prev)) + '</a> ' : '') +
      (next ? '<a class="btn" href="' + link(next) + '">' + esc(plab(ch, next)) + ' ›</a>' : '') + '</span></div>' +
    '<div class="inkfit"><div class="sheet" id="sheet">' +
      '<div class="qtext"><span class="qn">' + esc(plab(ch, p)) + '</span>' + fmt(p.q, ch.course) +
        (p.fig ? '<img class="qfig" alt="Figure for problem ' + esc(plab(ch, p)) + '" src="figs/' + ch.course + '/' + esc(p.fig) + '">' : '') + '</div>' +
      '<div class="padarea" id="padarea"></div>' +
      '<canvas class="ink" id="ink"></canvas>' +
    '</div></div>' +
    '<div class="padmore"><button class="btn" id="padMore">Add space below</button></div>' +
    '<p class="padhint">Write anywhere on the question or the grid with the S Pen. The line gets thicker the harder you press. Your hand can rest on the screen, and a finger swipe scrolls the page without drawing. Hold the pen button to erase.</p>' +
    '<div class="solbtn"><button class="btn primary" id="solBtn" aria-expanded="false">Show ' + (ch.solWord || 'solution') + '</button></div>' +
    '<div class="sol" id="sol" hidden>' + fmt(p.sol, ch.course) + '</div>' +
    '<div class="navrow">' + (prev ? '<a class="btn" href="' + link(prev) + '">‹ Previous problem</a>' : '<span></span>') +
      '<a class="btn" href="#' + ch.course + '-' + ch.id + '-problems">All problems</a>' +
      (next ? '<a class="btn" href="' + link(next) + '">Next problem ›</a>' : '<span></span>') + '</div>';
  const sb = document.getElementById('solBtn'), sol = document.getElementById('sol');
  sb.addEventListener('click', () => {
    const open = sol.hidden; sol.hidden = !open; sb.textContent = (open ? 'Hide ' : 'Show ') + (ch.solWord || 'solution'); sb.setAttribute('aria-expanded', open);
    if (open) typeset(sol);
  });
  curTutor = { id: pid, kind: 'problem', title: ptitle(ch, p), text: tutorText(ch, p), anchor: app.querySelector('.inkfit') };
  if (window.TUTOR) { TUTOR.badge(pid); TUTOR.mount(pid, document.getElementById('sheet')); }
  if (reopenSol) { reopenSol = false; sol.hidden = false; sb.textContent = 'Hide ' + (ch.solWord || 'solution'); sb.setAttribute('aria-expanded', true); typeset(sol); }
  typeset(app.querySelector('.qtext'));
  curPad = Pad(document.getElementById('sheet'), document.getElementById('padarea'), document.getElementById('ink'), pid);
  if (pendingY === null) window.scrollTo(0, 0);
}

function viewMissing() { setCrumbs([['Home', 'home']]); app.innerHTML = '<h1>Page not found</h1><p><a class="btn" href="#home">Back to home</a></p>'; }

/* ---------- "go back" after jumping to an equation ---------- */
let backStack = [], pendingY = null, reopenSol = false;
const backBox = document.getElementById('backBox');
function updateBack() {
  const h = location.hash.slice(1) || 'home';
  // drop levels that point at the page we are on now (and everything above them)
  const i = backStack.findIndex(r => r.hash === h);
  if (i >= 0) backStack = backStack.slice(0, i);
  backBox.innerHTML = backStack.map((r, k) => '<button class="backbtn" data-k="' + k + '">‹ Back to ' + esc(r.label) + '</button>').reverse().join('');
}
backBox.addEventListener('click', e => {
  const b = e.target.closest('button[data-k]'); if (!b) return;
  const k = +b.dataset.k, r = backStack[k];
  backStack = backStack.slice(0, k); pendingY = r.y; reopenSol = !!r.sol;
  if (location.hash.slice(1) === r.hash) route(); else location.hash = r.hash;
});
function labelFor(h) {
  const m = h.match(/^([a-z]\d+)-(\d+)(?:-(.+))?$/);
  if (!m) return 'previous page';
  const ch = CH[m[1] + '-' + m[2]], rest = m[3] || '';
  if (/^q/.test(rest) && ch) { const pp = ch.problems.find(x => String(x.n) === rest.slice(1)); return pp ? ptitle(ch, pp) : 'Problem ' + ch.pfx + rest.slice(1); }
  if (rest === 'problems') return 'problem list';
  if (/^eq/.test(rest)) return 'Eq. (' + rest.slice(2).replace(/-/g, '.') + ')';
  return 'Chapter ' + m[2];
}

function route() {
  closePop();
  if (curPad) { curPad.destroy(); curPad = null; }
  curTutor = null;
  render();
  updateBack();
  if (pendingY !== null) {
    const y = pendingY;
    const go = () => window.scrollTo(0, y);
    const onT = () => go();
    window.addEventListener('typeset', onT);
    requestAnimationFrame(go); setTimeout(go, 400); setTimeout(() => { go(); pendingY = null; window.removeEventListener('typeset', onT); }, 1500);
  }
}
function render() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h || h === 'home') return viewHome();
  const m = h.match(/^([a-z]\d+)-(\d+)(?:-(.+))?$/);
  if (!m) return viewMissing();
  const ch = CH[m[1] + '-' + m[2]];
  if (!ch) return viewMissing();
  const rest = m[3];
  if (!rest) return viewChapter(ch);
  if (rest === 'problems' || rest === 'sorular') return viewProblems(ch);
  let mm;
  if ((mm = rest.match(/^q(\w+)$/))) return viewProblem(ch, mm[1]);
  if ((mm = rest.match(/^eq(.+)$/))) return viewChapter(ch, 'eq-' + ch.course + '-' + mm[1]);
  return viewChapter(ch, 'sec-' + rest);
}

/* ---------- equation popup ---------- */
const pop = document.getElementById('pop');
const popCard = pop.querySelector('.popcard');
let popGoHash = '';
function openPop(a) {
  const c = a.dataset.c, n = a.dataset.n, q = EQ[c] && EQ[c][n];
  if (!q) return;
  document.getElementById('popTitle').textContent = 'Equation (' + n + ') · ' + COURSES[c].code;
  document.getElementById('popMath').innerHTML = '\\[' + q.tex + '\\]';
  document.getElementById('popDesc').innerHTML = fmt(q.desc, c);
  popGoHash = c + '-' + q.ch + '-eq' + eqKey(n);
  pop.hidden = false;
  const r = a.getBoundingClientRect();
  const w = Math.min(440, window.innerWidth - 24);
  popCard.style.left = Math.max(12, Math.min(r.left, window.innerWidth - w - 12)) + 'px';
  const below = r.bottom + 8;
  popCard.style.top = (below + 260 < window.innerHeight ? below : Math.max(70, r.top - 270)) + 'px';
  typeset(pop);
  document.getElementById('popClose').focus({ preventScroll: true });
}
function closePop() { pop.hidden = true; }
document.addEventListener('click', e => {
  const a = e.target.closest('a.eqref');
  if (a) { e.preventDefault(); openPop(a); return; }
  if (!pop.hidden && !e.target.closest('.popcard')) closePop();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePop();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('a.eqref')) { e.preventDefault(); openPop(e.target); }
});
document.getElementById('popClose').addEventListener('click', closePop);
document.getElementById('popGo').addEventListener('click', () => {
  closePop();
  const here = location.hash.slice(1) || 'home';
  const solEl = document.getElementById('sol');
  if (here !== popGoHash) {
    const top = backStack[backStack.length - 1];
    const entry = { hash: here, y: window.scrollY, label: labelFor(here), sol: !!(solEl && !solEl.hidden) };
    if (top && top.hash === here) backStack[backStack.length - 1] = entry; else backStack.push(entry);
  }
  if (here === popGoHash) route(); else location.hash = popGoHash;
});

/* ---------- saving (cloud + this device) ---------- */
const Cloud = { db: null, uid: null, ready: null };
Cloud.ready = (async () => {
  try {
    if (!window.claude || !claude.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) return;
    const id = await user.id();
    if (!id) return;
    Cloud.db = db; Cloud.uid = id;
  } catch (e) { /* no cloud: device only */ }
})();
const CHUNK = 200000;
async function cloudLoad(pid) {
  await Cloud.ready; if (!Cloud.db) return null;
  try {
    const col = Cloud.db.collection('data/users/' + Cloud.uid);
    const s = await col.doc('pad_' + pid).get();
    if (!s.exists) return null;
    const d = s.data(); let str = d.s || '';
    for (let i = 1; i < (d.parts || 1); i++) { const x = await col.doc('pad_' + pid + '_' + i).get(); if (x.exists) str += x.data().s || ''; }
    return { t: d.t || 0, data: str };
  } catch (e) { return null; }
}
let cloudBusy = Promise.resolve();
function cloudSave(pid, t, str) {
  cloudBusy = cloudBusy.then(async () => {
    await Cloud.ready; if (!Cloud.db) return 'local';
    const col = Cloud.db.collection('data/users/' + Cloud.uid);
    const parts = Math.max(1, Math.ceil(str.length / CHUNK));
    for (let i = 1; i < parts; i++) await col.doc('pad_' + pid + '_' + i).set({ s: str.slice(i * CHUNK, (i + 1) * CHUNK) });
    await col.doc('pad_' + pid).set({ t, parts, s: str.slice(0, CHUNK) });
    return 'cloud';
  }).catch(() => 'local');
  return cloudBusy;
}

/* ---------- S Pen writing layer ----------
   One canvas covers the question and the grid below it. Pen (and mouse) draw; fingers and palms never draw.
   A finger swipe scrolls; while the pen hovers or writes, touches are blocked so the page does not move. */
const COLORS = ['#1b2333', '#1f5fbf', '#d2452b', '#178a5b'];
const SIZES = [2.2, 3.6, 6];
function encode(pad) {
  return 'v2|' + Math.round(pad.h) + '|' + pad.strokes.map(s => {
    const out = [s.c, s.w]; let px = 0, py = 0;
    for (let i = 0; i < s.p.length; i += 3) { const x = Math.round(s.p[i] * 2), y = Math.round(s.p[i + 1] * 2); out.push(x - px, y - py, Math.round(s.p[i + 2] * 99)); px = x; py = y; }
    return out.join(',');
  }).join(';');
}
function decode(str) {
  const r = { h: 1100, strokes: [], v: 2 };
  if (!str || !/^v[12]\|/.test(str)) return r;
  const parts = str.split('|'); r.v = +parts[0][1]; r.h = +parts[1] || 1100;
  if (!parts[2]) return r;
  for (const seg of parts[2].split(';')) {
    const a = seg.split(',').map(Number); if (a.length < 5) continue;
    const s = { c: a[0], w: a[1], p: [] }; let x = 0, y = 0;
    for (let i = 2; i + 2 < a.length; i += 3) { x += a[i]; y += a[i + 1]; s.p.push(x / 2, y / 2, a[i + 2] / 99); }
    r.strokes.push(s);
  }
  return r;
}

const tools = document.getElementById('tools');
function setFocus(on) { document.body.classList.toggle('focus', on); const b = tools.querySelector('[data-act=full]'); if (b) { b.classList.toggle('on', on); b.querySelector('span').textContent = on ? 'Exit full' : 'Full screen'; } window.dispatchEvent(new Event('resize')); }
function toggleFull() {
  const on = !document.body.classList.contains('focus');
  setFocus(on);
  try {
    if (on && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {});
  } catch (e) { /* the frame may refuse real full screen; the page still switches to its full-screen layout */ }
}
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('focus')) setFocus(false); });
const LAYOUT_W = 780;   // fixed layout width (CSS px) of pages you can write on
const ZMIN = 0.5;       // user zoom: 1 = page fills the width; smaller shows the page smaller (notes scale with it)
let ZOOM = Math.min(1, Math.max(ZMIN, +(localStorage.getItem('inkzoom') || 1) || 1));
function Pad(sheet, area, cv, pid) {
  // Low-latency canvas: it covers only the visible screen (not the whole page), so each frame is cheap.
  // (No 'desynchronized' mode: on Android Chrome it went blank in full screen and was slower as an installed app.)
  const ctx = cv.getContext('2d');
  document.body.appendChild(cv);    // the canvas covers the screen; it must not sit inside the scaled page
  const fit = sheet.parentElement;  // the page is laid out at a fixed width and scaled to fit, so text never rewraps and notes stay in place
  let k = 1;
  const overlay = !area;            // theory pages: no grid area
  const host = sheet;               // events come from the page, so links and finger scrolling still work
  let ox = 0, oy = 0, vw = 0, vh = 0, sheetH = 0;
  const st = tools.querySelector('.st');
  document.body.classList.add('has-tools'); tools.hidden = false;
  const state = decode(store('pad:' + pid));
  let localT = +(store('padt:' + pid) || 0);
  let tool = 'pen', color = 1, size = 0, scale = 1, dpr = 1, lastEraser = 'stroke';
  const undo = [], redo = [];
  let cur = null, erasing = null, activeId = null, touchedSinceOpen = false, saveTimer = 0, dead = false;
  let penNear = false, penTimer = 0;
  if (state.v === 1) { state.v = 2; } // old format: same units

  function setPenNear(on) {
    penNear = on; host.style.touchAction = on ? 'none' : (overlay ? '' : 'pan-y');
    clearTimeout(penTimer);
    if (on) penTimer = setTimeout(() => { if (activeId === null) setPenNear(false); }, 900);
  }
  function sw(base, p) { return base * (0.28 + 1.45 * Math.max(0.03, Math.min(1, p))); }
  function resize() {
    const avail = fit.clientWidth; if (!avail) return;
    const ls = LAYOUT_W / 1000;      // layout units
    if (area) {
      area.style.height = (state.h * ls) + 'px';
      area.style.backgroundSize = (39 * ls) + 'px ' + (39 * ls) + 'px';
    }
    k = avail / LAYOUT_W * ZOOM;
    const off = Math.max(0, (avail - LAYOUT_W * k) / 2);   // centre the smaller page
    sheet.style.transform = (off ? 'translateX(' + off.toFixed(1) + 'px) ' : '') + 'scale(' + k + ')';
    const hh = Math.ceil(sheet.offsetHeight * k) + 'px';
    if (fit.style.height !== hh) fit.style.height = hh;
    scale = ls * k;                  // screen pixels per stroke unit
    sheetH = sheet.offsetHeight * k;
    dpr = window.devicePixelRatio || 1;
    vw = window.innerWidth; vh = window.innerHeight;
    cv.style.width = vw + 'px'; cv.style.height = vh + 'px';
    const cw = Math.round(vw * dpr), ch = Math.round(vh * dpr);
    if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    redraw();
  }
  function origin() { const r = sheet.getBoundingClientRect(); ox = r.left; oy = r.top; }
  function setXf() { ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }
  function bbox(s) {
    if (s.bb && s.bb[4] === s.p.length) return s.bb;
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const p = s.p;
    for (let i = 0; i < p.length; i += 3) { if (p[i] < a) a = p[i]; if (p[i] > c) c = p[i]; if (p[i + 1] < b) b = p[i + 1]; if (p[i + 1] > d) d = p[i + 1]; }
    return (s.bb = [a - 30, b - 30, c + 30, d + 30, p.length]);
  }
  function seg(s, i) {
    const p = s.p;
    ctx.strokeStyle = COLORS[s.c] || COLORS[0];
    ctx.lineWidth = sw(SIZES[s.w] || 3.6, (p[i + 2] + p[i + 5]) / 2);
    ctx.beginPath(); ctx.moveTo(p[i], p[i + 1]); ctx.lineTo(p[i + 3], p[i + 4]); ctx.stroke();
  }
  function drawStroke(s) {
    if (s.p.length === 3) { ctx.fillStyle = COLORS[s.c]; ctx.beginPath(); ctx.arc(s.p[0], s.p[1], sw(SIZES[s.w], s.p[2]) / 2, 0, 7); ctx.fill(); return; }
    for (let i = 0; i + 5 < s.p.length; i += 3) seg(s, i);
  }
  function redraw() {
    if (dead) return;
    origin();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    // keep ink inside the page area, and draw only strokes that are on screen
    const L = Math.max(0, ox), T = Math.max(0, oy), Rr = Math.min(vw, ox + LAYOUT_W * k), B = Math.min(vh, oy + sheetH);
    ctx.save(); ctx.beginPath(); ctx.rect(L * dpr, T * dpr, Math.max(0, Rr - L) * dpr, Math.max(0, B - T) * dpr); ctx.clip();
    setXf();
    const y0 = -oy / scale, y1 = (vh - oy) / scale;
    for (const s of state.strokes) { const b = bbox(s); if (b[3] >= y0 && b[1] <= y1) drawStroke(s); }
    if (cur) drawStroke(cur);
    ctx.restore(); setXf();
  }
  let scrollRaf = 0;
  function onScroll() { if (!scrollRaf) scrollRaf = requestAnimationFrame(() => { scrollRaf = 0; redraw(); }); }
  function pt(e) { return [(e.clientX - ox) / scale, (e.clientY - oy) / scale, e.pointerType === 'mouse' ? 0.5 : (e.pressure || 0.5)]; }
  // S Pen side button (or the eraser end of a stylus): Chrome reports it as buttons 2 (barrel) or 32 (eraser), button 2 or 5
  function penButton(e) { return e.pointerType === 'pen' && ((e.buttons & ~1) !== 0 || e.button > 0); }
  function canDraw(e) { return e.pointerType === 'pen' || e.pointerType === 'mouse'; }
  const AREA_R = [14, 24, 40];
  function eraseAt(x, y) {
    let hit = false;
    if (erasing.mode === 'stroke') {
      const R = 10 + SIZES[2];
      for (let k = state.strokes.length - 1; k >= 0; k--) {
        const p = state.strokes[k].p;
        for (let i = 0; i < p.length; i += 3) { if ((p[i] - x) ** 2 + (p[i + 1] - y) ** 2 < R * R) { state.strokes.splice(k, 1); hit = true; break; } }
      }
    } else {
      // area eraser: cut away only the parts of strokes inside the circle
      const R = AREA_R[size], R2 = R * R, out = [];
      for (const s of state.strokes) {
        const p = s.p; let inside = false;
        for (let i = 0; i < p.length; i += 3) if ((p[i] - x) ** 2 + (p[i + 1] - y) ** 2 < R2) { inside = true; break; }
        if (!inside) { out.push(s); continue; }
        hit = true; let run = [];
        for (let i = 0; i < p.length; i += 3) {
          if ((p[i] - x) ** 2 + (p[i + 1] - y) ** 2 < R2) { if (run.length >= 6) out.push({ c: s.c, w: s.w, p: run }); run = []; }
          else run.push(p[i], p[i + 1], p[i + 2]);
        }
        if (run.length >= 6) out.push({ c: s.c, w: s.w, p: run });
      }
      if (hit) state.strokes = out;
    }
    if (hit) { erasing.changed = true; redraw(); }
    drawRing(x, y);
  }
  function drawRing(x, y) {
    if (!erasing || erasing.mode !== 'area') return;
    ctx.save(); ctx.strokeStyle = 'rgba(239,125,98,.9)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.5 / scale; ctx.setLineDash([4 / scale, 3 / scale]); ctx.beginPath(); ctx.arc(x, y, AREA_R[size], 0, 7); ctx.stroke(); ctx.restore();
  }
  function down(e) {
    if (e.pointerType === 'pen') setPenNear(true);
    if (!canDraw(e) || activeId !== null) return;
    if (e.target.closest && e.target.closest('a,button,input,textarea,select,.anote')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    activeId = e.pointerId; touchedSinceOpen = true;
    try { host.setPointerCapture(e.pointerId); } catch (_) {}
    const btnErase = penButton(e);
    origin(); setXf();
    const [x, y, p] = pt(e);
    if (tool !== 'pen' || btnErase) { erasing = { mode: btnErase ? 'stroke' : (tool === 'area' ? 'area' : 'stroke'), before: state.strokes.slice(), changed: false }; eraseAt(x, y); return; }
    cur = { c: color, w: size, p: [x, y, p] };
  }
  const RAW = false;   // pointerrawupdate was slower on the tablet than coalesced pointermove events
  // Samsung S Pen (Chrome, Android): the side button sends no pointerdown and no "held" state, only one
  // pointermove with buttons=1 and pressure 0, then a contextmenu. So a press of the button toggles
  // between the pen and the stroke eraser (the toolbar shows which one is on).
  let lastPen = 0, lastToggle = 0, prevBtns = 0, lastUp = 0;
  function sideClick() {
    const now = Date.now(); if (now - lastToggle < 800 || now - lastUp < 300) return; lastToggle = now;
    const y0 = window.scrollY, keep = () => { if (Math.abs(window.scrollY - y0) > 40) window.scrollTo(window.scrollX, y0); };
    setTimeout(keep, 0); setTimeout(keep, 250); setTimeout(keep, 600);
    setTool(tool === 'pen' ? 'erase' : 'pen');
    st.textContent = tool === 'pen' ? 'Pen' : 'Stroke eraser (press the pen button again for the pen)';
  }
  const onCtx = e => {
    if (dead) return;
    if (Date.now() - lastPen < 1500 || e.pointerType === 'pen') {
      e.preventDefault(); e.stopPropagation();
      const sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges();
      if (activeId === null) sideClick();
    }
  };
  const onSel = e => { if (!dead && (penNear || Date.now() - lastPen < 1500)) e.preventDefault(); };
  const onWinPen = e => { if (!dead && e.pointerType === 'pen') lastPen = Date.now(); };
  window.addEventListener('contextmenu', onCtx, true);
  document.addEventListener('selectstart', onSel, true);
  window.addEventListener('pointermove', onWinPen, true);
  window.addEventListener('pointerdown', onWinPen, true);
  function move(e) {
    if (e.pointerType === 'pen') setPenNear(true);
    if (activeId === null && e.pointerType === 'pen') {
      const b = e.buttons; const press = b !== 0 && !e.pressure && prevBtns === 0; prevBtns = b;
      if (press) { e.preventDefault(); sideClick(); return; }
    }
    if (e.pointerId !== activeId) return;
    e.preventDefault();
    if (RAW && e.type === 'pointermove') return;
    ink(e);
  }
  function ink(e) {
    if (e.pointerId !== activeId) return;
    if (cur && penButton(e)) {   // pen button pressed in the middle of a stroke: drop the stroke and erase instead
      cur = null; redraw();
      erasing = { mode: 'stroke', before: state.strokes.slice(), changed: false };
    }
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) {
      const [x, y, p] = pt(ev);
      if (erasing) { redraw(); eraseAt(x, y); continue; }
      if (!cur) continue;
      const n = cur.p.length; const dx = x - cur.p[n - 3], dy = y - cur.p[n - 2];
      if (dx * dx + dy * dy < 0.25) continue;
      cur.p.push(x, y, p); seg(cur, cur.p.length - 6);
    }
  }
  if (RAW) host.addEventListener('pointerrawupdate', ink);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize);
  function up(e) {
    if (e.pointerId !== activeId) return;
    lastUp = Date.now(); prevBtns = 0;
    activeId = null;
    if (e.pointerType === 'pen') setPenNear(true);
    if (erasing) { const er = erasing; erasing = null; redraw(); if (er.changed) { undo.push({ t: 'snap', before: er.before, after: state.strokes.slice() }); redo.length = 0; changed(); } return; }
    if (cur) { if (cur.p.length === 3) drawStroke(cur); state.strokes.push(cur); undo.push({ t: 'add', s: cur }); redo.length = 0; cur = null; changed(); }
  }
  const onTouch = e => {
    // stylus touches never scroll; while the pen is near or writing, palm touches do not scroll either
    const stylus = Array.from(e.touches || []).some(t => t.touchType === 'stylus');
    if (stylus || penNear || activeId !== null) e.preventDefault();
  };
  host.addEventListener('pointerdown', down);
  host.addEventListener('pointermove', move);
  host.addEventListener('pointerup', up);
  host.addEventListener('pointercancel', up);
  host.addEventListener('pointerleave', e => { if (e.pointerType === 'pen' && activeId === null) { setPenNear(false); prevBtns = 0; } });
  host.addEventListener('contextmenu', e => { if (!overlay || e.pointerType === 'pen' || penNear || activeId !== null) e.preventDefault(); });
  host.addEventListener('touchstart', onTouch, { passive: false });
  host.addEventListener('touchmove', onTouch, { passive: false });
  host.style.touchAction = overlay ? '' : 'pan-y';

  function doUndo() {
    const op = undo.pop(); if (!op) return;
    if (op.t === 'add') state.strokes.splice(state.strokes.lastIndexOf(op.s), 1);
    else if (op.t === 'del') op.list.slice().reverse().forEach(([k, s]) => state.strokes.splice(k, 0, s));
    else if (op.t === 'clear') state.strokes = op.list.slice();
    else if (op.t === 'snap') state.strokes = op.before.slice();
    else if (op.t === 'more') state.h -= 600;
    redo.push(op); if (op.t === 'more') resize(); else redraw(); changed();
  }
  function doRedo() {
    const op = redo.pop(); if (!op) return;
    if (op.t === 'add') state.strokes.push(op.s);
    else if (op.t === 'del') op.list.forEach(([k, s]) => { const i = state.strokes.indexOf(s); if (i >= 0) state.strokes.splice(i, 1); });
    else if (op.t === 'clear') state.strokes = [];
    else if (op.t === 'snap') state.strokes = op.after.slice();
    else if (op.t === 'more') state.h += 600;
    undo.push(op); if (op.t === 'more') resize(); else redraw(); changed();
  }
  function setTool(t) { tool = t; if (t !== 'pen') lastEraser = t === 'area' ? 'area' : 'stroke'; tools.querySelectorAll('[data-tool]').forEach(x => x.classList.toggle('on', x.dataset.tool === t)); host.classList.toggle('inkerase', t !== 'pen'); }
  function onTools(e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tool) setTool(b.dataset.tool);
    if (b.dataset.color) { color = +b.dataset.color; setTool('pen'); tools.querySelectorAll('[data-color]').forEach(x => x.classList.toggle('on', x === b)); }
    if (b.dataset.size) { size = +b.dataset.size; tools.querySelectorAll('[data-size]').forEach(x => x.classList.toggle('on', x === b)); }
    if (b.dataset.act === 'full') toggleFull();
    if (b.dataset.act === 'undo') doUndo();
    if (b.dataset.act === 'redo') doRedo();
    if (b.dataset.act === 'clear' && state.strokes.length) askClear();
    if (b.dataset.act === 'zout') setZoom(ZOOM - 0.1);
    if (b.dataset.act === 'zin') setZoom(ZOOM + 0.1);
  }
  // Zoom keeps the notes in place: strokes are stored in page units, so they scale together with the page.
  function setZoom(z, cx, cy) {
    z = Math.round(Math.min(1, Math.max(ZMIN, z)) * 100) / 100;
    if (z === ZOOM) { showZoom(); return; }
    if (cy === undefined) { cx = vw / 2; cy = vh / 2; }
    origin();
    const py = (cy - oy) / scale;              // page point under the focus, kept under it after zooming
    ZOOM = z; try { localStorage.setItem('inkzoom', String(z)); } catch (e) {}
    resize(); origin();
    const ny = oy + py * scale;
    if (Math.abs(ny - cy) > 1) window.scrollBy(0, ny - cy);
    redraw(); showZoom();
  }
  function showZoom() {
    const l = tools.querySelector('.zl'); if (l) l.textContent = Math.round(ZOOM * 100) + '%';
    const o = tools.querySelector('[data-act=zout]'), i = tools.querySelector('[data-act=zin]');
    if (o) o.disabled = ZOOM <= ZMIN; if (i) i.disabled = ZOOM >= 1;
  }
  showZoom();
  // Two-finger pinch on the page: when the browser is not zoomed in, pinching in makes the page smaller
  // (the browser itself cannot zoom out below the page width); spreading brings it back up to 100%.
  let pinch = null, pinchRaf = 0;
  function tdist(t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); }
  function onTouchStart(e) {
    if (e.touches.length === 2) {
      const vs = window.visualViewport ? window.visualViewport.scale : 1;
      pinch = vs > 1.01 ? null : { d0: tdist(e.touches) || 1, z0: ZOOM };
    } else if (e.touches.length > 2) pinch = null;
  }
  function onTouchMove(e) {
    if (!pinch || e.touches.length !== 2) return;
    const r = tdist(e.touches) / pinch.d0;
    if (pinch.z0 >= 1 && r > 1 && ZOOM >= 1) return;   // spreading at 100%: leave it to the browser's own zoom
    e.preventDefault();
    const z = pinch.z0 * r;
    const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2, cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
    if (!pinchRaf) pinchRaf = requestAnimationFrame(() => { pinchRaf = 0; if (!dead) setZoom(z, cx, cy); });
  }
  function onTouchEnd(e) { if (e.touches.length < 2) pinch = null; }
  host.addEventListener('touchstart', onTouchStart, { passive: true });
  host.addEventListener('touchmove', onTouchMove, { passive: false });
  host.addEventListener('touchend', onTouchEnd, { passive: true });
  host.addEventListener('touchcancel', onTouchEnd, { passive: true });
  function askClear() {
    const box = document.createElement('div'); box.className = 'confirm';
    box.innerHTML = '<div class="confirmcard" role="alertdialog" aria-label="Clear all notes?"><p><b>Delete all notes on this page?</b></p><p>You can still bring them back with Undo.</p><div class="confirmbtns"><button class="btn" data-a="no">No</button><button class="btn danger" data-a="yes">Yes, delete</button></div></div>';
    document.body.appendChild(box);
    box.addEventListener('click', e => {
      const a = e.target.closest('[data-a]'); if (!a && e.target !== box) return;
      box.remove();
      if (a && a.dataset.a === 'yes' && !dead) doClear();
    });
  }
  function doClear() { undo.push({ t: 'clear', list: state.strokes.slice() }); redo.length = 0; state.strokes = []; redraw(); changed(); st.textContent = 'Cleared (Undo brings it back)'; }
  tools.addEventListener('click', onTools);
  setTool('pen');
  tools.querySelectorAll('[data-color]').forEach(x => x.classList.toggle('on', +x.dataset.color === color));
  tools.querySelectorAll('[data-size]').forEach(x => x.classList.toggle('on', +x.dataset.size === size));
  const moreBtn = document.getElementById('padMore');
  if (moreBtn) moreBtn.addEventListener('click', () => { state.h += 600; undo.push({ t: 'more' }); redo.length = 0; resize(); changed(); });

  function changed() {
    localT = Date.now();
    const str = encode(state);
    store('pad:' + pid, str); store('padt:' + pid, String(localT));
    st.textContent = 'Saving…';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      saveTimer = 0;
      const where = await cloudSave(pid, localT, encode(state));
      if (!dead) st.textContent = where === 'cloud' ? 'Saved' : 'Saved on this device';
    }, 900);
  }
  const ro = new ResizeObserver(() => resize());
  ro.observe(sheet); ro.observe(fit);
  window.addEventListener('typeset', resize);
  resize();
  st.textContent = state.strokes.length ? 'Your writing is loaded' : 'Ready';
  cloudLoad(pid).then(r => {
    if (dead || !r || touchedSinceOpen) return;
    if (r.t > localT) {
      const d = decode(r.data); state.h = d.h; state.strokes = d.strokes; localT = r.t;
      store('pad:' + pid, r.data); store('padt:' + pid, String(r.t));
      resize(); st.textContent = 'Your writing is loaded';
    }
  });
  return { destroy() {
    dead = true; window.removeEventListener('contextmenu', onCtx, true); document.removeEventListener('selectstart', onSel, true); window.removeEventListener('pointermove', onWinPen, true); window.removeEventListener('pointerdown', onWinPen, true); host.classList.remove('inkerase'); cv.remove(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ro.disconnect(); window.removeEventListener('typeset', resize); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', resize); if (RAW) host.removeEventListener('pointerrawupdate', ink); tools.removeEventListener('click', onTools); host.removeEventListener('touchstart', onTouchStart); host.removeEventListener('touchmove', onTouchMove); host.removeEventListener('touchend', onTouchEnd); host.removeEventListener('touchcancel', onTouchEnd);
    tools.hidden = true; document.body.classList.remove('has-tools');
    if (saveTimer) { clearTimeout(saveTimer); cloudSave(pid, localT, encode(state)); }
  } };
}

/* ---------- public API ---------- */
window.SITE = {
  add(ch) {
    CH[ch.course + '-' + ch.id] = ch;
    EQ[ch.course] = EQ[ch.course] || {};
    Object.entries(ch.equations || {}).forEach(([n, q]) => { EQ[ch.course][n] = Object.assign({ ch: ch.id }, q); });
  },
  start() {
    window.addEventListener('hashchange', route);
    tools.addEventListener('click', e => { if (e.target.closest('[data-act=ai]') && curTutor && window.TUTOR) TUTOR.open(curTutor); });
    route();
  }
};
})();

/* Pen debug readout: open the site with ?pendebug to see what the pen sends (type, button, buttons, pressure). */
(function () {
  if (!/pendebug/.test(location.search)) return;
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99999;background:rgba(20,24,33,.92);color:#fff;font:12px/1.35 monospace;padding:8px 10px;border-radius:8px;max-width:92vw;pointer-events:none;white-space:pre';
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(box));
  const lines = []; let lastMove = '';
  const log = e => {
    const t = e.type + ' ' + (e.pointerType || '-') + ' button=' + e.button + ' buttons=' + e.buttons + (e.pressure !== undefined ? ' p=' + (+e.pressure).toFixed(2) : '');
    if (e.type === 'pointermove') { if (t === lastMove) return; lastMove = t; }
    lines.push(t); while (lines.length > 12) lines.shift(); box.textContent = 'PEN DEBUG\n' + lines.join('\n');
  };
  ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'contextmenu', 'auxclick', 'mousedown', 'touchstart'].forEach(k => window.addEventListener(k, log, { capture: true, passive: true }));
})();

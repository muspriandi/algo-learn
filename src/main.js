import './styles.css';
import { topics, categories, flat, find } from './lessons/index.js';
import { drawArray, drawStack, drawList, drawTree, drawGraph } from './iso.js';
import { store } from './store.js';
import { t, tr, T, UI_LANGS, getUi, setUi } from './i18n.js';

const LANGS = { js: 'JavaScript', py: 'Python' };
const $ = (tag, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const app = document.getElementById('app');
let lang = store.get('lang', 'js'); if (!LANGS[lang]) lang = 'js';
let cur = null, curTopic = null, step = 0;

// ---- shell (built once) ----
const side = $('nav', 'side'), main = $('main', 'main'), bar = $('header', 'bar'), scrim = $('div', 'scrim');
const menu = $('button', 'icon menu', '☰'), uiBox = $('div', 'langs');
uiBox.setAttribute('role', 'group');
for (const k in UI_LANGS) { const b = $('button', '', UI_LANGS[k]); b.dataset.k = k; b.onclick = () => { setUi(k); labels(); route(); }; uiBox.append(b); }
// The logo is the same isometric box the lessons draw (also used as the favicon in index.html).
const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path class="lt" d="M16 3 28 9.5 16 16 4 9.5Z"/><path class="ll" d="M4 9.5 16 16V29L4 22.5Z"/><path class="lr" d="M28 9.5 16 16V29L28 22.5Z"/></svg>';
const logo = $('span', 'logo'); logo.innerHTML = LOGO;
const brand = $('a', 'brand'); brand.href = '#/'; brand.ariaLabel = 'Algo Learn'; brand.append(logo, $('b', '', 'Algo Learn'));
const theme = $('button', 'icon');
// accent colour: three choices, remembered; the logo and favicon follow it
const ACCENTS = { blue: ['#2563eb', T('Blue', 'Biru')], green: ['#15803d', T('Green', 'Hijau')], coral: ['#c24f39', T('Coral', 'Koral')] };
const picker = $('div', 'swatches'); picker.setAttribute('role', 'radiogroup');
for (const k in ACCENTS) {
  const b = $('button', 'swatch'); b.dataset.k = k; b.setAttribute('role', 'radio'); b.style.setProperty('--sw', ACCENTS[k][0]);
  b.onclick = () => { document.documentElement.dataset.accent = k; store.set('accent', k); labels(); favicon(); };
  picker.append(b);
}
function favicon() { // the tab icon is the logo box in the current accent
  const cs = getComputedStyle(document.documentElement), c = n => cs.getPropertyValue(n).trim();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path d='M16 3 28 9.5 16 16 4 9.5Z' fill='${c('--logo-top')}'/><path d='M4 9.5 16 16V29L4 22.5Z' fill='${c('--logo-left')}'/><path d='M28 9.5 16 16V29L28 22.5Z' fill='${c('--logo-right')}'/></svg>`;
  document.querySelector('link[rel="icon"]').href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
bar.append(menu, brand, $('span', 'grow'), picker, uiBox, theme);
app.append(bar, side, scrim, main);
const toggleSide = on => menu.setAttribute('aria-expanded', document.body.classList.toggle('open', on));
menu.onclick = () => toggleSide(); scrim.onclick = () => toggleSide(false);

const paintTheme = () => { const dark = document.documentElement.dataset.theme === 'dark'; theme.textContent = dark ? '☀' : '☾'; theme.ariaLabel = t(dark ? 'toLight' : 'toDark'); };
theme.onclick = () => { const name = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = name; store.set('theme', name); paintTheme(); };
// text that is not rebuilt on every route: labels and the active language button
function labels() {
  side.ariaLabel = menu.ariaLabel = t('lessons'); uiBox.ariaLabel = t('language'); picker.ariaLabel = t('colour'); paintTheme();
  [...picker.children].forEach(b => { b.ariaLabel = tr(ACCENTS[b.dataset.k][1]); b.setAttribute('aria-checked', b.dataset.k === document.documentElement.dataset.accent); });
  [...uiBox.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.k === getUi()));
}
labels(); favicon();

function drawSide() {
  const done = store.done();
  side.replaceChildren(...categories.flatMap(cat => [$('div', 'cat-h', tr(cat.title)), ...topics.filter(x => x.category === cat).map(tp => {
    const box = $('details'); box.open = curTopic === tp;
    const n = tp.lessons.filter((_, i) => done[`${tp.id}/${i + 1}`]).length;
    const sum = $('summary', !cur && curTopic === tp ? 'on' : '');
    sum.append($('span', 'stitle', tr(tp.title)), $('span', 'count', `${n}/${tp.lessons.length}`));
    sum.onclick = e => { if (curTopic !== tp) { e.preventDefault(); location.hash = `#/${tp.id}`; } }; // the open topic folds; others open their page
    const bar = $('div', 'tprog'), fill = $('i'); fill.style.width = `${(n / tp.lessons.length) * 100}%`; bar.append(fill);
    box.append(sum, bar);
    tp.lessons.forEach((l, i) => {
      const id = `${tp.id}/${i + 1}`, a = $('a', `item${cur?.id === id ? ' on' : ''}${done[id] ? ' done' : ''}`);
      a.href = `#/${id}`; a.append($('span', 'num', done[id] ? '✓' : i + 1), $('span', '', tr(l.title)));
      if (cur?.id === id) a.setAttribute('aria-current', 'page');
      box.append(a);
    });
    return box;
  })]));
}

// ---- views ----
const upNext = tp => { const d = store.done(); return tp.lessons.map((l, i) => ({ ...l, id: `${tp.id}/${i + 1}` })).find(x => !d[x.id]); };
const doneCount = tp => { const d = store.done(); return tp.lessons.filter((_, i) => d[`${tp.id}/${i + 1}`]).length; };
const progress = tp => {
  const n = doneCount(tp), prog = $('div', 'prog'), bar = $('span', 'meter'), fill = $('i');
  fill.style.width = `${(n / tp.lessons.length) * 100}%`; bar.append(fill);
  prog.append(bar, $('span', '', t('doneOf', { n, m: tp.lessons.length })));
  return prog;
};

function home() {
  cur = null; curTopic = null; document.title = 'Algo Learn';
  const col = $('div', 'col'), last = find(store.recent());
  const first = last ?? flat[0], go = $('a', 'btn primary', last ? t('cont', { title: tr(last.title) }) : t('start'));
  go.href = `#/${first.id}`;
  const hero = $('section', 'hero'), text = $('div', 'hero-text'), art = $('div', 'hero-art');
  text.append($('h1', '', t('title')), $('p', 'lead', t('lead', { n: flat.length })), go);
  art.setAttribute('aria-hidden', 'true'); // decoration: the lessons explain the same picture in words
  hero.append(text, art); col.append(hero); heroLoop(art);
  for (const cat of categories) {
  col.append($('h2', '', tr(cat.title)));
  const grid = $('div', 'tcards');
  for (const tp of topics.filter(x => x.category === cat)) {
    const c = $('a', 'tcard'), thumb = $('div', 'thumb'), body = $('div', 'tbody'), meta = $('div', 'meta');
    c.href = `#/${tp.id}`; thumb.setAttribute('aria-hidden', 'true');
    drawFrame(thumb, tp, tp.preview, null);
    meta.append($('span', 'chip', t('lessonsN', { n: tp.lessons.length })));
    if (Object.keys(store.done()).length === 0 && tp === topics[0]) meta.append($('span', 'chip hot', t('startHere')));
    body.append($('h3', '', tr(tp.title)), $('p', 'muted', tr(tp.blurb)), progress(tp), meta);
    c.append(thumb, body); grid.append(c);
  }
  col.append(grid);
  }
  main.replaceChildren(col); drawSide();
}

// Topic page: what the topic is (moving preview), then its lessons.
function topicPage(tp) {
  cur = null; curTopic = tp; document.title = `${tr(tp.title)} · Algo Learn`;
  const col = $('div', 'col'), up = upNext(tp) ?? { id: `${tp.id}/1`, title: tp.lessons[0].title };
  const go = $('a', 'btn primary', doneCount(tp) ? t('cont', { title: tr(up.title) }) : t('start')); go.href = `#/${up.id}`;
  const hero = $('section', 'hero'), text = $('div', 'hero-text'), art = $('div', 'hero-art');
  text.append($('h1', '', tr(tp.title)), $('p', 'lead', tr(tp.blurb)), progress(tp), go);
  art.setAttribute('aria-hidden', 'true');
  hero.append(text, art); col.append(hero);
  const frames = tp.lessons[0].steps.map(s => s.frame); let i = 0, prev = null;
  const draw = () => { const fr = frames[i++ % frames.length]; drawFrame(art, tp, fr, prev); prev = fr; };
  draw(); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) heroTimer = setInterval(draw, 2200);
  col.append($('h2', '', t('lessonsH')));
  const grid = $('div', 'cards'), done = store.done(), next = flat.find(x => !done[x.id]);
  tp.lessons.forEach((l, k) => {
    const id = `${tp.id}/${k + 1}`, c = $('a', `card${done[id] ? ' done' : ''}`); c.href = `#/${id}`;
    const meta = $('div', 'meta'); meta.append($('span', 'chip', t('min', { n: Math.ceil(l.steps.length / 2) })));
    if (next?.id === id) meta.append($('span', 'chip hot', t(Object.keys(done).length ? 'nextUp' : 'startHere')));
    c.append($('span', 'num', done[id] ? '✓' : k + 1), $('b', '', tr(l.title)), $('span', 'muted', tr(l.summary)), meta);
    grid.append(c);
  });
  col.append(grid);
  main.replaceChildren(col); drawSide();
}

// Home picture: the row of boxes, with a highlight that walks along it (still, if the visitor prefers less motion).
let heroTimer = 0;
function heroLoop(art) {
  const cells = [7, 3, 9, 4]; let i = 0, prev = null;
  const draw = () => {
    drawArray(art, { cells, hi: [i % 4], label: { i: i % 4, text: t('boxN', { n: i % 4 }) }, aria: '' }, prev);
    prev = { cells }; i++;
  };
  draw();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) heroTimer = setInterval(draw, 1800);
}

// Draw one frame in the diagram that belongs to a topic (row or pile), in the current language.
const drawFrame = (host, topic, fr, prev, aria = '') => ({ stack: drawStack, list: drawList, tree: drawTree, graph: drawGraph }[topic.diagram] ?? drawArray)(host,
  { ...fr, head: fr.head === false ? null : t('head'), endText: t('end'), ends: topic.diagram === 'queue' ? { front: t('front'), back: t('back2') } : undefined, label: fr.label && { ...fr.label, text: tr(fr.label.text) }, count: fr.count && tr(fr.count), top: t('top'), empty: t('emptyPile'), aria }, prev);

function lesson(l) {
  if (cur?.id !== l.id) step = 0;
  cur = l; curTopic = l.topic; store.visit(l.id); document.title = `${tr(l.title)} · Algo Learn`;
  let prev = null;
  const stage = $('section', 'stage'), panel = $('section', 'panel');
  const head = $('div', 'head'); head.append($('span', 'crumb', t('crumb', { topic: tr(l.topic.title), n: l.n, m: l.topic.lessons.length })), $('h1', '', tr(l.title)));
  const say = $('p', 'say'); say.setAttribute('aria-live', 'polite');
  const dots = $('div', 'steps'), code = $('pre', 'code'), tabs = $('div', 'tabs'), note = $('div', 'codenote');
  const back = $('button', 'btn', t('back')), next = $('button', 'btn primary'), nav = $('div', 'nav');
  nav.append(back, dots, next);
  for (const k in LANGS) { const b = $('button', k === lang ? 'on' : '', LANGS[k]); b.dataset.k = k; b.onclick = () => { lang = k; store.set('lang', k); showCode(true); }; tabs.append(b); }
  const ed = $('div', 'editor'), ebar = $('div', 'ebar'); ebar.append($('span', 'lights'), tabs); ed.append(ebar, code); // one editor window: title bar with the language tabs, then the code
  // An interactive lesson (l.play) lets the learner type a row and a target; the steps and code are recomputed from them.
  const ctl = $('form', 'try'), tarr = $('input', 'tarr'), ttgt = $('input', 'ttgt'), tbad = $('p', 'tbad'), rnd = $('button', 'btn', t('tryRandom')), play = $('button', 'btn primary', t('tryPlay'));
  if (l.play) say.classList.add('sr'), note.classList.add('sr'); // the picture explains itself here; screen readers still get the text
  const parts = [head, ...(l.play ? [ctl] : []), say, nav, ed, note];
  let shown = [[], 0]; // the row and target on screen: the shortcut buttons below build on them
  const run = (arr, target) => { if (l.sorted) arr = [...arr].sort((a, b) => a - b); shown = [arr, target]; Object.assign(l, l.play(arr, target)); step = 0; prev = null; tarr.value = arr.join(', '); ttgt.value = target; tbad.textContent = ''; stop(); paint(); };
  const stop = () => { clearInterval(heroTimer); play.textContent = t('tryPlay'); };
  if (l.play) {
    tbad.setAttribute('role', 'alert'); rnd.type = play.type = 'button';
    const lab = (k, i) => { const b = $('label', '', t(k)); b.append(i); return b; };
    const chip = (k, pick) => { const b = $('button', 'btn chip-btn', t(k)); b.type = 'button'; b.onclick = () => run(shown[0], pick(shown[0])); return b; };
    const none = a => { let x = 1; while (a.includes(x)) x++; return x; };
    const cases = $('div', 'tcases'); cases.append($('span', '', t('tryCases')), chip('tryFirst', a => a[0]), chip('tryLast', a => a.at(-1)), chip('tryNone', none));
    ctl.append(lab('tryRow', tarr), lab('tryTarget', ttgt), rnd, play, cases, tbad);
    ctl.onsubmit = e => { // Enter or leaving a field: validate, then restart with the new row
      e?.preventDefault();
      const arr = tarr.value.replace(/,\s*$/, '').split(',').map(x => x.trim()), target = ttgt.value.trim();
      const num = x => /^\d{1,3}$/.test(x);
      const bad = arr.find(x => !num(x)); // an empty piece (a stray comma) shows as ""
      const msg = bad !== undefined ? t('tryNaN', { x: bad || '?' }) : arr.length < 2 ? t('tryFew') : arr.length > 8 ? t('tryMany', { n: arr.length, k: arr.length - 8 }) : '';
      if (msg) return void (tbad.textContent = msg);
      if (!num(target)) return void (tbad.textContent = t('tryBadTarget'));
      const nums = arr.map(Number); run(nums, +target);
      if (l.sorted && nums.some((v, i) => v > (nums[i + 1] ?? Infinity))) tbad.textContent = t('trySorted'); // run() sorted them
    };
    rnd.onclick = () => { const arr = Array.from({ length: 5 }, () => 1 + Math.floor(Math.random() * 30)); run(arr, Math.random() < .7 ? arr[Math.floor(Math.random() * 5)] : 31); };
    play.onclick = () => { // one step every 1.2 s; reuses heroTimer, which the router clears when you leave
      if (play.textContent === t('tryPause')) return stop();
      if (step === l.steps.length - 1) { step = 0; prev = null; paint(); }
      play.textContent = t('tryPause');
      heroTimer = setInterval(() => { if (step < l.steps.length - 1) { step++; paint(); } else stop(); }, 1200);
    };
    let wait; // typing re-runs 0.6 s after the last key; leaving the field or Enter runs at once
    ctl.oninput = () => { clearTimeout(wait); wait = setTimeout(() => ctl.isConnected && ctl.onsubmit(), 600); };
    ctl.onchange = () => { clearTimeout(wait); ctl.onsubmit(); };
  }
  panel.append(...parts);
  main.replaceChildren(stage, panel);

  // Only the code changes when the language does; `still` skips the highlight flash so nothing else blinks.
  let asking = false; // during the quiz the code stays up, with no line highlighted
  function showCode(still) {
    code.classList.toggle('still', !!still);
    code.replaceChildren(...l.code[lang].map((t, i) => { const d = $('div', `ln${!asking && i === l.steps[step].line ? ' on' : ''}`); d.append($('i', '', i + 1), t); return d; }));
    [...tabs.children].forEach((b, i) => b.classList.toggle('on', Object.keys(LANGS)[i] === lang));
  }
  function paint() {
    asking = false;
    const s = l.steps[step];
    const fr = s.frame, d = l.topic.diagram, filled = fr.cells.filter(v => v != null);
    // screen readers get the names and the connections too, not only the values
    const pairs = d === 'list' ? fr.links ?? fr.cells.slice(1).map((_, i) => [i, i + 1]) : d === 'tree' ? fr.cells.slice(1).map((_, i) => [i >> 1, i + 1]) : d === 'graph' ? fr.edges : [];
    const items = [filled.length ? fr.cells.map((v, i) => (fr.names?.[i] ? `${fr.names[i]}: ` : '') + (v ?? t('empty'))).join(', ') : t('empty'),
      ...pairs.map(([a, b]) => `${fr.cells[a]} ${d === 'graph' ? '–' : '→'} ${fr.cells[b]}`)].join('; ');
    drawFrame(stage, l.topic, fr, prev, t({ stack: 'pile', queue: 'line', list: 'chain', tree: 'treeAria', graph: 'graphAria' }[d] ?? 'row', { n: filled.length, items })); prev = fr;
    say.textContent = tr(s.say); say.classList.remove('swap'); void say.offsetWidth; say.classList.add('swap');
    showCode();
    note.replaceChildren($('b', '', t('plain')), $('span', '', tr(l.notes?.[s.line])));
    note.classList.remove('swap'); void note.offsetWidth; note.classList.add('swap');
    const segs = $('div', 'segs');
    segs.append(...l.steps.map((_, i) => { const d = $('button', `seg${i === step ? ' on' : i < step ? ' past' : ''}`); d.ariaLabel = t('step', { n: i + 1 }); d.onclick = () => { step = i; paint(); }; return d; }));
    dots.replaceChildren($('span', 'steplabel', t('stepOf', { n: step + 1, m: l.steps.length })), segs);
    back.disabled = !step;
    panel.scrollTop = 0; // each step starts at the explanation
    const last = step === l.steps.length - 1, nxt = flat[flat.indexOf(l) + 1];
    next.textContent = last ? t(nxt ? 'finish' : 'finishLast') : t('next');
  }
  back.onclick = () => { if (step) { step--; paint(); } };
  function showDone() {
    store.markDone(l.id); drawSide();
    const nxt = flat[flat.indexOf(l) + 1], card = $('div', 'done-card'), row = $('div', 'row');
    const go = $('a', 'btn primary', nxt ? t('nextLesson', { title: tr(nxt.title) }) : t('allLessons')); go.href = nxt ? `#/${nxt.id}` : '#/';
    const again = $('button', 'btn', t('again')); again.onclick = () => { step = 0; prev = null; panel.replaceChildren(...parts); paint(); };
    row.append(go, again);
    card.setAttribute('role', 'status');
    card.append($('span', 'tick', '✓'), $('h2', '', t('nice')), $('p', '', t(nxt ? 'doneMore' : 'doneAll', { title: tr(l.title) })), row);
    panel.replaceChildren(head, card); panel.scrollTop = 0; go.focus();
  }
  // one question after the last step: a wrong pick is disabled so the learner tries another; "Skip" is always there
  function showQuiz() {
    const q = l.quiz; if (!q) return showDone();
    const card = $('div', 'done-card quiz'), opts = $('div', 'opts'), msg = $('p', 'qmsg'), row = $('div', 'row');
    msg.setAttribute('aria-live', 'polite');
    const skip = $('button', 'btn', t('skip')); skip.onclick = showDone; row.append(skip);
    q.options.map((o, k) => [o, k]).sort(() => Math.random() - .5).forEach(([o, k]) => { // shuffled, so position gives nothing away
      const b = $('button', 'opt', tr(o));
      b.onclick = () => {
        if (k !== q.answer) { b.disabled = true; b.classList.add('wrong'); msg.textContent = t('wrong'); return; }
        opts.querySelectorAll('button').forEach(x => { x.disabled = true; }); b.classList.add('right');
        msg.textContent = `${t('right')} ${tr(q.why)}`; msg.className = 'qmsg good';
        const go = $('button', 'btn primary', t('go')); go.onclick = showDone; row.replaceChildren(go); go.focus();
      };
      opts.append(b);
    });
    asking = true; showCode(true);
    card.append($('span', 'qlabel', t('quiz')), $('h2', '', tr(q.q)), ...(q.code ? [ed] : []), opts, msg, row);
    panel.replaceChildren(head, card); panel.scrollTop = 0; opts.firstChild.focus({ preventScroll: true }); // the question stays in view
  }
  next.onclick = () => {
    if (step < l.steps.length - 1) { step++; return paint(); }
    stop(); showQuiz();
  };
  if (l.play) run(...l.sample); else paint();
  drawSide();
  main.focus({ preventScroll: true });
}

// ---- router: #/  or  #/<topic>/<n> ----
function route() {
  toggleSide(false); clearInterval(heroTimer); main.scrollTop = 0;
  const id = location.hash.replace(/^#\//, ''), l = find(id), tp = topics.find(x => x.id === id);
  if (l) lesson(l); else if (tp) topicPage(tp); else if (!id) home(); else location.hash = '#/';
}
main.tabIndex = -1;
addEventListener('hashchange', route);
addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('open')) { toggleSide(false); return menu.focus(); }
  if (!cur || e.target.closest('input,select,textarea') || e.metaKey || e.ctrlKey) return;
  const btns = main.querySelectorAll('.nav .btn');
  if (e.key === 'ArrowRight') btns[1]?.click(); else if (e.key === 'ArrowLeft') btns[0]?.click();
});
route();

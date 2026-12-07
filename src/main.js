import './styles.css';
import { topics, flat, find } from './lessons/index.js';
import { drawArray } from './iso.js';
import { store } from './store.js';
import { t, tr, UI_LANGS, getUi, setUi } from './i18n.js';

const LANGS = { js: 'JavaScript', py: 'Python' };
const $ = (tag, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const app = document.getElementById('app');
let lang = store.get('lang', 'js'); if (!LANGS[lang]) lang = 'js';
let cur = null, step = 0;

// ---- shell (built once) ----
const side = $('nav', 'side'), main = $('main', 'main'), bar = $('header', 'bar'), scrim = $('div', 'scrim');
const menu = $('button', 'icon menu', '☰'), uiBox = $('div', 'langs');
uiBox.setAttribute('role', 'group');
for (const k in UI_LANGS) { const b = $('button', '', UI_LANGS[k]); b.dataset.k = k; b.onclick = () => { setUi(k); labels(); route(); }; uiBox.append(b); }
const brand = $('a', 'brand'); brand.href = '#/'; brand.append($('span', 'logo', '◆'), $('b', '', 'Algo Lab'));
const theme = $('button', 'icon');
bar.append(menu, brand, $('span', 'grow'), uiBox, theme);
app.append(bar, side, scrim, main);
const toggleSide = on => document.body.classList.toggle('open', on);
menu.onclick = () => toggleSide(); scrim.onclick = () => toggleSide(false);

const paintTheme = () => { const dark = document.documentElement.dataset.theme === 'dark'; theme.textContent = dark ? '☀' : '☾'; theme.ariaLabel = t(dark ? 'toLight' : 'toDark'); };
theme.onclick = () => { const name = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = name; store.set('theme', name); paintTheme(); };
// text that is not rebuilt on every route: labels and the active language button
function labels() {
  side.ariaLabel = menu.ariaLabel = t('lessons'); uiBox.ariaLabel = t('language'); paintTheme();
  [...uiBox.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.k === getUi()));
}
labels();

function drawSide() {
  const done = store.done();
  side.replaceChildren(...topics.map(tp => {
    const box = $('details'); box.open = true;
    const n = tp.lessons.filter((_, i) => done[`${tp.id}/${i + 1}`]).length;
    box.append($('summary', '', tr(tp.title)), $('span', 'count', `${n}/${tp.lessons.length}`));
    tp.lessons.forEach((l, i) => {
      const id = `${tp.id}/${i + 1}`, a = $('a', `item${cur?.id === id ? ' on' : ''}${done[id] ? ' done' : ''}`);
      a.href = `#/${id}`; a.append($('span', 'num', done[id] ? '✓' : i + 1), $('span', '', tr(l.title)));
      if (cur?.id === id) a.setAttribute('aria-current', 'page');
      box.append(a);
    });
    return box;
  }));
}

// ---- views ----
function home() {
  cur = null; document.title = 'Algo Lab';
  const col = $('div', 'col'), last = find(store.recent());
  col.append($('h1', '', t('title')), $('p', 'lead', t('lead', { n: flat.length })));
  const first = last ?? flat[0], go = $('a', 'btn primary', last ? t('cont', { title: tr(last.title) }) : t('start'));
  go.href = `#/${first.id}`; col.append(go);
  for (const tp of topics) {
    col.append($('h2', '', tr(tp.title)));
    const grid = $('div', 'cards'), done = store.done();
    tp.lessons.forEach((l, i) => {
      const id = `${tp.id}/${i + 1}`, c = $('a', `card${done[id] ? ' done' : ''}`); c.href = `#/${id}`;
      c.append($('span', 'num', done[id] ? '✓' : i + 1), $('b', '', tr(l.title)), $('span', 'muted', tr(l.summary)));
      grid.append(c);
    });
    col.append(grid);
  }
  main.replaceChildren(col); drawSide();
}

function lesson(l) {
  if (cur?.id !== l.id) step = 0;
  cur = l; store.visit(l.id); document.title = `${tr(l.title)} · Algo Lab`;
  let prev = null;
  const stage = $('section', 'stage'), panel = $('section', 'panel');
  const head = $('div', 'head'); head.append($('span', 'crumb', t('crumb', { topic: tr(l.topic.title), n: l.n, m: l.topic.lessons.length })), $('h1', '', tr(l.title)));
  const say = $('p', 'say'); say.setAttribute('aria-live', 'polite');
  const dots = $('div', 'dots'), code = $('pre', 'code'), tabs = $('div', 'tabs');
  const back = $('button', 'btn', t('back')), next = $('button', 'btn primary'), nav = $('div', 'nav');
  nav.append(back, dots, next);
  for (const k in LANGS) { const b = $('button', k === lang ? 'on' : '', LANGS[k]); b.onclick = () => { lang = k; store.set('lang', k); paint(); }; tabs.append(b); }
  const parts = [head, say, nav, tabs, code]; panel.append(...parts);
  main.replaceChildren(stage, panel);

  function paint() {
    const s = l.steps[step];
    const fr = s.frame, items = fr.cells.map(v => v ?? t('empty')).join(', ');
    drawArray(stage, { ...fr, label: fr.label && { ...fr.label, text: tr(fr.label.text) }, aria: t('row', { n: fr.cells.length, items }) }, prev); prev = fr;
    say.textContent = tr(s.say); say.classList.remove('swap'); void say.offsetWidth; say.classList.add('swap');
    code.replaceChildren(...l.code[lang].map((t, i) => { const d = $('div', `ln${i === s.line ? ' on' : ''}`); d.append($('i', '', i + 1), t); return d; }));
    dots.replaceChildren(...l.steps.map((_, i) => { const d = $('button', `dot${i === step ? ' on' : i < step ? ' past' : ''}`); d.ariaLabel = t('step', { n: i + 1 }); d.onclick = () => { step = i; paint(); }; return d; }));
    back.disabled = !step;
    const last = step === l.steps.length - 1, nxt = flat[flat.indexOf(l) + 1];
    next.textContent = last ? t(nxt ? 'finish' : 'finishLast') : t('next');
    [...tabs.children].forEach((b, i) => b.classList.toggle('on', Object.keys(LANGS)[i] === lang));
  }
  back.onclick = () => { if (step) { step--; paint(); } };
  next.onclick = () => {
    if (step < l.steps.length - 1) { step++; return paint(); }
    store.markDone(l.id); drawSide();
    const nxt = flat[flat.indexOf(l) + 1], card = $('div', 'done-card'), row = $('div', 'row');
    const go = $('a', 'btn primary', nxt ? t('nextLesson', { title: tr(nxt.title) }) : t('allLessons')); go.href = nxt ? `#/${nxt.id}` : '#/';
    const again = $('button', 'btn', t('again')); again.onclick = () => { step = 0; prev = null; panel.replaceChildren(...parts); paint(); };
    row.append(go, again);
    card.setAttribute('role', 'status');
    card.append($('span', 'tick', '✓'), $('h2', '', t('nice')), $('p', '', t(nxt ? 'doneMore' : 'doneAll', { title: tr(l.title) })), row);
    panel.replaceChildren(head, card); go.focus();
  };
  paint(); drawSide();
  main.focus({ preventScroll: true });
}

// ---- router: #/  or  #/<topic>/<n> ----
function route() {
  toggleSide(false);
  const id = location.hash.replace(/^#\//, ''), l = find(id);
  if (l) lesson(l); else if (!id) home(); else location.hash = '#/';
}
main.tabIndex = -1;
addEventListener('hashchange', route);
addEventListener('keydown', e => {
  if (!cur || e.target.closest('input,select,textarea') || e.metaKey || e.ctrlKey) return;
  const btns = main.querySelectorAll('.nav .btn');
  if (e.key === 'ArrowRight') btns[1]?.click(); else if (e.key === 'ArrowLeft') btns[0]?.click();
});
route();

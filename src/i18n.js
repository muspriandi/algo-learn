// UI language: "en" or "id". Lesson text is written as T(en, id); interface text lives in UI below.
import { store } from './store.js';

export const UI_LANGS = { en: 'EN', id: 'ID' };
let ui = store.get('ui', null);
if (!UI_LANGS[ui]) ui = navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en';

export const getUi = () => ui;
export const setUi = l => { if (!UI_LANGS[l]) return; ui = l; store.set('ui', l); document.documentElement.lang = l; };
document.documentElement.lang = ui;

export const T = (en, id) => ({ en, id });
// tr: pick the current language from a T() pair (plain strings pass through).
export const tr = x => (typeof x === 'string' ? x : x?.[ui] ?? x?.en);

const UI = {
  lessons: T('Lessons', 'Pelajaran'),
  language: T('Language', 'Bahasa'),
  toDark: T('Switch to dark theme', 'Ganti ke tema gelap'),
  toLight: T('Switch to light theme', 'Ganti ke tema terang'),
  title: T('Learn to code, one small step at a time.', 'Belajar coding, selangkah demi selangkah.'),
  lead: T(
    'No experience needed. Each of the {n} lessons is short and friendly: read a sentence, watch the picture move, and see the matching line of code. Pick JavaScript or Python, whichever you like. There is nothing to install.',
    'Tanpa pengalaman pun tidak apa-apa. Setiap dari {n} pelajaran ini singkat dan ramah: baca satu kalimat, lihat gambarnya bergerak, dan lihat baris kode yang sesuai. Pilih JavaScript atau Python, terserah kamu. Tidak perlu menginstal apa pun.'),
  start: T('Start the first lesson', 'Mulai pelajaran pertama'),
  cont: T('Continue: {title}', 'Lanjutkan: {title}'),
  crumb: T('{topic} · {n} of {m}', '{topic} · {n} dari {m}'),
  back: T('← Back', '← Kembali'),
  next: T('Next →', 'Lanjut →'),
  finish: T('Finish →', 'Selesai →'),
  finishLast: T('Finish', 'Selesai'),
  step: T('Step {n}', 'Langkah {n}'),
  nice: T('Nice work!', 'Kerja bagus!'),
  doneMore: T('You finished “{title}”. Ready for the next one?', 'Kamu telah menyelesaikan “{title}”. Siap untuk yang berikutnya?'),
  doneAll: T('You finished “{title}”. That is every lesson so far.', 'Kamu telah menyelesaikan “{title}”. Itu semua pelajaran yang ada saat ini.'),
  nextLesson: T('Next: {title} →', 'Berikutnya: {title} →'),
  allLessons: T('Back to all lessons', 'Kembali ke semua pelajaran'),
  again: T('Watch again', 'Tonton lagi'),
  row: T('Row of {n} boxes: {items}', 'Barisan berisi {n} kotak: {items}'),
  empty: T('empty', 'kosong'),
};

// t: interface text with {placeholders}.
export const t = (key, vars = {}) => tr(UI[key]).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

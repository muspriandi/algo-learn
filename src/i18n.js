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
  plain: T('In plain words', 'Dalam kata sederhana'),
  front: T('front', 'depan'),
  back2: T('back', 'belakang'),
  line: T('Line of {n} items, front first: {items}', 'Antrean berisi {n} benda, dari depan: {items}'),
  head: T('head', 'head'),
  end: T('end', 'akhir'),
  chain: T('Chain of {n} boxes, starting at the head: {items}', 'Rantai berisi {n} kotak, mulai dari head: {items}'),
  treeAria: T('Tree of {n} circles, top first: {items}', 'Pohon berisi {n} lingkaran, dari atas: {items}'),
  graphAria: T('Graph of {n} dots joined by lines: {items}', 'Graph berisi {n} titik yang dihubungkan garis: {items}'),
  colour: T('Colour', 'Warna'),
  top: T('top', 'atas'),
  emptyPile: T('empty pile', 'tumpukan kosong'),
  topics: T('Topics', 'Topik'),
  lessonsN: T('{n} lessons', '{n} pelajaran'),
  lessonsH: T('Lessons', 'Pelajaran'),
  open: T('Open', 'Buka'),
  stepOf: T('Step {n} of {m}', 'Langkah {n} dari {m}'),
  quiz: T('Quick question', 'Pertanyaan singkat'),
  wrong: T('Not quite. Try another one.', 'Belum tepat. Coba yang lain.'),
  right: T('Yes!', 'Benar!'),
  skip: T('Skip', 'Lewati'),
  go: T('Continue →', 'Lanjut →'),
  min: T('{n} min', '{n} mnt'),
  startHere: T('Start here', 'Mulai di sini'),
  nextUp: T('Next up', 'Berikutnya'),
  doneOf: T('{n} of {m} done', '{n} dari {m} selesai'),
  pile: T('Pile of {n} items, bottom to top: {items}', 'Tumpukan berisi {n} benda, dari bawah ke atas: {items}'),
  tryRow: T('numbers', 'numbers'),
  tryTarget: T('target', 'target'),
  tryRandom: T('Random', 'Acak'),
  trySorted: T('Binary search needs the row in order, so it was sorted from smallest to largest.', 'Binary search butuh barisan yang berurutan, jadi diurutkan dari yang terkecil ke terbesar.'),
  tryCases: T('Try:', 'Coba:'),
  tryFirst: T('First box', 'Kotak pertama'),
  tryLast: T('Last box', 'Kotak terakhir'),
  tryNone: T('Not there', 'Tidak ada'),
  tryPlay: T('▶ Play', '▶ Putar'),
  tryPause: T('❚❚ Pause', '❚❚ Jeda'),
  tryFew: T('numbers needs at least 2 numbers, with a comma between each, like 7, 3, 9.', 'numbers butuh minimal 2 angka, dengan koma di antaranya, seperti 7, 3, 9.'),
  tryMany: T('numbers can hold at most 8 numbers, but you typed {n}. Remove {k}.', 'numbers maksimal berisi 8 angka, tapi kamu mengetik {n}. Hapus {k}.'),
  tryNaN: T('"{x}" is not a number from 0 to 999. numbers only takes numbers, like 7, 3, 9.', '"{x}" bukan angka dari 0 sampai 999. numbers hanya menerima angka, seperti 7, 3, 9.'),
  tryBadTarget: T('target must be one whole number from 0 to 999.', 'target harus satu bilangan bulat dari 0 sampai 999.'),
  boxN: T('box {n}', 'kotak {n}'),
};

// t: interface text with {placeholders}.
export const t = (key, vars = {}) => tr(UI[key]).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

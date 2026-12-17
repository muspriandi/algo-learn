import { T } from '../i18n.js';
import { algorithm } from './categories.js';
import { g } from './linearsearch.js';

// Same format as linearsearch.js. search() runs binary search and records a frame per code line.
// `seen` = boxes thrown away (outside low..high), `hi` = the middle box, `vars` = low, high and foundAt.
const SORTED = [2, 5, 8, 12, 16, 23, 38, 56];
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const search = (arr, target) => {
  const n = arr.length; let low = 0, high = n - 1, foundAt = -1, k = 0;
  const f = (hi, label, found, vars) => ({
    cells: arr, hi, seen: [...arr.keys()].filter(i => i < low || i > high), found, label,
    rows: 4, vars: vars ?? `low: ${low}\nhigh: ${high}\nfoundAt: ${foundAt}`, count: T(`checks: ${k}`, `pengecekan: ${k}`),
  });
  const pill = (i, text) => ({ i, text: T(text, text) });
  const steps = [
    S(`We have ${n} boxes in order, smallest first, and we want ${target}. Instead of starting at the first box, look at the middle one. Each answer lets us throw away half the row. This only works because the row is sorted.`, `Kita punya ${n} kotak yang berurutan, dari yang terkecil, dan mencari ${target}. Alih-alih mulai dari kotak pertama, lihat kotak tengah. Tiap jawaban membuang separuh barisan. Ini hanya berhasil karena barisannya sudah terurut.`, 1, { ...f([], undefined, undefined, ''), vars: undefined }),
    S('low is the first box we still need to search. At the start that is box 0.', 'low adalah kotak pertama yang masih perlu dicari. Di awal itu kotak 0.', 2, f([], pill(0, 'low'), undefined, 'low: 0')),
    S(`high is the last box we still need to search: box ${n - 1}.`, `high adalah kotak terakhir yang masih perlu dicari: kotak ${n - 1}.`, 3, f([], pill(n - 1, 'high'), undefined, `low: 0\nhigh: ${n - 1}`)),
    S('foundAt will hold the answer. As before, -1 means "not found yet".', 'foundAt akan menyimpan jawabannya. Seperti tadi, -1 artinya "belum ketemu".', 4, f([])),
    S('Keep going while some boxes are left (low is not past high) and we have not found it.', 'Lanjutkan selama masih ada kotak tersisa (low belum melewati high) dan belum ketemu.', 5, f([])),
  ];
  while (low <= high && foundAt === -1) {
    const mid = (low + high) >> 1, v = arr[mid], hit = v === target;
    steps.push(S(`The middle of what is left is box ${mid}, which holds ${v}.`, `Tengah dari yang tersisa adalah kotak ${mid}, berisi ${v}.`, 6, f([mid], pill(mid, `mid = ${mid}`))));
    k++;
    steps.push(S(`Is ${v} equal to ${target}? ${hit ? 'Yes!' : 'No.'}`, `Apakah ${v} sama dengan ${target}? ${hit ? 'Ya!' : 'Bukan.'}`, 7, f([mid], pill(mid, `${v} ${hit ? '=' : '≠'} ${target}`), hit ? mid : undefined)));
    if (hit) { foundAt = mid; steps.push(S(`Found it: remember box ${mid} in foundAt.`, `Ketemu: ingat kotak ${mid} di foundAt.`, 8, f([mid], pill(mid, `foundAt = ${mid}`), mid))); }
    else if (v < target) {
      low = mid + 1;
      steps.push(S(`${v} is smaller than ${target}, so ${target} can only be to the right. Throw away box ${mid} and everything left of it: low becomes ${low}.`, `${v} lebih kecil dari ${target}, jadi ${target} hanya bisa ada di kanan. Buang kotak ${mid} dan semua di kirinya: low menjadi ${low}.`, 10, f([], low < n ? pill(low, 'low') : undefined)));
    } else {
      high = mid - 1;
      steps.push(S(`${v} is bigger than ${target}, so ${target} can only be to the left. Throw away box ${mid} and everything right of it: high becomes ${high}.`, `${v} lebih besar dari ${target}, jadi ${target} hanya bisa ada di kiri. Buang kotak ${mid} dan semua di kanannya: high menjadi ${high}.`, 12, f([], high >= 0 ? pill(high, 'high') : undefined)));
    }
  }
  steps.push(foundAt >= 0
    ? S('foundAt is not -1 any more, so the loop stops.', 'foundAt sudah bukan -1, jadi loop berhenti.', 5, f([foundAt], undefined, foundAt))
    : S(`low (${low}) is now past high (${high}): no boxes are left to search, so ${target} is not in the row.`, `low (${low}) sudah melewati high (${high}): tidak ada kotak tersisa, jadi ${target} tidak ada di barisan.`, 5, f([], pill(Math.min(Math.max(low, 0), n - 1), 'not found'))));
  steps.push(S(`Print foundAt: ${foundAt >= 0 ? `it shows ${foundAt}, the box where ${target} lives.` : 'it is still -1, so the answer is "not in the row".'}`, `Cetak foundAt: ${foundAt >= 0 ? `hasilnya ${foundAt}, kotak tempat ${target} berada.` : 'isinya masih -1, jadi jawabannya "tidak ada di barisan".'}`, 15, f(foundAt >= 0 ? [foundAt] : [], undefined, foundAt >= 0 ? foundAt : undefined)));
  const row = arr.join(', ');
  return { steps, code: {
    js: [`const numbers = [${row}];`, `const target = ${target};`, 'let low = 0;', 'let high = numbers.length - 1;', 'let foundAt = -1;', 'while (low <= high && foundAt === -1) {', '  const mid = Math.floor((low + high) / 2);', '  if (numbers[mid] === target) {', '    foundAt = mid;', '  } else if (numbers[mid] < target) {', '    low = mid + 1;', '  } else {', '    high = mid - 1;', '  }', '}', 'console.log(foundAt);'],
    py: [`numbers = [${row}]`, `target = ${target}`, 'low = 0', 'high = len(numbers) - 1', 'found_at = -1', 'while low <= high and found_at == -1:', '    mid = (low + high) // 2', '    if numbers[mid] == target:', '        found_at = mid', '    elif numbers[mid] < target:', '        low = mid + 1', '    else:', '        high = mid - 1', '', '', 'print(found_at)'],
  } };
};

const notes = [
  T('A row of boxes, sorted from smallest to largest. Binary search only works on a sorted row.', 'Sebaris kotak, terurut dari yang terkecil. Binary search hanya bisa dipakai pada barisan yang sudah terurut.'),
  T('The number we are looking for.', 'Angka yang sedang kita cari.'),
  T('low: the first box still in play.', 'low: kotak pertama yang masih dicari.'),
  T('high: the last box still in play.', 'high: kotak terakhir yang masih dicari.'),
  T('Remembers where we found the target (found_at in Python). -1 means "not found yet".', 'Mengingat di mana angka ditemukan (found_at di Python). -1 artinya "belum ketemu".'),
  T('Repeat while some boxes are left and the target is not found yet.', 'Ulangi selama masih ada kotak tersisa dan angka belum ketemu.'),
  T('The middle box of what is left, rounded down to a whole box number (Math.floor in JavaScript, // in Python).', 'Kotak tengah dari yang tersisa, dibulatkan ke bawah jadi nomor kotak utuh (Math.floor di JavaScript, // di Python).'),
  T('Is the middle box the one we want?', 'Apakah kotak tengah adalah yang kita cari?'),
  T('Yes: remember its box number.', 'Ya: ingat nomor kotaknya.'),
  T('No, but the middle value is smaller than the target, so the target can only be to the right.', 'Bukan, tapi nilai tengah lebih kecil dari angka yang dicari, jadi angka itu hanya bisa ada di kanan.'),
  T('Throw away the middle and everything to its left.', 'Buang kotak tengah dan semua di sebelah kirinya.'),
  T('Otherwise the middle value is bigger, so the target can only be to the left.', 'Selain itu nilai tengah lebih besar, jadi angka itu hanya bisa ada di kiri.'),
  T('Throw away the middle and everything to its right.', 'Buang kotak tengah dan semua di sebelah kanannya.'),
  T('Closes the if.', 'Menutup if.'),
  T('The end of the loop body: back to the check at the top.', 'Akhir isi loop: kembali ke pengecekan di atas.'),
  T('Shows foundAt: the box number of the match, or -1 if there was none.', 'Menampilkan foundAt: nomor kotak yang cocok, atau -1 kalau tidak ada.'),
];

const pill = (i, en, id) => [i, en, id];
const all = [...SORTED.keys()], drop = (...keep) => all.filter(i => !keep.includes(i));
const cost = [
  S('Every check throws away half of what is left. Start with 8 boxes: check the middle, and 4 are gone after one check.', 'Setiap pengecekan membuang separuh yang tersisa. Mulai dari 8 kotak: periksa tengahnya, dan 4 kotak langsung hilang setelah satu pengecekan.', 6, g(SORTED, [0, 1, 2, 3], [4, 5, 6, 7], undefined, 1, pill(3, '4 left', 'sisa 4'))),
  S('Check the middle of the 4 that remain, and 2 are left after two checks.', 'Periksa tengah dari 4 kotak yang tersisa, dan sisa 2 setelah dua pengecekan.', 6, g(SORTED, [2, 3], [0, 1, 4, 5, 6, 7], undefined, 2, pill(2, '2 left', 'sisa 2'))),
  S('One more check and a single box is left: at most 4 checks for 8 boxes. Linear search could need all 8.', 'Satu pengecekan lagi dan tinggal satu kotak: paling banyak 4 pengecekan untuk 8 kotak. Linear search bisa butuh 8.', 6, g(SORTED, [2], drop(2, 3), undefined, 3, pill(2, '1 left', 'sisa 1'))),
  S('Double the row to 16 boxes and it costs only one more check. Linear search would need twice as many.', 'Gandakan barisan jadi 16 kotak dan harganya hanya satu pengecekan lagi. Linear search butuh dua kali lipat.', 6, g([...SORTED, 61, 70, 77, 81, 90, 95, 98, 99], [0, 1, 2, 3, 4, 5, 6, 7], [8, 9, 10, 11, 12, 13, 14, 15], undefined, 1, pill(7, '8 left', 'sisa 8'))),
  S('With 1,000 boxes it is about 10 checks, where linear search needs up to 1,000. With a million boxes it is about 20.', 'Dengan 1.000 kotak butuh sekitar 10 pengecekan, sedangkan linear search sampai 1.000. Dengan sejuta kotak sekitar 20.', 6, g(SORTED, [], [], undefined, 0)),
  S('The catch: the row must already be sorted, and sorting costs work. Binary search pays off when you search the same sorted row many times.', 'Syaratnya: barisan harus sudah terurut, dan mengurutkan butuh kerja. Binary search terasa manfaatnya saat kamu mencari berkali-kali di barisan terurut yang sama.', 0, g(SORTED, [], [], undefined, 0)),
];

export const binarysearch = {
  category: algorithm, id: 'binarysearch', title: T('Binary Search', 'Binary Search'),
  preview: { cells: SORTED, hi: [5], seen: [0, 1, 2, 3], found: 5 },
  blurb: T('Find a value in a sorted row by halving it again and again.', 'Temukan nilai di barisan terurut dengan membaginya dua berulang kali.'),
  lessons: [
    {
      title: T('Halve the search', 'Bagi dua pencariannya'), summary: T('Look in the middle, throw away half.', 'Lihat bagian tengah, buang separuhnya.'),
      ...search(SORTED, 23), notes,
      quiz: { q: T('The middle value is smaller than the target. What gets thrown away?', 'Nilai tengah lebih kecil dari angka yang dicari. Bagian mana yang dibuang?'), options: [T('The middle and everything left of it', 'Kotak tengah dan semua di kirinya'), T('The middle and everything right of it', 'Kotak tengah dan semua di kanannya'), T('Nothing', 'Tidak ada')], answer: 0, why: T('The row is sorted, so every box to the left holds something even smaller. The target cannot be there.', 'Barisannya terurut, jadi semua kotak di kiri berisi nilai yang lebih kecil lagi. Angkanya tidak mungkin ada di sana.') },
    },
    {
      title: T('How many checks?', 'Berapa pengecekan?'), summary: T('Why halving is so fast.', 'Kenapa membagi dua itu sangat cepat.'),
      ...search(SORTED, 23), steps: cost, notes,
      quiz: { q: T('A sorted row has 1,000 boxes. About how many checks does binary search need at most?', 'Barisan terurut berisi 1.000 kotak. Sekitar berapa pengecekan paling banyak yang dibutuhkan binary search?'), options: ['10', '500', '1,000'], answer: 0, why: T('Each check halves the row: 1,000 → 500 → 250 → … → 1 takes about 10 halvings.', 'Tiap pengecekan membagi dua barisan: 1.000 → 500 → 250 → … → 1 butuh sekitar 10 kali pembagian.') },
    },
    {
      title: T('Try it yourself', 'Coba sendiri'), summary: T('Type a row and a target, then watch the halving.', 'Ketik barisan dan angka incaran, lalu lihat pembagiannya.'),
      ...search(SORTED, 23), notes, play: search, sample: [SORTED, 23], sorted: true,
      quiz: { q: T('Why does binary search need the row to be sorted?', 'Kenapa binary search butuh barisan yang terurut?'), options: [T('One check tells us which half to throw away', 'Satu pengecekan memberi tahu separuh mana yang dibuang'), T('So the numbers print nicely', 'Supaya angkanya tercetak rapi'), T('So the loop runs faster', 'Supaya loop berjalan lebih cepat')], answer: 0, why: T('Only in a sorted row can "too small" mean "everything to the left is too small as well".', 'Hanya di barisan terurut "terlalu kecil" berarti "semua di kirinya juga terlalu kecil".') },
    },
  ],
};

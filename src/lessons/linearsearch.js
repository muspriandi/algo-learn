import { T } from '../i18n.js';
import { algorithm } from './categories.js';

// Same lesson format as arrays.js, but the steps are computed by search(): run the algorithm, record a frame per line.
// A frame also carries `seen` (boxes already checked), `found` (the match) and `count` (checks so far).
// A lesson with `play` is interactive: main.js calls play(arr, target) for the learner's own row and target.
const SAMPLE = [7, 3, 9, 4];
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const search = (arr, target) => {
  const n = arr.length, at = arr.indexOf(target);
  let fa = -1; // value of foundAt on screen: -1 until the match is remembered
  const f = (hi, seen, count, label, found) => ({ cells: arr, hi, seen, found, vars: `foundAt: ${fa}`, count: T(`checks: ${count}`, `pengecekan: ${count}`), label });
  const lab = (en, id) => ({ i: 0, text: T(en, id) });
  const steps = [
    S(`We have ${n} boxes and we want ${target}. Linear search checks the boxes one at a time, starting with the first.`, `Kita punya ${n} kotak dan mencari ${target}. Linear search memeriksa kotak satu per satu, mulai dari yang pertama.`, 1, { ...f([], [], 0), vars: undefined }), // foundAt does not exist yet
    S('We also make a box called foundAt to remember where we find it. It starts at -1, which means "not found yet", because no box has that number.', 'Kita juga membuat kotak bernama foundAt untuk mengingat di mana angkanya ditemukan. Isinya mulai dari -1, artinya "belum ketemu", karena tidak ada kotak bernomor itu.', 2, f([], [], 0)),
  ];
  const last = at < 0 ? n - 1 : at, all = [...arr.keys()];
  for (let i = 0; i <= last; i++) {
    const seen = all.slice(0, i), hit = i === at, label = { i, text: T(`i = ${i}`, `i = ${i}`) };
    steps.push(S(i ? `Nothing yet, so move on to box ${i}.` : 'Start with box 0.', i ? `Belum ketemu, lanjut ke kotak ${i}.` : 'Mulai dari kotak 0.', 3, { ...f([i], seen, i), label }));
    steps.push(S(`Is ${arr[i]} equal to ${target}? ${hit ? 'Yes!' : 'No, keep going.'}`, `Apakah ${arr[i]} sama dengan ${target}? ${hit ? 'Ya!' : 'Bukan, lanjut.'}`, 4,
      f([i], seen, i + 1, { i, text: T(`${arr[i]} ${hit ? '=' : '≠'} ${target}`, `${arr[i]} ${hit ? '=' : '≠'} ${target}`) }, hit ? i : undefined)));
  }
  if (at >= 0) {
    const seen = all.slice(0, at), left = n - at - 1;
    fa = at; // from the line that remembers the match onward
    // (the frame below is built after this)
    steps.push(S(`Found it: ${target} is in box ${at}. Remember that in foundAt.`, `Ketemu: ${target} ada di kotak ${at}. Ingat itu di foundAt.`, 5, f([at], seen, at + 1, { i: at, text: T(`foundAt = ${at}`, `foundAt = ${at}`) }, at)));
    steps.push(S(`break stops the loop. ${left ? `The ${left} box${left > 1 ? 'es' : ''} after it are never checked.` : 'It was the last box anyway.'}`, `break menghentikan loop. ${left ? `${left} kotak sesudahnya tidak pernah diperiksa.` : 'Memang sudah kotak terakhir.'}`, 6, f([at], seen, at + 1, undefined, at)));
    steps.push(S(`Print foundAt: it shows ${at}, the box where ${target} lives.`, `Cetak foundAt: hasilnya ${at}, kotak tempat ${target} berada.`, 9, f([at], seen, at + 1, { i: at, text: T(`prints ${at}`, `tercetak ${at}`) }, at)));
  } else {
    steps.push(S(`We ran past the last box and ${target} never showed up. All ${n} boxes were checked.`, `Kita sudah melewati kotak terakhir dan ${target} tidak pernah muncul. Semua ${n} kotak diperiksa.`, 8, f([], all, n, lab('not found', 'tidak ada'))));
    steps.push(S('Print foundAt: it is still -1, so the answer is "not in the row".', 'Cetak foundAt: isinya masih -1, jadi jawabannya "tidak ada di barisan".', 9, f([], all, n, lab('prints -1', 'tercetak -1'))));
  }
  const row = arr.join(', ');
  return { steps, code: {
    js: [`const numbers = [${row}];`, `const target = ${target};`, 'let foundAt = -1;', 'for (let i = 0; i < numbers.length; i++) {', '  if (numbers[i] === target) {', '    foundAt = i;', '    break;', '  }', '}', 'console.log(foundAt);'],
    py: [`numbers = [${row}]`, `target = ${target}`, 'found_at = -1', 'for i in range(len(numbers)):', '    if numbers[i] == target:', '        found_at = i', '        break', '', '', 'print(found_at)'],
  } };
};

const notes = [
  T('Makes a row of boxes called numbers.', 'Membuat sebaris kotak bernama numbers.'),
  T('The number we are looking for.', 'Angka yang sedang kita cari.'),
  T('A box (found_at in Python) that remembers where we found the target. -1 means "not found yet"; it is safe because no box is numbered -1.', 'Kotak (found_at di Python) untuk mengingat di mana angka itu ditemukan. -1 artinya "belum ketemu"; aman karena tidak ada kotak bernomor -1.'),
  T('Visits the boxes in order: i is 0, then 1, then 2, and so on until the last box.', 'Mengunjungi kotak berurutan: i bernilai 0, lalu 1, lalu 2, dan seterusnya sampai kotak terakhir.'),
  T('Compares the value in box i with the target. In JavaScript === means "is equal to"; Python uses ==.', 'Membandingkan isi kotak i dengan angka yang dicari. Di JavaScript === artinya "sama dengan"; Python memakai ==.'),
  T('Remembers this box number in foundAt (found_at in Python).', 'Mengingat nomor kotak ini di foundAt (found_at di Python).'),
  T('Leaves the loop. There is no need to look at the rest.', 'Keluar dari loop. Sisanya tidak perlu diperiksa lagi.'),
  T('Closes the if.', 'Menutup if.'),
  T('The end of the loop. If we get here without a break, every box was checked and nothing matched.', 'Akhir loop. Kalau sampai di sini tanpa break, semua kotak sudah diperiksa dan tidak ada yang cocok.'),
  T('Shows foundAt: the box number of the match, or -1 if there was none.', 'Menampilkan foundAt: nomor kotak yang cocok, atau -1 kalau tidak ada.'),
];

// Lesson 3 pictures: g(cells, hi, seen, found, checks, label) draws a finished or half-done search without running one.
export const g = (cells, hi, seen, found, k, label) => ({ cells, hi, seen, found, count: T(`checks: ${k}`, `pengecekan: ${k}`), label: label && { i: label[0], text: T(label[1], label[2]) } });
const ALL4 = [0, 1, 2, 3], R8 = [7, 3, 9, 4, 6, 1, 8, 2];
const cost = [
  S('How much work is a search? Count the checks. If the number is in the first box, we are lucky: one check and we stop.', 'Seberapa berat sebuah pencarian? Hitung pengecekannya. Kalau angkanya di kotak pertama, kita beruntung: satu pengecekan lalu berhenti.', 4, g(SAMPLE, [0], [], 0, 1, [0, '1 check', '1 pengecekan'])),
  S('If it is in the last box, we check every box before it: here that is 4 checks.', 'Kalau angkanya di kotak terakhir, kita periksa semua kotak sebelumnya: di sini 4 pengecekan.', 4, g(SAMPLE, [3], [0, 1, 2], 3, 4, [3, '4 checks', '4 pengecekan'])),
  S('If it is not there at all, we only find out after checking every box: 4 checks again.', 'Kalau angkanya sama sekali tidak ada, kita baru tahu setelah memeriksa semua kotak: lagi-lagi 4 pengecekan.', 8, g(SAMPLE, [], ALL4, undefined, 4, [3, 'not found', 'tidak ada'])),
  S('Now double the row to 8 boxes. The worst case doubles too: 8 checks.', 'Sekarang gandakan barisannya jadi 8 kotak. Kasus terburuknya ikut berlipat dua: 8 pengecekan.', 8, g(R8, [], [...R8.keys()], undefined, 8, [7, 'not found', 'tidak ada'])),
  S('So the work grows in step with the length of the row. That is simple and always works, which is why it is the first search to learn.', 'Jadi kerjanya bertambah sebanding dengan panjang barisan. Cara ini sederhana dan selalu berhasil, makanya jadi pencarian pertama yang dipelajari.', 3, g(R8, [], [], undefined, 0)),
];

export const linearsearch = {
  category: algorithm, id: 'linearsearch', title: T('Linear Search', 'Linear Search'),
  preview: { cells: SAMPLE, hi: [2], seen: [0, 1], found: 2 },
  blurb: T('Find a value by checking every box, one by one.', 'Temukan nilai dengan memeriksa tiap kotak, satu per satu.'),
  lessons: [
    {
      title: T('Check one by one', 'Periksa satu per satu'), summary: T('The simplest way to find something.', 'Cara paling sederhana untuk mencari sesuatu.'),
      ...search(SAMPLE, 9), notes,
      quiz: { q: T('Searching [7, 3, 9, 4] for 4: how many boxes does linear search check?', 'Mencari 4 di [7, 3, 9, 4]: berapa kotak yang diperiksa linear search?'), options: ['2', '3', '4'], answer: 2, why: T('The 4 is in the last box, so every box before it is checked first: 4 checks.', 'Angka 4 ada di kotak terakhir, jadi semua kotak sebelumnya diperiksa dulu: 4 pengecekan.') },
    },
    {
      title: T('How many checks?', 'Berapa pengecekan?'), summary: T('Best case, worst case, and a longer row.', 'Kasus terbaik, terburuk, dan barisan yang lebih panjang.'),
      ...search(SAMPLE, 4), steps: cost, notes,
      quiz: { q: T('A row grows from 100 to 200 boxes and the number is not in it. What happens to the checks?', 'Barisan bertambah dari 100 jadi 200 kotak dan angkanya tidak ada. Apa yang terjadi pada jumlah pengecekan?'), options: [T('About twice as many', 'Sekitar dua kali lipat'), T('The same', 'Tetap sama'), T('Four times as many', 'Empat kali lipat')], answer: 0, why: T('Every box is checked, and there are twice as many boxes. Work grows in step with the row.', 'Semua kotak diperiksa, dan jumlah kotaknya dua kali lipat. Kerjanya tumbuh sebanding dengan barisan.') },
    },
    {
      title: T('Try it yourself', 'Coba sendiri'), summary: T('Type your own row and target, then watch it run.', 'Ketik barisan dan angka incaranmu, lalu lihat jalannya.'),
      ...search(SAMPLE, 4), notes, play: search, sample: [SAMPLE, 4],
      quiz: { q: T('The number is not in the row at all. How many boxes does linear search check?', 'Angkanya sama sekali tidak ada di barisan. Berapa kotak yang diperiksa linear search?'), options: [T('All of them', 'Semuanya'), T('Only the first', 'Hanya yang pertama'), T('None', 'Tidak ada')], answer: 0, why: T('It cannot know the number is missing until it has looked in every box. That is why a longer row takes longer.', 'Ia baru tahu angkanya tidak ada setelah melihat semua kotak. Karena itu barisan yang lebih panjang butuh waktu lebih lama.') },
    },
  ],
};

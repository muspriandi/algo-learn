import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. Frames list the pile from the bottom up; `diagram: 'stack'` draws it as a pile.
const f = (cells, hi = [], label) => ({ cells, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const stacks = {
  category: dataStructure, id: 'stacks', diagram: 'stack', title: T('Stack', 'Stack'), preview: f([5, 8, 2]),
  blurb: T('A pile where you only touch the top.', 'Tumpukan yang hanya bisa disentuh bagian atasnya.'),
  lessons: [
    {
      title: T('Push and pop', 'Push dan pop'), summary: T('Add to the top, take from the top.', 'Tambah di atas, ambil dari atas.'),
      code: { js: ['const pile = [5, 8];', 'pile.push(2);', 'pile.pop();'], py: ['pile = [5, 8]', 'pile.append(2)', 'pile.pop()'] },
      notes: [
        T('Makes a pile with 5 at the bottom and 8 on top, and gives it the name pile.', 'Membuat tumpukan dengan 5 di bawah dan 8 di atas, lalu menamainya pile.'),
        T('Puts a 2 on top of the pile.', 'Menaruh angka 2 di atas tumpukan.'),
        T('Takes the top item off the pile and hands it to you. You get the 2.', 'Mengambil benda paling atas dari tumpukan dan memberikannya padamu. Kamu mendapat angka 2.'),
      ],
      quiz: { q: T('A pile holds 5, 8 and 2, with the 2 on top. You pop once. What do you get?', 'Tumpukan berisi 5, 8, dan 2, dengan 2 di atas. Kamu pop sekali. Apa yang kamu dapat?'), options: ['5', '8', '2'], answer: 2, why: T('Pop takes from the top, and the 2 was put on last: last in, first out.', 'Pop mengambil dari atas, dan angka 2 ditaruh paling akhir: yang terakhir masuk, pertama keluar.') },
      steps: [
        S('Think of a pile of plates in a kitchen. You put a new plate on the top, and you take one from the top. Programmers call this a stack.', 'Bayangkan tumpukan piring di dapur. Piring baru ditaruh di atas, dan piring diambil dari atas. Programmer menyebut ini stack.', 0, f([5, 8])),
        S('Putting something on the pile is called push. We push a 2, and it lands on top.', 'Menaruh sesuatu di tumpukan disebut push. Kita push angka 2, dan ia mendarat di atas.', 1, f([5, 8, 2], [2], lab(2, 'new on top', 'baru di atas'))),
        S('Only the top of the pile is within reach. The 5 at the bottom is stuck under everything else.', 'Hanya bagian paling atas tumpukan yang bisa dijangkau. Angka 5 di bawah tertimbun semuanya.', 1, f([5, 8, 2])),
        S('Taking something off is called pop. It always takes the top one, so we get the 2 back.', 'Mengambil sesuatu disebut pop. Ia selalu mengambil yang teratas, jadi kita mendapat angka 2.', 2, f([5, 8], [1], lab(1, '8 is on top now', '8 kini di atas'))),
        S('The last thing put on is the first thing taken off. Programmers call this last in, first out.', 'Benda yang terakhir ditaruh adalah yang pertama diambil. Programmer menyebutnya last in, first out.', 2, f([5, 8])),
        S('What if the pile is empty? There is nothing to pop: JavaScript gives undefined, and Python stops with an error.', 'Bagaimana bila tumpukan kosong? Tidak ada yang bisa di-pop: JavaScript memberi undefined, dan Python berhenti dengan error.', 2, f([])),
      ],
    },
    {
      title: T('Undo, a real use', 'Undo, contoh nyata'), summary: T('How "undo" remembers what you did.', 'Bagaimana "undo" mengingat apa yang kamu lakukan.'),
      code: { js: ['const typed = [];', 'typed.push("A");', 'typed.push("B");', 'typed.pop();'], py: ['typed = []', 'typed.append("A")', 'typed.append("B")', 'typed.pop()'] },
      notes: [T('Makes an empty pile to remember the letters you type.', 'Membuat tumpukan kosong untuk mengingat huruf yang kamu ketik.'), T('You type an A, so the pile remembers it.', 'Kamu mengetik A, jadi tumpukan mengingatnya.'), T('You type a B, so the pile remembers it on top of the A.', 'Kamu mengetik B, jadi tumpukan mengingatnya di atas A.'), T('Undo: takes the newest letter off the pile, which is the B.', 'Undo: mengambil huruf terbaru dari tumpukan, yaitu B.')],
      quiz: { q: T('You type A, then B, then C, and press undo once. What is undone?', 'Kamu mengetik A, lalu B, lalu C, dan menekan undo sekali. Apa yang dibatalkan?'), options: ['A', 'B', 'C'], answer: 2, why: T('Undo pops the top of the pile, and C was the last thing you did.', 'Undo melakukan pop pada bagian atas tumpukan, dan C adalah hal terakhir yang kamu lakukan.') },
      steps: [
        S('Every app with an undo button uses a stack. It keeps a pile of everything you did. At the start the pile is empty.', 'Setiap aplikasi dengan tombol undo memakai stack. Aplikasi menyimpan tumpukan dari semua yang kamu lakukan. Di awal tumpukannya kosong.', 0, f([])),
        S('You type an A. The app pushes it onto the pile.', 'Kamu mengetik A. Aplikasi mem-push-nya ke tumpukan.', 1, f(['A'], [0], lab(0, 'typed A', 'mengetik A'))),
        S('You type a B. It goes on top of the A. The newest action is always on top.', 'Kamu mengetik B. Ia ditaruh di atas A. Tindakan terbaru selalu di atas.', 2, f(['A', 'B'], [1], lab(1, 'newest', 'terbaru'))),
        S('You press undo. The app pops the top of the pile, and that is the B, the last thing you did. Now only the A is left.', 'Kamu menekan undo. Aplikasi melakukan pop pada bagian atas tumpukan, yaitu B, hal terakhir yang kamu lakukan. Sekarang tinggal A.', 3, f(['A'], [0], lab(0, 'A is on top now', 'A kini di atas'))),
        S('That is why undo steps backwards, newest first. Your browser\'s Back button works the same way.', 'Itu sebabnya undo mundur, dari yang terbaru. Tombol Back di browsermu bekerja dengan cara yang sama.', 3, f(['A'])),
      ],
    },
  ],
};

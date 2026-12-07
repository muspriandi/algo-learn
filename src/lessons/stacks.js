import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. Frames list the pile from the bottom up; `diagram: 'stack'` draws it as a pile.
const f = (cells, hi = [], label) => ({ cells, hi, label });
const P3 = [5, 8, 2];
const MAKE3 = T('Makes a pile with 5 at the bottom, then 8, then 2 on top, and names it pile.', 'Membuat tumpukan dengan 5 di bawah, lalu 8, lalu 2 di atas, dan menamainya pile.');

export const stacks = {
  category: dataStructure, id: 'stacks', diagram: 'stack', title: T('Stack', 'Stack'), preview: f(P3), blurb: T('A pile where you only touch the top.', 'Tumpukan yang hanya bisa disentuh bagian atasnya.'), lessons: [
    {
      title: T('A pile of plates', 'Tumpukan piring'), summary: T('Add things to the top, one at a time.', 'Tambahkan benda ke atas, satu per satu.'),
      code: { js: ['const pile = [5, 8];', 'pile.push(2);', 'pile.push(9);'], py: ['pile = [5, 8]', 'pile.append(2)', 'pile.append(9)'] },
      notes: [T('Makes a pile with 5 at the bottom and 8 on top, and gives it the name pile.', 'Membuat tumpukan dengan 5 di bawah dan 8 di atas, lalu menamainya pile.'), T('Puts a 2 on top of the pile.', 'Menaruh angka 2 di atas tumpukan.'), T('Puts a 9 on top of the pile, on top of the 2.', 'Menaruh angka 9 di atas tumpukan, tepat di atas angka 2.')],
      quiz: { q: T('A pile holds 5 and 8, with the 8 on top. You push a 2. Which one is on top now?', 'Tumpukan berisi 5 dan 8, dengan 8 di atas. Kamu push angka 2. Mana yang ada di atas sekarang?'), options: ['5', '8', '2'], answer: 2, why: T('The newest thing always goes on top.', 'Yang terbaru selalu ditaruh di atas.') },
      steps: [
        { say: T('Think of a pile of plates in a kitchen. You always put a new plate on the top, and you always take one from the top. Programmers call this a stack.',
                 'Bayangkan tumpukan piring di dapur. Piring baru selalu ditaruh di atas, dan piring selalu diambil dari atas. Programmer menyebut ini stack.'), line: 0, frame: f([5, 8]) },
        { say: T('Putting something on the pile is called push. We push a 2, and it lands on top of the 8.', 'Menaruh sesuatu di tumpukan disebut push. Kita push angka 2, dan ia mendarat di atas angka 8.'), line: 1, frame: f([5, 8, 2], [2], { i: 2, text: T('new on top', 'baru di atas') }) },
        { say: T('Push a 9, and it goes on top of the 2. The pile grows upward, one thing at a time.', 'Push angka 9, dan ia ditaruh di atas angka 2. Tumpukannya tumbuh ke atas, satu benda demi satu.'), line: 2, frame: f([5, 8, 2, 9], [3], { i: 3, text: T('newest', 'terbaru') }) },
        { say: T('Only the top of the pile is within reach. The 5 at the bottom is stuck under everything else. That one rule is what makes a stack a stack.', 'Hanya bagian paling atas tumpukan yang bisa dijangkau. Angka 5 di bawah tertimbun semuanya. Satu aturan itu yang membuatnya disebut stack.'), line: 2, frame: f([5, 8, 2, 9]) },
      ],
    },
    {
      title: T('Taking from the top', 'Mengambil dari atas'), summary: T('The last thing in is the first thing out.', 'Yang terakhir masuk adalah yang pertama keluar.'),
      code: { js: ['const pile = [5, 8, 2];', 'pile.pop();', 'pile.pop();'], py: ['pile = [5, 8, 2]', 'pile.pop()', 'pile.pop()'] },
      notes: [MAKE3, T('Takes the top item off the pile and hands it to you. You get the 2.', 'Mengambil benda paling atas dari tumpukan dan memberikannya padamu. Kamu mendapat angka 2.'), T('Takes the next top item off. Now you get the 8.', 'Mengambil benda teratas berikutnya. Sekarang kamu mendapat angka 8.')],
      quiz: { q: T('A pile holds 5, 8 and 2, with the 2 on top. You pop once. What do you get?', 'Tumpukan berisi 5, 8, dan 2, dengan 2 di atas. Kamu pop sekali. Apa yang kamu dapat?'), options: ['5', '8', '2'], answer: 2, why: T('Pop takes from the top, and the 2 was put on last: last in, first out.', 'Pop mengambil dari atas, dan angka 2 ditaruh paling akhir: yang terakhir masuk, pertama keluar.') },
      steps: [
        { say: T('Here is a pile with three things. The 2 was put on last, so it is on top.', 'Ini tumpukan dengan tiga benda. Angka 2 ditaruh paling akhir, jadi ia ada di atas.'), line: 0, frame: f(P3) },
        { say: T('Taking from the pile is called pop. It always takes the top one, so we get the 2 back.', 'Mengambil dari tumpukan disebut pop. Yang diambil selalu yang teratas, jadi kita mendapat angka 2.'), line: 1, frame: f([5, 8], [1], { i: 1, text: T('2 came off', '2 diambil') }) },
        { say: T('Pop again, and the 8 comes off. The things come out in the opposite order they went in: last in, first out.', 'Pop lagi, dan angka 8 terambil. Benda keluar dengan urutan terbalik dari masuknya: yang terakhir masuk, pertama keluar.'), line: 2, frame: f([5], [0], { i: 0, text: T('8 came off', '8 diambil') }) },
        { say: T('The 5 went in first, so it comes out last. Pop on an empty pile finds nothing: JavaScript answers undefined, and Python stops with an error.', 'Angka 5 masuk pertama, jadi keluar paling akhir. Pop pada tumpukan kosong tidak menemukan apa pun: JavaScript menjawab undefined, dan Python berhenti dengan error.'), line: 2, frame: f([]) },
      ],
    },
    {
      title: T('A quick peek', 'Mengintip sebentar'), summary: T('Look at the top without taking it.', 'Lihat bagian atas tanpa mengambilnya.'),
      code: { js: ['const pile = [5, 8, 2];', 'pile[pile.length - 1];', 'pile.length;'], py: ['pile = [5, 8, 2]', 'pile[-1]', 'len(pile)'] },
      notes: [MAKE3, T('Looks at the top item, the 2, but leaves it on the pile.', 'Melihat benda teratas, yaitu angka 2, tapi membiarkannya di tumpukan.'), T('Asks how many items are on the pile. The answer is 3.', 'Bertanya ada berapa benda di tumpukan. Jawabannya 3.')],
      quiz: { q: T('What does peeking at the top do to the pile?', 'Apa yang terjadi pada tumpukan saat kamu mengintip bagian atasnya?'), options: [T('Takes the top item off', 'Mengambil benda teratas'), T('Nothing, the pile stays the same', 'Tidak ada, tumpukan tetap sama'), T('Moves the top item to the bottom', 'Memindahkan benda teratas ke bawah')], answer: 1, why: T('Peeking only looks. Nothing is taken or moved.', 'Mengintip hanya melihat. Tidak ada yang diambil atau dipindah.') },
      steps: [
        { say: T('Sometimes you only want to know what is on top, without taking it.', 'Kadang kamu cuma ingin tahu apa yang ada di atas, tanpa mengambilnya.'), line: 0, frame: f(P3) },
        { say: T('Peeking looks at the top and puts nothing back, because nothing was taken. The pile stays exactly the same.', 'Mengintip hanya melihat bagian atas, tidak ada yang perlu dikembalikan karena tidak ada yang diambil. Tumpukannya tetap sama persis.'), line: 1, frame: f(P3, [2], { i: 2, text: T('looking at 2', 'melihat 2') }) },
        { say: T('You can also ask how big the pile is. Here there are 3 things.', 'Kamu juga bisa bertanya seberapa tinggi tumpukannya. Di sini ada 3 benda.'), line: 2, frame: f(P3, [0, 1, 2]) },
      ],
    },
    {
      title: T('Undo, a real use', 'Undo, contoh nyata'), summary: T('How "undo" remembers what you did.', 'Bagaimana "undo" mengingat apa yang kamu lakukan.'),
      code: { js: ['const typed = [];', 'typed.push("A");', 'typed.push("B");', 'typed.pop();'], py: ['typed = []', 'typed.append("A")', 'typed.append("B")', 'typed.pop()'] },
      notes: [T('Makes an empty pile to remember the letters you type.', 'Membuat tumpukan kosong untuk mengingat huruf yang kamu ketik.'), T('You type an A, so the pile remembers it.', 'Kamu mengetik A, jadi tumpukan mengingatnya.'), T('You type a B, so the pile remembers it on top of the A.', 'Kamu mengetik B, jadi tumpukan mengingatnya di atas A.'), T('Undo: takes the newest letter off the pile, which is the B.', 'Undo: mengambil huruf terbaru dari tumpukan, yaitu B.')],
      quiz: { q: T('You type A, then B, then C, and press undo once. What is undone?', 'Kamu mengetik A, lalu B, lalu C, dan menekan undo sekali. Apa yang dibatalkan?'), options: ['A', 'B', 'C'], answer: 2, why: T('Undo pops the top of the pile, and C was the last thing you did.', 'Undo melakukan pop pada bagian atas tumpukan, dan C adalah hal terakhir yang kamu lakukan.') },
      steps: [
        { say: T('Every app with an undo button uses this idea. We start with nothing typed.', 'Setiap aplikasi dengan tombol undo memakai ide ini. Kita mulai dari belum mengetik apa-apa.'), line: 0, frame: f([]) },
        { say: T('You type an A. The app pushes it onto a pile of things you did.', 'Kamu mengetik A. Aplikasi mem-push-nya ke tumpukan hal yang kamu lakukan.'), line: 1, frame: f(['A'], [0]) },
        { say: T('You type a B. It goes on top of the A.', 'Kamu mengetik B. Ia ditaruh di atas A.'), line: 2, frame: f(['A', 'B'], [1], { i: 1, text: T('newest', 'terbaru') }) },
        { say: T('You press undo. The app pops the top of the pile, and that is the B, the very last thing you did. Now only the A is left.', 'Kamu menekan undo. Aplikasi melakukan pop pada bagian atas tumpukan, yaitu B, hal terakhir yang kamu lakukan. Sekarang tinggal A.'), line: 3, frame: f(['A'], [0], { i: 0, text: T('B undone', 'B dibatalkan') }) },
        { say: T('Press undo again and the A goes too. That is why undo always steps backwards, newest first.', 'Tekan undo lagi dan A ikut hilang. Itu sebabnya undo selalu mundur selangkah demi selangkah, dari yang terbaru.'), line: 3, frame: f([]) },
      ],
    },
  ],
};

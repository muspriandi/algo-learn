import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. Frames list the pile from the bottom up; `diagram: 'stack'` draws it as a pile.
const f = (cells, hi = [], label) => ({ cells, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });
const P3 = [5, 8, 2];
const MAKE3 = T('Makes a pile with 5 at the bottom, then 8, then 2 on top, and names it pile.', 'Membuat tumpukan dengan 5 di bawah, lalu 8, lalu 2 di atas, dan menamainya pile.');

export const stacks = {
  category: dataStructure, id: 'stacks', diagram: 'stack', title: T('Stack', 'Stack'), preview: f(P3),
  blurb: T('A pile where you only touch the top.', 'Tumpukan yang hanya bisa disentuh bagian atasnya.'),
  lessons: [
    {
      title: T('Push and pop', 'Push dan pop'), summary: T('Add to the top, take from the top, last in first out.', 'Tambah di atas, ambil dari atas, yang terakhir masuk keluar duluan.'),
      code: { js: ['const pile = [5, 8];', 'pile.push(2);', 'pile.push(9);', 'pile.pop();', 'pile.pop();'], py: ['pile = [5, 8]', 'pile.append(2)', 'pile.append(9)', 'pile.pop()', 'pile.pop()'] },
      notes: [
        T('Makes a pile with 5 at the bottom and 8 on top, and gives it the name pile.', 'Membuat tumpukan dengan 5 di bawah dan 8 di atas, lalu menamainya pile.'),
        T('Puts a 2 on top of the pile.', 'Menaruh angka 2 di atas tumpukan.'),
        T('Puts a 9 on top of the pile, on top of the 2.', 'Menaruh angka 9 di atas tumpukan, tepat di atas angka 2.'),
        T('Takes the top item off the pile and hands it to you. You get the 9.', 'Mengambil benda paling atas dari tumpukan dan memberikannya padamu. Kamu mendapat angka 9.'),
        T('Takes the next top item off. Now you get the 2.', 'Mengambil benda teratas berikutnya. Sekarang kamu mendapat angka 2.'),
      ],
      quiz: { q: T('A pile holds 5, 8 and 2, with the 2 on top. You pop once. What do you get?', 'Tumpukan berisi 5, 8, dan 2, dengan 2 di atas. Kamu pop sekali. Apa yang kamu dapat?'), options: ['5', '8', '2'], answer: 2, why: T('Pop takes from the top, and the 2 was put on last: last in, first out.', 'Pop mengambil dari atas, dan angka 2 ditaruh paling akhir: yang terakhir masuk, pertama keluar.') },
      steps: [
        S('Think of a pile of plates in a kitchen. You always put a new plate on the top, and you always take one from the top. Programmers call this a stack. Here the pile holds 5 and 8, and the 8 is on top.', 'Bayangkan tumpukan piring di dapur. Piring baru selalu ditaruh di atas, dan piring selalu diambil dari atas. Programmer menyebut ini stack. Di sini tumpukannya berisi 5 dan 8, dan angka 8 ada di atas.', 0, f([5, 8])),
        S('Putting something on the pile is called push. We push a 2, and it lands on top of the 8. (In Python the same action is called append.)', 'Menaruh sesuatu di tumpukan disebut push. Kita push angka 2, dan ia mendarat di atas angka 8. (Di Python, tindakan yang sama bernama append.)', 1, f([5, 8, 2], [2], lab(2, 'new on top', 'baru di atas'))),
        S('Push a 9, and it goes on top of the 2. The pile grows upward, one thing at a time. Each new thing covers the one below it.', 'Push angka 9, dan ia ditaruh di atas angka 2. Tumpukannya tumbuh ke atas, satu benda demi satu. Setiap benda baru menutupi yang di bawahnya.', 2, f([5, 8, 2, 9], [3], lab(3, 'newest', 'terbaru'))),
        S('Only the top of the pile is within reach. The 5 at the bottom is stuck under everything else. That one rule is what makes a stack a stack.', 'Hanya bagian paling atas tumpukan yang bisa dijangkau. Angka 5 di bawah tertimbun semuanya. Satu aturan itu yang membuatnya disebut stack.', 2, f([5, 8, 2, 9])),
        S('Taking something off is called pop. It always takes the top one, so we get the 9 back. The 9 was the last to go on, and it is the first to come off.', 'Mengambil sesuatu disebut pop. Ia selalu mengambil yang teratas, jadi kita mendapat angka 9. Angka 9 adalah yang terakhir ditaruh, dan yang pertama diambil.', 3, f([5, 8, 2], [2], lab(2, '9 came off', '9 diambil'))),
        S('Pop again and the 2 comes off. The things leave in the opposite order they arrived. Programmers call this last in, first out, or LIFO for short.', 'Pop lagi dan angka 2 terambil. Benda-benda keluar dengan urutan terbalik dari kedatangannya. Programmer menyebutnya last in, first out, atau disingkat LIFO.', 4, f([5, 8], [1], lab(1, '2 came off', '2 diambil'))),
        S('The 5 went in first, so it will come out last. To reach it you must take everything above it off first. That is the price of a stack, and also what makes it simple and fast.', 'Angka 5 masuk pertama, jadi ia akan keluar terakhir. Untuk mencapainya kamu harus mengambil semua yang di atasnya lebih dulu. Itulah harga sebuah stack, sekaligus yang membuatnya sederhana dan cepat.', 4, f([5, 8])),
      ],
    },
    {
      title: T('Peeking, size and empty', 'Mengintip, ukuran, dan kosong'), summary: T('Look without taking, and what happens on an empty pile.', 'Melihat tanpa mengambil, dan apa yang terjadi pada tumpukan kosong.'),
      code: { js: ['const pile = [5, 8, 2];', 'pile[pile.length - 1];', 'pile.length;', 'pile.length === 0;'], py: ['pile = [5, 8, 2]', 'pile[-1]', 'len(pile)', 'len(pile) == 0'] },
      notes: [
        MAKE3,
        T('Looks at the top item, the 2, but leaves it on the pile. The top is the last box, so we use the position length minus 1 (in Python, -1).', 'Melihat benda teratas, yaitu angka 2, tapi membiarkannya di tumpukan. Bagian atas adalah kotak terakhir, jadi kita memakai posisi panjang dikurangi 1 (di Python, -1).'),
        T('Asks how many items are on the pile. The answer is 3.', 'Bertanya ada berapa benda di tumpukan. Jawabannya 3.'),
        T('Asks: is the pile empty? The answer is false while it holds items, and true once it holds none.', 'Bertanya: apakah tumpukannya kosong? Jawabannya false selama masih ada isinya, dan true saat tidak ada isinya.'),
      ],
      quiz: { q: T('What does peeking at the top do to the pile?', 'Apa yang terjadi pada tumpukan saat kamu mengintip bagian atasnya?'), options: [T('Takes the top item off', 'Mengambil benda teratas'), T('Nothing, the pile stays the same', 'Tidak ada, tumpukan tetap sama'), T('Moves the top item to the bottom', 'Memindahkan benda teratas ke bawah')], answer: 1, why: T('Peeking only looks. Nothing is taken or moved.', 'Mengintip hanya melihat. Tidak ada yang diambil atau dipindah.') },
      steps: [
        S('Sometimes you only want to know what is on top, without taking it. Here is a pile of three.', 'Kadang kamu cuma ingin tahu apa yang ada di atas, tanpa mengambilnya. Ini tumpukan berisi tiga.', 0, f(P3)),
        S('Peeking looks at the top and changes nothing: nothing was taken, so nothing needs putting back. The pile stays exactly the same. The top is the last box, at position length minus 1.', 'Mengintip hanya melihat bagian atas dan tidak mengubah apa pun: tidak ada yang diambil, jadi tidak ada yang perlu dikembalikan. Tumpukannya tetap sama persis. Bagian atas adalah kotak terakhir, di posisi panjang dikurangi 1.', 1, f(P3, [2], lab(2, 'looking at 2', 'melihat 2'))),
        S('You can also ask how big the pile is. Here there are 3 things. Its size changes with every push and pop.', 'Kamu juga bisa bertanya seberapa tinggi tumpukannya. Di sini ada 3 benda. Ukurannya berubah di setiap push dan pop.', 2, f(P3, [0, 1, 2], lab(2, 'size is 3', 'ukurannya 3'))),
        S('A pile can run out. A third question checks: is the pile empty? Now it holds three items, so the answer is false.', 'Tumpukan bisa habis. Pertanyaan ketiga memeriksa: apakah tumpukan kosong? Sekarang isinya tiga benda, jadi jawabannya false.', 3, f(P3, [], lab(2, 'empty? false', 'kosong? false'))),
        S('Suppose we pop everything off. The pile is empty: just the floor, with nothing on it. Now the same question gives true.', 'Misalkan kita mengambil semuanya. Tumpukan kosong: hanya lantai, tanpa apa pun di atasnya. Sekarang pertanyaan yang sama menghasilkan true.', 3, f([], [])),
        S('Why ask? Popping or peeking an empty pile finds nothing: JavaScript answers undefined, and Python stops with an error. Careful programs check "is it empty?" first, then pop.', 'Kenapa bertanya? Pop atau mengintip tumpukan kosong tidak menemukan apa pun: JavaScript menjawab undefined, dan Python berhenti dengan error. Program yang teliti memeriksa "apakah kosong?" lebih dulu, baru pop.', 3, f([], [])),
      ],
    },
    {
      title: T('Undo, a real use', 'Undo, contoh nyata'), summary: T('How "undo" and the Back button remember what you did.', 'Bagaimana "undo" dan tombol Back mengingat apa yang kamu lakukan.'),
      code: { js: ['const typed = [];', 'typed.push("A");', 'typed.push("B");', 'typed.pop();', 'typed.pop();'], py: ['typed = []', 'typed.append("A")', 'typed.append("B")', 'typed.pop()', 'typed.pop()'] },
      notes: [T('Makes an empty pile to remember the letters you type.', 'Membuat tumpukan kosong untuk mengingat huruf yang kamu ketik.'), T('You type an A, so the pile remembers it.', 'Kamu mengetik A, jadi tumpukan mengingatnya.'), T('You type a B, so the pile remembers it on top of the A.', 'Kamu mengetik B, jadi tumpukan mengingatnya di atas A.'), T('Undo: takes the newest letter off the pile, which is the B.', 'Undo: mengambil huruf terbaru dari tumpukan, yaitu B.'), T('Undo again: takes the next newest, the A. The pile is empty.', 'Undo lagi: mengambil yang terbaru berikutnya, yaitu A. Tumpukan kosong.')],
      quiz: { q: T('You type A, then B, then C, and press undo once. What is undone?', 'Kamu mengetik A, lalu B, lalu C, dan menekan undo sekali. Apa yang dibatalkan?'), options: ['A', 'B', 'C'], answer: 2, why: T('Undo pops the top of the pile, and C was the last thing you did.', 'Undo melakukan pop pada bagian atas tumpukan, dan C adalah hal terakhir yang kamu lakukan.') },
      steps: [
        S('Every app with an undo button uses this idea. The app keeps a pile of everything you did. At the start the pile is empty: you have done nothing yet.', 'Setiap aplikasi dengan tombol undo memakai ide ini. Aplikasi menyimpan tumpukan dari semua yang kamu lakukan. Di awal tumpukannya kosong: kamu belum melakukan apa-apa.', 0, f([])),
        S('You type an A. The app pushes it onto the pile of things you did.', 'Kamu mengetik A. Aplikasi mem-push-nya ke tumpukan hal yang kamu lakukan.', 1, f(['A'], [0], lab(0, 'typed A', 'mengetik A'))),
        S('You type a B. It goes on top of the A, because it is newer. The newest action is always on top.', 'Kamu mengetik B. Ia ditaruh di atas A, karena lebih baru. Tindakan terbaru selalu di atas.', 2, f(['A', 'B'], [1], lab(1, 'newest', 'terbaru'))),
        S('You press undo. The app pops the top of the pile, and that is the B, the very last thing you did. Now only the A is left.', 'Kamu menekan undo. Aplikasi melakukan pop pada bagian atas tumpukan, yaitu B, hal terakhir yang kamu lakukan. Sekarang tinggal A.', 3, f(['A'], [0], lab(0, 'B undone', 'B dibatalkan'))),
        S('Press undo again and the A goes too. That is why undo always steps backwards one action at a time, newest first.', 'Tekan undo lagi dan A ikut hilang. Itu sebabnya undo selalu mundur satu tindakan demi satu, dari yang terbaru.', 4, f([])),
        S('Your browser\'s Back button works the same way. Each page you visit is pushed on a pile, and Back pops the newest one. Whenever "the last thing first" is the rule, a stack is the right tool.', 'Tombol Back di browser bekerja dengan cara yang sama. Setiap halaman yang kamu kunjungi di-push ke tumpukan, dan Back melakukan pop pada yang terbaru. Kapan pun aturannya "yang terakhir duluan", stack adalah alat yang tepat.', 4, f([])),
      ],
    },
  ],
};

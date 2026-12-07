import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// A lesson: { title, summary, code: { js: [lines], py: [lines] }, steps: [{ say, line, frame }] }. Text is T(english, indonesian).
// `line` is the 0-based line of code to highlight in every language (the two listings keep the same line order).
// To add a lesson, add an object here (or a new file in this folder) and list it in lessons/index.js.
const f = (cells, hi = [], label) => ({ cells, hi, label });
const A = [7, 3, 9, 4];
// What each line of code means in everyday words (same line order as `code`, so it fits JavaScript and Python).
const MAKE = T('Makes a row of 4 boxes holding 7, 3, 9 and 4, and gives the row the name nums.', 'Membuat sebaris 4 kotak berisi 7, 3, 9, dan 4, lalu menamai barisan itu nums.');

export const arrays = {
  category: dataStructure, id: 'arrays', title: T('Array List', 'Array List'), preview: f(A, [2]), blurb: T('A row of numbered boxes that holds your values.', 'Sebaris kotak bernomor untuk menyimpan nilai-nilaimu.'), lessons: [
    {
      title: T('A row of boxes', 'Sebaris kotak'), summary: T('How a program keeps several things together.', 'Cara program menyimpan beberapa hal sekaligus.'),
      code: { js: ['const nums = [7, 3, 9, 4];', 'nums.length;', 'nums[0];'], py: ['nums = [7, 3, 9, 4]', 'len(nums)', 'nums[0]'] },
      notes: [MAKE, T('Asks: how many boxes are there? The answer is 4.', 'Bertanya: ada berapa kotak? Jawabannya 4.'), T('Gets what is in box 0, the first box. The answer is 7.', 'Mengambil isi kotak 0, yaitu kotak pertama. Jawabannya 7.')],
      quiz: { q: T('In the row [7, 3, 9, 4], which box holds the 9?', 'Dalam barisan [7, 3, 9, 4], kotak mana yang berisi 9?'), options: [T('Box 2', 'Kotak 2'), T('Box 3', 'Kotak 3'), T('Box 9', 'Kotak 9')], answer: 0, why: T('Counting starts at 0: the 7 is box 0, the 3 is box 1, so the 9 is box 2.', 'Hitungan dimulai dari 0: angka 7 di kotak 0, angka 3 di kotak 1, jadi angka 9 di kotak 2.') },
      steps: [
        { say: T('Sometimes a program needs to remember many things at once, like a list of scores. It keeps them in a row of boxes. Each box holds one value.',
                 'Kadang program perlu mengingat banyak hal sekaligus, misalnya daftar nilai. Semuanya disimpan dalam sebaris kotak. Setiap kotak berisi satu nilai.'), line: 0, frame: f(A) },
        { say: T('Every box has a position number. Counting starts at 0, so the first box is 0, the next is 1, and so on. Programmers call this whole thing an array.',
                 'Setiap kotak punya nomor posisi. Hitungannya dimulai dari 0, jadi kotak pertama bernomor 0, berikutnya 1, dan seterusnya. Programmer menyebut seluruh barisan ini array.'), line: 0, frame: f(A, [0, 1, 2, 3]) },
        { say: T('You can ask how many boxes there are. Here it is 4, so the last box is number 3.',
                 'Kamu bisa bertanya ada berapa kotak. Di sini ada 4, jadi kotak terakhir bernomor 3.'), line: 1, frame: f(A, [3], { i: 3, text: T('last box', 'kotak terakhir') }) },
        { say: T('To get something out, say which box you want. nums[0] means "the thing in box 0", which is 7.',
                 'Untuk mengambil isinya, sebutkan kotak mana yang kamu mau. nums[0] artinya "isi kotak 0", yaitu 7.'), line: 2, frame: f(A, [0], { i: 0, text: T('box 0 is 7', 'kotak 0 berisi 7') }) },
      ],
    },
    {
      title: T('Taking a look inside', 'Mengintip isinya'), summary: T('Ask for the value in a box.', 'Tanyakan nilai di dalam sebuah kotak.'),
      code: { js: ['const nums = [7, 3, 9, 4];', 'nums[2];', 'nums[4];'], py: ['nums = [7, 3, 9, 4]', 'nums[2]', 'nums[4]'] },
      notes: [MAKE, T('Gets what is in box 2. The answer is 9.', 'Mengambil isi kotak 2. Jawabannya 9.'), T('Asks for box 4, but there is no box 4. JavaScript answers undefined, and Python stops with an error.', 'Meminta kotak 4, padahal kotak 4 tidak ada. JavaScript menjawab undefined, dan Python berhenti dengan error.')],
      quiz: { q: T('The row has boxes 0 to 3. What happens if you ask for box 7?', 'Barisan punya kotak 0 sampai 3. Apa yang terjadi kalau kamu meminta kotak 7?'), options: [T('You get the last value', 'Kamu mendapat nilai terakhir'), T('Nothing is found: an error or undefined', 'Tidak ditemukan apa pun: error atau undefined'), T('The row grows to 8 boxes', 'Barisan bertambah jadi 8 kotak')], answer: 1, why: T('There is no box 7, so the program finds nothing. Asking never makes new boxes.', 'Kotak 7 tidak ada, jadi program tidak menemukan apa pun. Bertanya tidak pernah membuat kotak baru.') },
      steps: [
        { say: T('Here is our row again. Reading just means asking: what is in this box?', 'Ini barisan kita lagi. Membaca artinya cuma bertanya: apa isi kotak ini?'), line: 0, frame: f(A) },
        { say: T('nums[2] goes straight to box 2 and gives back 9. It does not look through the others first, so it is quick even for a very long list.',
                 'nums[2] langsung menuju kotak 2 dan memberikan 9. Program tidak memeriksa kotak lain dulu, jadi tetap cepat walau daftarnya sangat panjang.'), line: 1, frame: f(A, [2], { i: 2, text: T('box 2 is 9', 'kotak 2 berisi 9') }) },
        { say: T('What about box 4? There is no box 4, because we only have boxes 0 to 3. The program cannot find anything, and complains with an error (Python) or says undefined (JavaScript).',
                 'Bagaimana dengan kotak 4? Kotak 4 tidak ada, karena kita hanya punya kotak 0 sampai 3. Program tidak menemukan apa pun, lalu menampilkan error (Python) atau undefined (JavaScript).'), line: 2, frame: f([...A, null], [4], { i: 4, text: T('no box here', 'tidak ada kotak') }) },
      ],
    },
    {
      title: T('Changing and adding', 'Mengubah dan menambah'), summary: T('Swap a value, or add one to the end.', 'Ganti sebuah nilai, atau tambahkan satu di ujung.'),
      code: { js: ['const nums = [7, 3, 9, 4];', 'nums[1] = 5;', 'nums.push(8);'], py: ['nums = [7, 3, 9, 4]', 'nums[1] = 5', 'nums.append(8)'] },
      notes: [MAKE, T('Puts a 5 into box 1. The 3 that was there is gone.', 'Menaruh angka 5 ke kotak 1. Angka 3 yang tadi di sana hilang.'), T('Adds an 8 as a new box at the end of the row.', 'Menambahkan angka 8 sebagai kotak baru di ujung barisan.')],
      quiz: { q: T('After nums[1] = 5 on [7, 3, 9, 4], what is the row?', 'Setelah nums[1] = 5 pada [7, 3, 9, 4], seperti apa barisannya?'), options: ['[7, 5, 9, 4]', '[7, 5, 3, 9, 4]', '[5, 3, 9, 4]'], answer: 0, why: T('Changing a box replaces its value. The row stays the same length.', 'Mengubah sebuah kotak mengganti isinya. Panjang barisan tetap sama.') },
      steps: [
        { say: T('We start with four values.', 'Kita mulai dengan empat nilai.'), line: 0, frame: f(A) },
        { say: T('To change a value, put something new in its box. nums[1] = 5 throws out the 3 and puts a 5 there.',
                 'Untuk mengubah nilai, taruh isi baru di kotaknya. nums[1] = 5 membuang angka 3 dan menaruh 5 di sana.'), line: 1, frame: f([7, 5, 9, 4], [1], { i: 1, text: T('was 3', 'tadinya 3') }) },
        { say: T('To add a value, put it at the end. The row simply gets one box longer.',
                 'Untuk menambah nilai, taruh di ujung. Barisannya tinggal bertambah satu kotak.'), line: 2, frame: f([7, 5, 9, 4, 8], [4], { i: 4, text: T('new box', 'kotak baru') }) },
      ],
    },
    {
      title: T('Squeezing one in', 'Menyelipkan satu'), summary: T('Why adding in the middle takes more work.', 'Kenapa menambah di tengah butuh kerja lebih banyak.'),
      code: { js: ['const nums = [7, 3, 9, 4];', 'nums.splice(1, 0, 5);'], py: ['nums = [7, 3, 9, 4]', 'nums.insert(1, 5)'] },
      notes: [MAKE, T('Squeezes a 5 into box 1 and moves every box after it one place to the right.', 'Menyelipkan angka 5 ke kotak 1 dan menggeser semua kotak sesudahnya satu tempat ke kanan.')],
      quiz: { q: T('Why is adding at the front of a very long row slow?', 'Kenapa menambah di depan barisan yang sangat panjang itu lambat?'), options: [T('Every value after it has to shift over', 'Semua nilai sesudahnya harus bergeser'), T('The computer has to count the boxes first', 'Komputer harus menghitung kotaknya dulu'), T('The new value is bigger', 'Nilai barunya lebih besar')], answer: 0, why: T('There is no spare room, so all the values move one place to the right to make a gap.', 'Tidak ada ruang kosong, jadi semua nilai bergeser satu tempat ke kanan untuk membuat celah.') },
      steps: [
        { say: T('Now say we want to put a 5 in box 1, between the 7 and the 3.', 'Sekarang kita ingin menaruh angka 5 di kotak 1, di antara 7 dan 3.'), line: 0, frame: f(A, [1], { i: 1, text: T('put it here', 'taruh di sini') }) },
        { say: T('The boxes are in a fixed row, so there is no room. Everything from box 1 onward has to step one place to the right.',
                 'Kotak-kotaknya berderet tetap, jadi tidak ada ruang. Semua mulai dari kotak 1 harus bergeser satu tempat ke kanan.'), line: 1, frame: f([7, null, 3, 9, 4], [2, 3, 4], { i: 2, text: T('moving over', 'bergeser') }) },
        { say: T('Now there is a gap, and the 5 goes in.', 'Sekarang ada celah, dan angka 5 masuk.'), line: 1, frame: f([7, 5, 3, 9, 4], [1], { i: 1, text: T('new', 'baru') }) },
        { say: T('The more values after the gap, the more of them have to move. So adding at the front of a long list is slow, and adding at the end is quick.',
                 'Makin banyak nilai setelah celah, makin banyak yang harus bergeser. Jadi menambah di depan daftar panjang itu lambat, sedangkan menambah di ujung itu cepat.'), line: 1, frame: f([7, 5, 3, 9, 4], [2, 3, 4], { i: 2, text: T('all moved', 'semua bergeser') }) },
      ],
    },
  ],
};

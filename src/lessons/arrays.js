import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// A lesson: { title, summary, code: { js: [lines], py: [lines] }, notes: [one per code line], quiz, steps: [S(...)] }.
// `line` is the 0-based line of code to highlight in every language, so both listings keep the same line order and count.
// S(english, indonesian, codeLine, frame): one step. Keep steps short: one idea, one or two plain sentences.
const f = (cells, hi = [], label) => ({ cells, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });
const A = [7, 3, 9, 4];
const MAKE = T('Makes a row of 4 boxes holding 7, 3, 9 and 4, and gives the row the name nums.', 'Membuat sebaris 4 kotak berisi 7, 3, 9, dan 4, lalu menamai barisan itu nums.');

export const arrays = {
  category: dataStructure, id: 'arrays', title: T('Array List', 'Array List'), preview: f(A, [2]),
  blurb: T('A row of numbered boxes that holds your values.', 'Sebaris kotak bernomor untuk menyimpan nilai-nilaimu.'),
  lessons: [
    {
      title: T('A row of boxes', 'Sebaris kotak'), summary: T('Keeping several things together.', 'Menyimpan beberapa hal sekaligus.'),
      code: { js: ['const nums = [7, 3, 9, 4];', 'console.log(nums.length);', 'console.log(nums[0]);', 'console.log(nums[3]);'], py: ['nums = [7, 3, 9, 4]', 'print(len(nums))', 'print(nums[0])', 'print(nums[3])'] },
      notes: [
        MAKE,
        T('Asks how many boxes there are. The answer is 4.', 'Bertanya ada berapa kotak. Jawabannya 4.'),
        T('Gets what is in box 0, the first box. The answer is 7.', 'Mengambil isi kotak 0, yaitu kotak pertama. Jawabannya 7.'),
        T('Gets what is in box 3, the last box. The answer is 4.', 'Mengambil isi kotak 3, yaitu kotak terakhir. Jawabannya 4.'),
      ],
      quiz: { q: T('In the row [7, 3, 9, 4], which box holds the 9?', 'Dalam barisan [7, 3, 9, 4], kotak mana yang berisi 9?'), options: [T('Box 2', 'Kotak 2'), T('Box 3', 'Kotak 3'), T('Box 9', 'Kotak 9')], answer: 0, why: T('Counting starts at 0: the 7 is box 0, the 3 is box 1, so the 9 is box 2.', 'Hitungan dimulai dari 0: angka 7 di kotak 0, angka 3 di kotak 1, jadi angka 9 di kotak 2.') },
      steps: [
        S('Sometimes a program needs to remember many things at once, like a list of scores. It keeps them in a row of boxes. Each box holds one value.', 'Kadang program perlu mengingat banyak hal sekaligus, misalnya daftar nilai. Semuanya disimpan dalam sebaris kotak. Setiap kotak berisi satu nilai.', 0, f(A)),
        S('Every box has a position number. Counting starts at 0, so the first box is 0, the next is 1, and so on. Programmers call this whole thing an array.', 'Setiap kotak punya nomor posisi. Hitungannya dimulai dari 0, jadi kotak pertama bernomor 0, berikutnya 1, dan seterusnya. Programmer menyebut seluruh barisan ini array.', 0, f(A, [0, 1, 2, 3])),
        S('You can ask how many boxes there are. Here there are 4.', 'Kamu bisa bertanya ada berapa kotak. Di sini ada 4.', 1, f(A, [0, 1, 2, 3], lab(3, 'length is 4', 'panjangnya 4'))),
        S('To get something out, say which box you want. nums[0] means "the thing in box 0", which is 7.', 'Untuk mengambil isinya, sebutkan kotak mana yang kamu mau. nums[0] artinya "isi kotak 0", yaitu 7.', 2, f(A, [0], lab(0, 'nums[0] is 7', 'nums[0] adalah 7'))),
        S('The last box is number 3, one less than the length, because we start counting at 0.', 'Kotak terakhir bernomor 3, satu kurang dari panjangnya, karena kita mulai menghitung dari 0.', 3, f(A, [3], lab(3, 'last box is 3', 'kotak terakhir 3'))),
        S('There is no box 4. Asking for it gives undefined in JavaScript, and stops Python with an error.', 'Tidak ada kotak 4. Memintanya menghasilkan undefined di JavaScript, dan menghentikan Python dengan error.', 3, f(A)),
      ],
    },
    {
      title: T('Changing and adding', 'Mengubah dan menambah'), summary: T('Replace a value, add one, take one.', 'Mengganti nilai, menambah satu, mengambil satu.'),
      code: { js: ['const nums = [7, 3, 9, 4];', 'nums[1] = 5;', 'nums.push(8);', 'nums.pop();'], py: ['nums = [7, 3, 9, 4]', 'nums[1] = 5', 'nums.append(8)', 'nums.pop()'] },
      notes: [
        MAKE,
        T('Puts a 5 into box 1. The 3 that was there is gone.', 'Menaruh angka 5 ke kotak 1. Angka 3 yang tadi di sana hilang.'),
        T('Adds an 8 as a new box at the end of the row.', 'Menambahkan angka 8 sebagai kotak baru di ujung barisan.'),
        T('Takes the last box off the row and hands you its value, 8.', 'Mengambil kotak terakhir dari barisan dan memberikan nilainya padamu, yaitu 8.'),
      ],
      quiz: { q: T('After  nums[1] = 5  on [7, 3, 9, 4], what is the row?', 'Setelah  nums[1] = 5  pada [7, 3, 9, 4], seperti apa barisannya?'), options: ['[7, 5, 9, 4]', '[7, 5, 3, 9, 4]', '[5, 3, 9, 4]'], answer: 0, why: T('Writing into a box replaces its value. The row stays the same length.', 'Menulis ke sebuah kotak mengganti nilainya. Panjang barisan tetap sama.') },
      steps: [
        S('We start with four values. Now we will change them.', 'Kita mulai dengan empat nilai. Sekarang kita akan mengubahnya.', 0, f(A)),
        S('To change a value, put something new in its box. nums[1] = 5 puts a 5 into box 1.', 'Untuk mengubah nilai, taruh isi baru di kotaknya. nums[1] = 5 menaruh angka 5 ke kotak 1.', 1, f([7, 5, 9, 4], [1], lab(1, 'was 3', 'tadinya 3'))),
        S('The 3 is gone, replaced by the 5. The row still has four boxes.', 'Angka 3 hilang, digantikan angka 5. Barisan tetap punya empat kotak.', 1, f([7, 5, 9, 4])),
        S('To add a value, put it at the end. push (in Python, append) makes the row one box longer.', 'Untuk menambah nilai, taruh di ujung. push (di Python, append) membuat barisan satu kotak lebih panjang.', 2, f([7, 5, 9, 4, 8], [4], lab(4, 'new box', 'kotak baru'))),
        S('To take the last value off, use pop. It removes the last box and gives you its value, 8.', 'Untuk mengambil nilai terakhir, pakai pop. Ia menghapus kotak terakhir dan memberikan nilainya, 8.', 3, f([7, 5, 9, 4], [3], lab(3, '4 is last again', '4 terakhir lagi'))),
      ],
    },
    {
      title: T('Squeezing one in', 'Menyelipkan satu'), summary: T('Why adding in the middle takes more work.', 'Kenapa menambah di tengah butuh kerja lebih banyak.'),
      code: { js: ['const nums = [7, 3, 9, 4];', 'nums.splice(1, 0, 5);'], py: ['nums = [7, 3, 9, 4]', 'nums.insert(1, 5)'] },
      notes: [MAKE, T('Squeezes a 5 into box 1 and moves every box after it one place to the right.', 'Menyelipkan angka 5 ke kotak 1 dan menggeser semua kotak sesudahnya satu tempat ke kanan.')],
      quiz: { q: T('Why is adding at the front of a very long row slow?', 'Kenapa menambah di depan barisan yang sangat panjang itu lambat?'), options: [T('Every value after it has to shift over', 'Semua nilai sesudahnya harus bergeser'), T('The computer has to count the boxes first', 'Komputer harus menghitung kotaknya dulu'), T('The new value is bigger', 'Nilai barunya lebih besar')], answer: 0, why: T('There is no spare room, so all the values move one place to the right to make a gap.', 'Tidak ada ruang kosong, jadi semua nilai bergeser satu tempat ke kanan untuk membuat celah.') },
      steps: [
        S('We start with our row of four boxes.', 'Kita mulai dengan barisan empat kotak kita.', 0, f(A)),
        S('Now we want to put a 5 in box 1, between the 7 and the 3.', 'Sekarang kita ingin menaruh angka 5 di kotak 1, di antara 7 dan 3.', 1, f(A, [1], lab(1, 'put it here', 'taruh di sini'))),
        S('The boxes sit side by side, so there is no room. Everything from box 1 onward has to step one place to the right.', 'Kotak-kotak berdampingan, jadi tidak ada ruang. Semua mulai dari kotak 1 harus bergeser satu tempat ke kanan.', 1, f([7, null, 3, 9, 4], [2, 3, 4], lab(2, 'moving over', 'bergeser'))),
        S('Now there is a gap, and the 5 goes in.', 'Sekarang ada celah, dan angka 5 masuk.', 1, f([7, 5, 3, 9, 4], [1], lab(1, 'new', 'baru'))),
        S('The more values after the gap, the more of them have to move. So adding at the front of a long list is slow, and adding at the end is quick.', 'Makin banyak nilai setelah celah, makin banyak yang harus bergeser. Jadi menambah di depan daftar panjang itu lambat, dan menambah di ujung itu cepat.', 1, f([7, 5, 3, 9, 4], [2, 3, 4], lab(2, 'all moved', 'semua bergeser'))),
      ],
    },
  ],
};

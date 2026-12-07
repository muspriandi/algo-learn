import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// A lesson: { title, summary, code: { js: [lines], py: [lines] }, notes: [one per code line], quiz, steps: [S(...)] }.
// `line` is the 0-based line of code to highlight in every language, so both listings keep the same line order and count.
// S(english, indonesian, codeLine, frame): one step. To add a lesson, add an object here; to add a topic, copy this file and list it in lessons/index.js.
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
      title: T('A row of boxes', 'Sebaris kotak'), summary: T('How a program keeps several things together, and finds one.', 'Cara program menyimpan beberapa hal sekaligus, dan menemukan salah satunya.'),
      code: { js: ['const nums = [7, 3, 9, 4];', 'nums.length;', 'nums[0];', 'nums[3];', 'nums[4];'], py: ['nums = [7, 3, 9, 4]', 'len(nums)', 'nums[0]', 'nums[3]', 'nums[4]'] },
      notes: [
        MAKE,
        T('Asks how many boxes there are. The answer is 4.', 'Bertanya ada berapa kotak. Jawabannya 4.'),
        T('Gets what is in box 0, the first box. The answer is 7.', 'Mengambil isi kotak 0, yaitu kotak pertama. Jawabannya 7.'),
        T('Gets what is in box 3, the last box. The answer is 4.', 'Mengambil isi kotak 3, yaitu kotak terakhir. Jawabannya 4.'),
        T('Asks for box 4, but there is no box 4. JavaScript answers undefined, and Python stops with an error.', 'Meminta kotak 4, padahal kotak 4 tidak ada. JavaScript menjawab undefined, dan Python berhenti dengan error.'),
      ],
      quiz: { q: T('In the row [7, 3, 9, 4], which box holds the 9?', 'Dalam barisan [7, 3, 9, 4], kotak mana yang berisi 9?'), options: [T('Box 2', 'Kotak 2'), T('Box 3', 'Kotak 3'), T('Box 9', 'Kotak 9')], answer: 0, why: T('Counting starts at 0: the 7 is box 0, the 3 is box 1, so the 9 is box 2.', 'Hitungan dimulai dari 0: angka 7 di kotak 0, angka 3 di kotak 1, jadi angka 9 di kotak 2.') },
      steps: [
        S('Sometimes a program needs to remember many things at once, like a list of scores. A variable holds one thing, so for many things we use a row of boxes. Each box holds one value.', 'Kadang program perlu mengingat banyak hal sekaligus, misalnya daftar nilai. Satu variabel hanya menyimpan satu hal, jadi untuk banyak hal kita memakai sebaris kotak. Setiap kotak berisi satu nilai.', 0, f(A)),
        S('Every box has a position number. Counting starts at 0, so the first box is 0, the next is 1, and so on. Programmers call this whole thing an array, or an array list.', 'Setiap kotak punya nomor posisi. Hitungannya dimulai dari 0, jadi kotak pertama bernomor 0, berikutnya 1, dan seterusnya. Programmer menyebut seluruh barisan ini array, atau array list.', 0, f(A, [0, 1, 2, 3])),
        S('You can ask how many boxes there are. Here it is 4. This count is called the length.', 'Kamu bisa bertanya ada berapa kotak. Di sini ada 4. Jumlah ini disebut panjang (length).', 1, f(A, [0, 1, 2, 3], lab(3, 'length is 4', 'panjangnya 4'))),
        S('To get something out, say which box you want. nums[0] means "the thing in box 0", which is 7. The square brackets hold the position number.', 'Untuk mengambil isinya, sebutkan kotak mana yang kamu mau. nums[0] artinya "isi kotak 0", yaitu 7. Tanda kurung siku memuat nomor posisi.', 2, f(A, [0], lab(0, 'nums[0] is 7', 'nums[0] adalah 7'))),
        S('Because counting starts at 0, the last box is not number 4. It is number 3, one less than the length. This off-by-one is the most common surprise for beginners.', 'Karena hitungan dimulai dari 0, kotak terakhir bukan nomor 4. Ia nomor 3, satu kurang dari panjangnya. Selisih satu ini adalah kejutan paling umum bagi pemula.', 3, f(A, [3], lab(3, 'last box is 3', 'kotak terakhir 3'))),
        S('What if we ask for box 4? There is no box 4, so the program finds nothing. JavaScript answers undefined, and Python stops with an error. Asking never makes a new box.', 'Bagaimana kalau kita meminta kotak 4? Kotak 4 tidak ada, jadi program tidak menemukan apa pun. JavaScript menjawab undefined, dan Python berhenti dengan error. Meminta tidak pernah membuat kotak baru.', 4, f([...A, null], [4], lab(4, 'no box here', 'tidak ada kotak'))),
        S('Why is reading so quick? The boxes sit side by side, so the computer can work out where box 3 is and jump straight there. It never has to look through the others first, even in a list of a million boxes.', 'Kenapa membaca begitu cepat? Kotak-kotaknya berdampingan, jadi komputer bisa menghitung letak kotak 3 dan langsung melompat ke sana. Ia tidak perlu memeriksa kotak lain dulu, bahkan pada daftar sejuta kotak.', 3, f(A, [3])),
      ],
    },
    {
      title: T('Reading and writing', 'Membaca dan menulis'), summary: T('Replace a value, add at the end, take from the end.', 'Mengganti nilai, menambah di ujung, mengambil dari ujung.'),
      code: { js: ['const nums = [7, 3, 9, 4];', 'nums[1] = 5;', 'nums.push(8);', 'nums.pop();'], py: ['nums = [7, 3, 9, 4]', 'nums[1] = 5', 'nums.append(8)', 'nums.pop()'] },
      notes: [
        MAKE,
        T('Puts a 5 into box 1. The 3 that was there is gone.', 'Menaruh angka 5 ke kotak 1. Angka 3 yang tadi di sana hilang.'),
        T('Adds an 8 as a new box at the end of the row.', 'Menambahkan angka 8 sebagai kotak baru di ujung barisan.'),
        T('Takes the last box off the row and hands you its value, 8.', 'Mengambil kotak terakhir dari barisan dan memberikan nilainya padamu, yaitu 8.'),
      ],
      quiz: { q: T('After  nums[1] = 5  on [7, 3, 9, 4], what is the row?', 'Setelah  nums[1] = 5  pada [7, 3, 9, 4], seperti apa barisannya?'), options: ['[7, 5, 9, 4]', '[7, 5, 3, 9, 4]', '[5, 3, 9, 4]'], answer: 0, why: T('Writing into a box replaces its value. The row stays the same length.', 'Menulis ke sebuah kotak mengganti nilainya. Panjang barisan tetap sama.') },
      steps: [
        S('We start with four values. So far we only looked inside the boxes. Now we will change them.', 'Kita mulai dengan empat nilai. Sejauh ini kita hanya melihat isi kotak. Sekarang kita akan mengubahnya.', 0, f(A)),
        S('To change a value, put something new in its box. nums[1] = 5 works like a variable: the = sign means "put into". It goes into box 1.', 'Untuk mengubah nilai, taruh isi baru di kotaknya. nums[1] = 5 bekerja seperti variabel: tanda = berarti "masukkan ke dalam". Ia masuk ke kotak 1.', 1, f(A, [1], lab(1, 'put 5 into box 1', 'taruh 5 ke kotak 1'))),
        S('The 3 that was in box 1 is gone, replaced by the 5. The row has the same four boxes as before, only one value is different.', 'Angka 3 yang tadi di kotak 1 hilang, digantikan angka 5. Barisan tetap punya empat kotak seperti tadi, hanya satu nilainya yang berbeda.', 1, f([7, 5, 9, 4], [1], lab(1, 'was 3', 'tadinya 3'))),
        S('To add a value, put it at the end. push (in Python, append) makes the row one box longer and puts the 8 in the new box.', 'Untuk menambah nilai, taruh di ujung. push (di Python, append) membuat barisan satu kotak lebih panjang dan menaruh angka 8 di kotak baru.', 2, f([7, 5, 9, 4, 8], [4], lab(4, 'new box', 'kotak baru'))),
        S('To take a value off the end, use pop. It removes the last box and hands you its value, 8. The row is back to four boxes.', 'Untuk mengambil nilai dari ujung, pakai pop. Ia menghapus kotak terakhir dan memberikan nilainya padamu, 8. Barisan kembali menjadi empat kotak.', 3, f([7, 5, 9, 4], [3], lab(3, 'pop gave 8', 'pop memberi 8'))),
        S('Adding and removing at the end are quick, because nothing else has to move: the other boxes stay exactly where they are. The next lesson shows what happens when we work in the middle.', 'Menambah dan menghapus di ujung itu cepat, karena tidak ada yang perlu bergeser: kotak lainnya tetap di tempatnya. Pelajaran berikutnya menunjukkan apa yang terjadi bila kita bekerja di tengah.', 3, f([7, 5, 9, 4])),
      ],
    },
    {
      title: T('Inserting and removing in the middle', 'Menyisip dan menghapus di tengah'), summary: T('Why the middle of a row costs more work.', 'Kenapa bagian tengah barisan butuh kerja lebih banyak.'),
      code: { js: ['const nums = [7, 3, 9, 4];', 'nums.splice(1, 0, 5);', 'nums.splice(2, 1);'], py: ['nums = [7, 3, 9, 4]', 'nums.insert(1, 5)', 'nums.pop(2)'] },
      notes: [
        MAKE,
        T('Squeezes a 5 into box 1 and moves every box after it one place to the right.', 'Menyelipkan angka 5 ke kotak 1 dan menggeser semua kotak sesudahnya satu tempat ke kanan.'),
        T('Removes the box at position 2 (the 3) and moves every box after it one place to the left.', 'Menghapus kotak di posisi 2 (angka 3) dan menggeser semua kotak sesudahnya satu tempat ke kiri.'),
      ],
      quiz: { q: T('Why is adding at the front of a very long row slow?', 'Kenapa menambah di depan barisan yang sangat panjang itu lambat?'), options: [T('Every value after it has to shift over', 'Semua nilai sesudahnya harus bergeser'), T('The computer has to count the boxes first', 'Komputer harus menghitung kotaknya dulu'), T('The new value is bigger', 'Nilai barunya lebih besar')], answer: 0, why: T('There is no spare room, so all the values move one place to the right to make a gap.', 'Tidak ada ruang kosong, jadi semua nilai bergeser satu tempat ke kanan untuk membuat celah.') },
      steps: [
        S('Now say we want to put a 5 in box 1, between the 7 and the 3.', 'Sekarang kita ingin menaruh angka 5 di kotak 1, di antara 7 dan 3.', 1, f(A, [1], lab(1, 'put it here', 'taruh di sini'))),
        S('The boxes are in a fixed row side by side, so there is no room between them. Everything from box 1 onward has to step one place to the right.', 'Kotak-kotak berderet tetap berdampingan, jadi tidak ada ruang di antaranya. Semua mulai dari kotak 1 harus bergeser satu tempat ke kanan.', 1, f([7, null, 3, 9, 4], [2, 3, 4], lab(2, 'moving over', 'bergeser'))),
        S('Now there is a gap in box 1, and the 5 goes in. Each value that moved took a little work, so the more values after the gap, the more work.', 'Sekarang ada celah di kotak 1, dan angka 5 masuk. Setiap nilai yang bergeser butuh sedikit kerja, jadi makin banyak nilai setelah celah, makin banyak kerjanya.', 1, f([7, 5, 3, 9, 4], [1], lab(1, 'new', 'baru'))),
        S('So adding at the front of a long list is slow, because everything moves. Adding at the end is quick, because nothing moves. In a list of a million values, the difference is huge.', 'Jadi menambah di depan daftar panjang itu lambat, karena semuanya bergeser. Menambah di ujung itu cepat, karena tidak ada yang bergeser. Pada daftar sejuta nilai, bedanya sangat besar.', 1, f([7, 5, 3, 9, 4], [2, 3, 4], lab(2, 'all moved', 'semua bergeser'))),
        S('Removing from the middle has the same cost. Say we remove the 3 at position 2. That box is taken out and leaves a hole.', 'Menghapus dari tengah punya biaya yang sama. Misalnya kita menghapus angka 3 di posisi 2. Kotak itu dikeluarkan dan meninggalkan lubang.', 2, f([7, 5, null, 9, 4], [2], lab(2, 'removed 3', 'angka 3 dihapus'))),
        S('Boxes cannot leave a hole in a row, so everything after it steps one place to the left to close the gap.', 'Kotak tidak boleh meninggalkan lubang dalam barisan, jadi semua sesudahnya bergeser satu tempat ke kiri untuk menutup celah.', 2, f([7, 5, 9, 4], [2, 3], lab(2, 'closed the gap', 'celah ditutup'))),
        S('Remember: reading and writing by position is quick, and so is working at the end. The middle and the front cost more, because everything after the change must shift. A Linked List, later on, solves exactly this problem.', 'Ingat: membaca dan menulis berdasarkan posisi itu cepat, begitu pula bekerja di ujung. Tengah dan depan butuh lebih banyak kerja, karena semua sesudah perubahan harus bergeser. Linked List, nanti, mengatasi persis masalah ini.', 2, f([7, 5, 9, 4])),
      ],
    },
  ],
};

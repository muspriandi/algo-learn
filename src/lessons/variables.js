import { T } from '../i18n.js';
import { basics } from './categories.js';

// A variable is a box with a name: frames carry `names`, and the row diagram prints them under the boxes.
// S(english, indonesian, codeLine, frame) is one step. Keep steps short: one idea, one or two plain sentences.
const v = (cells, names, hi = [], label) => ({ cells, names, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const variables = {
  category: basics, id: 'variables', diagram: 'variable', title: T('Variable', 'Variabel'),
  preview: v([7, 'Hi'], ['age', 'greeting'], [0]),
  blurb: T('A box with a name that holds a value.', 'Kotak bernama yang menyimpan sebuah nilai.'),
  lessons: [
    {
      title: T('A box with a name', 'Kotak bernama'), summary: T('How a program remembers something.', 'Cara program mengingat sesuatu.'),
      code: { js: ['let age = 7;', 'console.log(age);'], py: ['age = 7', 'print(age)'] },
      notes: [
        T('Makes a box named age and puts the number 7 inside.', 'Membuat kotak bernama age dan menaruh angka 7 di dalamnya.'),
        T('Looks inside the box named age and shows what is there: 7.', 'Melihat isi kotak bernama age dan menampilkannya: 7.'),
      ],
      quiz: { q: T('In the line  age = 7  which part is the name of the box?', 'Pada baris  age = 7  bagian mana yang menjadi nama kotak?'), options: ['age', '7', '='], answer: 0, why: T('The name comes first. The 7 is the value inside the box.', 'Nama ada di depan. Angka 7 adalah nilai di dalam kotak.') },
      steps: [
        S('A program needs to remember things, like your age. It keeps each one in a box that has a name. This is called a variable.', 'Program perlu mengingat banyak hal, misalnya umurmu. Ia menyimpan masing-masing di kotak yang punya nama. Ini disebut variabel.', 0, v([7], ['age'])),
        S('This line makes a box named age and puts 7 inside.', 'Baris ini membuat kotak bernama age dan menaruh 7 di dalamnya.', 0, v([7], ['age'], [0], lab(0, 'age holds 7', 'age berisi 7'))),
        S('The name is on the left and the value is on the right. The = sign means "put into".', 'Nama ada di kiri dan nilai ada di kanan. Tanda = berarti "masukkan ke dalam".', 0, v([7], ['age'], [0], lab(0, 'put 7 into age', 'masukkan 7 ke age'))),
        S('To use the box, we write its name. Showing age gives us 7.', 'Untuk memakai kotak, kita menulis namanya. Menampilkan age memberi kita 7.', 1, v([7], ['age'], [0], lab(0, 'shows 7', 'menampilkan 7'))),
        S('Looking does not empty the box. The 7 is still inside.', 'Melihat tidak mengosongkan kotak. Angka 7 masih di dalamnya.', 1, v([7], ['age'], [0], lab(0, 'still 7', 'tetap 7'))),
      ],
    },
    {
      title: T('Changing the value', 'Mengubah nilainya'), summary: T('Why it is called a variable.', 'Kenapa disebut variabel.'),
      code: { js: ['let score = 10;', 'score = 15;', 'console.log(score);'], py: ['score = 10', 'score = 15', 'print(score)'] },
      notes: [
        T('Makes a box named score with 10 inside.', 'Membuat kotak bernama score dengan angka 10 di dalamnya.'),
        T('Puts 15 into score. The old 10 is gone.', 'Memasukkan 15 ke score. Angka 10 yang lama hilang.'),
        T('Shows what is in score now: 15.', 'Menampilkan isi score sekarang: 15.'),
      ],
      quiz: { q: T('score holds 10. After  score = 15 , what does it hold?', 'score berisi 10. Setelah  score = 15 , apa isinya?'), options: ['10', '15', '25'], answer: 1, why: T('Putting a new value in a box replaces the old one.', 'Memasukkan nilai baru ke kotak menggantikan nilai lama.') },
      steps: [
        S('Here is a game score in a box named score. It starts at 10.', 'Ini skor sebuah permainan di kotak bernama score. Skornya mulai dari 10.', 0, v([10], ['score'], [0])),
        S('The player earns points. We put a new value in the same box: score = 15.', 'Pemain mendapat poin. Kita memasukkan nilai baru ke kotak yang sama: score = 15.', 1, v([15], ['score'], [0], lab(0, 'was 10', 'tadinya 10'))),
        S('The 10 is gone. The box holds 15 now.', 'Angka 10 hilang. Kotaknya berisi 15 sekarang.', 1, v([15], ['score'], [0])),
        S('Showing score gives 15. The name stayed the same, and only what is inside changed.', 'Menampilkan score memberi 15. Namanya tetap sama, hanya isinya yang berubah.', 2, v([15], ['score'], [0], lab(0, 'score → 15', 'score → 15'))),
        S('That is why it is called a variable: its value can vary.', 'Itu sebabnya disebut variabel: nilainya bisa bervariasi.', 2, v([15], ['score'])),
      ],
    },
    {
      title: T('More than one box', 'Lebih dari satu kotak'), summary: T('Each box has its own name.', 'Setiap kotak punya nama sendiri.'),
      code: { js: ['let apples = 3;', 'let pears = 5;', 'let total = apples + pears;'], py: ['apples = 3', 'pears = 5', 'total = apples + pears'] },
      notes: [
        T('Makes a box named apples with 3 inside.', 'Membuat kotak bernama apples dengan angka 3 di dalamnya.'),
        T('Makes a second box named pears with 5 inside.', 'Membuat kotak kedua bernama pears dengan angka 5 di dalamnya.'),
        T('Adds what is inside apples and pears (3 + 5) and puts the answer, 8, in a new box named total.', 'Menjumlahkan isi apples dan pears (3 + 5) dan menaruh hasilnya, 8, di kotak baru bernama total.'),
      ],
      quiz: { q: T('apples holds 3 and pears holds 5. What does total hold?', 'apples berisi 3 dan pears berisi 5. Apa isi total?'), options: ['8', '35', '2'], answer: 0, why: T('The program adds the values inside the two boxes: 3 + 5 = 8.', 'Program menjumlahkan isi kedua kotak: 3 + 5 = 8.') },
      steps: [
        S('We can have as many boxes as we like. The first one is apples, holding 3.', 'Kita boleh punya kotak sebanyak yang kita mau. Yang pertama adalah apples, berisi 3.', 0, v([3], ['apples'], [0])),
        S('A second box, named pears, holds 5. Each box has its own name, so they never get mixed up.', 'Kotak kedua, bernama pears, berisi 5. Setiap kotak punya nama sendiri, jadi tidak akan tertukar.', 1, v([3, 5], ['apples', 'pears'], [1], lab(1, 'new box', 'kotak baru'))),
        S('We can use the names to do sums. apples + pears means: add what is inside both boxes.', 'Kita bisa memakai nama untuk berhitung. apples + pears artinya: jumlahkan isi kedua kotak.', 2, v([3, 5], ['apples', 'pears'], [0, 1])),
        S('The answer, 8, goes into a third box named total.', 'Hasilnya, 8, masuk ke kotak ketiga bernama total.', 2, v([3, 5, 8], ['apples', 'pears', 'total'], [2], lab(2, 'total holds 8', 'total berisi 8'))),
        S('So far our boxes held numbers. A box can hold other things too, like words. We meet them in the next topics.', 'Sejauh ini kotak kita berisi angka. Kotak juga bisa menyimpan hal lain, seperti kata. Kita akan mengenalnya di topik berikutnya.', 2, v([3, 5, 8], ['apples', 'pears', 'total'])),
      ],
    },
  ],
};

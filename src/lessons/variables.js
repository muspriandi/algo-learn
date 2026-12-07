import { T } from '../i18n.js';
import { basics } from './categories.js';

// Same lesson format as arrays.js. A variable is a box with a name: frames carry `names` and the row diagram prints them under the boxes.
const v = (cells, names, hi = [], label) => ({ cells, names, hi, label });
const AGE7 = v([7], ['age']);

export const variables = {
  category: basics, id: 'variables', diagram: 'variable', title: T('Variable', 'Variabel'),
  preview: v([7, 'Hi'], ['age', 'greeting'], [0]),
  blurb: T('A box with a name that holds a value.', 'Kotak bernama yang menyimpan sebuah nilai.'),
  lessons: [
    {
      title: T('A box with a name', 'Kotak bernama'), summary: T('How a program remembers one thing.', 'Cara program mengingat satu hal.'),
      code: { js: ['let age = 7;', 'console.log(age);'], py: ['age = 7', 'print(age)'] },
      notes: [T('Makes a box named age and puts the number 7 inside.', 'Membuat kotak bernama age dan menaruh angka 7 di dalamnya.'), T('Looks inside the box named age and shows what is there: 7.', 'Melihat isi kotak bernama age dan menampilkannya: 7.')],
      quiz: { q: T('In the line  age = 7  which part is the name of the box?', 'Pada baris  age = 7  bagian mana yang menjadi nama kotak?'), options: ['age', '7', '='], answer: 0, why: T('The name comes first, before the = sign. The 7 is the value inside the box.', 'Nama ada di depan, sebelum tanda =. Angka 7 adalah nilai di dalam kotak.') },
      steps: [
        { say: T('A program often needs to remember something, like your age or a score. It keeps it in a box that has a name. Programmers call this a variable.',
                 'Program sering perlu mengingat sesuatu, misalnya umurmu atau sebuah skor. Ia menyimpannya di sebuah kotak yang punya nama. Programmer menyebut ini variabel.'), line: 0, frame: AGE7 },
        { say: T('Here we make a box and call it age. The 7 inside is its value. The name tells us which box we mean.', 'Di sini kita membuat kotak dan menamainya age. Angka 7 di dalamnya adalah nilainya. Nama itu memberi tahu kotak mana yang kita maksud.'), line: 0, frame: v([7], ['age'], [0], { i: 0, text: T('age holds 7', 'age berisi 7') }) },
        { say: T('To see what is inside, we use the name. Asking for age gives us back 7.', 'Untuk melihat isinya, kita memakai namanya. Meminta age memberi kita angka 7.'), line: 1, frame: v([7], ['age'], [0], { i: 0, text: T('age → 7', 'age → 7') }) },
      ],
    },
    {
      title: T('Changing the value', 'Mengubah nilainya'), summary: T('A variable can hold something new.', 'Variabel bisa menyimpan hal yang baru.'),
      code: { js: ['let age = 7;', 'age = 8;', 'console.log(age);'], py: ['age = 7', 'age = 8', 'print(age)'] },
      notes: [T('Makes a box named age with 7 inside.', 'Membuat kotak bernama age dengan angka 7 di dalamnya.'), T('Takes the 7 out and puts an 8 in. The box keeps its name.', 'Mengeluarkan angka 7 dan memasukkan angka 8. Kotaknya tetap bernama sama.'), T('Looks inside age and shows: 8.', 'Melihat isi age dan menampilkannya: 8.')],
      quiz: { q: T('After  age = 8  runs, what does age hold?', 'Setelah  age = 8  dijalankan, apa isi age?'), options: ['7', '8', '15'], answer: 1, why: T('Giving a variable a new value replaces the old one. The 7 is gone.', 'Memberi variabel nilai baru mengganti nilai lama. Angka 7 sudah hilang.') },
      steps: [
        { say: T('We start with age holding 7.', 'Kita mulai dengan age yang berisi 7.'), line: 0, frame: AGE7 },
        { say: T('A variable can change, which is why it is called a variable. Writing age = 8 puts a new value in the same box, and the 7 is gone.', 'Variabel bisa berubah, itu sebabnya disebut variabel. Menulis age = 8 menaruh nilai baru di kotak yang sama, dan angka 7 hilang.'), line: 1, frame: v([8], ['age'], [0], { i: 0, text: T('was 7', 'tadinya 7') }) },
        { say: T('Asking for age now gives 8. The name stayed the same, and only what is inside changed.', 'Sekarang meminta age memberi 8. Namanya tetap sama, hanya isinya yang berubah.'), line: 2, frame: v([8], ['age'], [0], { i: 0, text: T('age → 8', 'age → 8') }) },
      ],
    },
    {
      title: T('Many boxes, many names', 'Banyak kotak, banyak nama'), summary: T('Names keep the boxes apart.', 'Nama menjaga kotak tetap terpisah.'),
      code: { js: ['let apples = 3;', 'let pears = 5;', 'let total = apples + pears;'], py: ['apples = 3', 'pears = 5', 'total = apples + pears'] },
      notes: [T('Makes a box named apples with 3 inside.', 'Membuat kotak bernama apples dengan angka 3 di dalamnya.'), T('Makes a second box named pears with 5 inside.', 'Membuat kotak kedua bernama pears dengan angka 5 di dalamnya.'), T('Adds the values inside apples and pears (3 + 5) and puts the answer, 8, in a new box named total.', 'Menjumlahkan isi apples dan pears (3 + 5) dan menaruh hasilnya, 8, di kotak baru bernama total.')],
      quiz: { q: T('apples holds 3 and pears holds 5. What does total hold after  total = apples + pears ?', 'apples berisi 3 dan pears berisi 5. Apa isi total setelah  total = apples + pears ?'), options: ['8', '35', '2'], answer: 0, why: T('The program adds the values inside the two boxes: 3 + 5 = 8.', 'Program menjumlahkan isi kedua kotak: 3 + 5 = 8.') },
      steps: [
        { say: T('We can have as many boxes as we like. Each one has its own name, so they never get mixed up.', 'Kita boleh punya kotak sebanyak yang kita mau. Masing-masing punya nama sendiri, jadi tidak akan tertukar.'), line: 0, frame: v([3], ['apples'], [0]) },
        { say: T('Here is a second box, named pears, with 5 inside.', 'Ini kotak kedua, bernama pears, dengan angka 5 di dalamnya.'), line: 1, frame: v([3, 5], ['apples', 'pears'], [1], { i: 1, text: T('new box', 'kotak baru') }) },
        { say: T('A program can use the names to do sums. apples + pears means: take what is inside both boxes and add it up.', 'Program bisa memakai nama untuk berhitung. apples + pears artinya: ambil isi kedua kotak lalu jumlahkan.'), line: 2, frame: v([3, 5], ['apples', 'pears'], [0, 1]) },
        { say: T('The answer, 8, goes into a third box named total.', 'Hasilnya, 8, masuk ke kotak ketiga bernama total.'), line: 2, frame: v([3, 5, 8], ['apples', 'pears', 'total'], [2], { i: 2, text: T('total holds 8', 'total berisi 8') }) },
      ],
    },
    {
      title: T('Numbers and words', 'Angka dan kata'), summary: T('A box can hold different kinds of things.', 'Kotak bisa menyimpan berbagai jenis hal.'),
      code: { js: ['let age = 7;', 'let greeting = "Hi";', 'console.log(greeting);'], py: ['age = 7', 'greeting = "Hi"', 'print(greeting)'] },
      notes: [T('Makes a box named age holding the number 7.', 'Membuat kotak bernama age yang berisi angka 7.'), T('Makes a box named greeting holding the word Hi. The quote marks show that it is text.', 'Membuat kotak bernama greeting yang berisi kata Hi. Tanda kutip menunjukkan bahwa itu teks.'), T('Shows what is inside greeting: Hi.', 'Menampilkan isi greeting: Hi.')],
      quiz: { q: T('What do the quote marks around "Hi" tell the computer?', 'Apa yang diberi tahu tanda kutip di sekitar "Hi" kepada komputer?'), options: [T('It is text, not the name of a box', 'Itu teks, bukan nama kotak'), T('It is a number', 'Itu angka'), T('It is a mistake', 'Itu sebuah kesalahan')], answer: 0, why: T('Quote marks mean text. Without them, Hi would look like the name of a box.', 'Tanda kutip berarti teks. Tanpa tanda kutip, Hi akan terlihat seperti nama sebuah kotak.') },
      steps: [
        { say: T('So far we stored numbers. A box can also hold words.', 'Sejauh ini kita menyimpan angka. Kotak juga bisa menyimpan kata.'), line: 0, frame: AGE7 },
        { say: T('Words go inside quote marks. The quotes tell the computer this is text, not the name of a box.', 'Kata ditulis di dalam tanda kutip. Tanda kutip memberi tahu komputer bahwa ini teks, bukan nama kotak.'), line: 1, frame: v([7, 'Hi'], ['age', 'greeting'], [1], { i: 1, text: T('text', 'teks') }) },
        { say: T('Asking for greeting gives back Hi. Numbers and text are two kinds of values, and programmers call these kinds data types.', 'Meminta greeting memberi kembali Hi. Angka dan teks adalah dua jenis nilai, dan programmer menyebut jenis-jenis ini tipe data.'), line: 2, frame: v([7, 'Hi'], ['age', 'greeting'], [1], { i: 1, text: T('greeting → Hi', 'greeting → Hi') }) },
      ],
    },
  ],
};

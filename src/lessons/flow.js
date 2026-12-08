import { T } from '../i18n.js';
import { programFlow } from './categories.js';

// If, loops and functions. Same step format as variables.js: named boxes, short steps.
// Python has no closing brace, so it keeps an empty line there to stay level with JavaScript.
const v = (cells, names, hi = [], label) => ({ cells, names, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });
const END = T('The end of the block. Python has no closing mark: it uses the spaces at the start of a line.', 'Akhir blok. Python tidak punya tanda penutup: ia memakai spasi di awal baris.');

export const flow = {
  category: programFlow, id: 'flow', diagram: 'variable', title: T('If, Loop, Function', 'If, Loop, Fungsi'),
  preview: v([1, 6], ['i', 'total'], [1]),
  blurb: T('Make your program choose, repeat and reuse.', 'Buat programmu memilih, mengulang, dan memakai ulang.'),
  lessons: [
    {
      title: T('Making a choice', 'Membuat pilihan'), summary: T('Do one thing or another with if.', 'Lakukan ini atau itu dengan if.'),
      code: {
        js: ['let age = 7;', 'if (age < 13) {', '  console.log("child");', '} else {', '  console.log("adult");', '}'],
        py: ['age = 7', 'if age < 13:', '    print("child")', 'else:', '    print("adult")', ''],
      },
      notes: [
        T('Makes a box named age holding 7.', 'Membuat kotak bernama age yang berisi 7.'),
        T('Asks: is age less than 13?', 'Bertanya: apakah age kurang dari 13?'),
        T('Runs only when the answer is yes. It shows child.', 'Dijalankan hanya bila jawabannya ya. Menampilkan child.'),
        T('else means "otherwise".', 'else berarti "kalau tidak".'),
        T('Runs only when the answer is no. It shows adult.', 'Dijalankan hanya bila jawabannya tidak. Menampilkan adult.'),
        END,
      ],
      quiz: { code: true, q: T('If the first line said age is 20, what would this program show?', 'Bila baris pertama berisi age 20, apa yang ditampilkan program ini?'), options: ['adult', 'child', T('Both', 'Keduanya')], answer: 0, why: T('20 is not less than 13, so the else part runs.', '20 tidak kurang dari 13, jadi bagian else yang dijalankan.') },
      steps: [
        S('Programs often need to choose. Here age holds 7.', 'Program sering perlu memilih. Di sini age berisi 7.', 0, v([7], ['age'], [0])),
        S('if asks a yes-or-no question: is age less than 13?', 'if mengajukan pertanyaan ya atau tidak: apakah age kurang dari 13?', 1, v([7], ['age'], [0], lab(0, '7 < 13: yes', '7 < 13: ya'))),
        S('The answer is yes, so the program runs the first part and shows child.', 'Jawabannya ya, jadi program menjalankan bagian pertama dan menampilkan child.', 2, v([7], ['age'], [0], lab(0, 'shows child', 'menampilkan child'))),
        S('The else part is for when the answer is no. This time it is skipped.', 'Bagian else dipakai bila jawabannya tidak. Kali ini dilewati.', 3, v([7], ['age'])),
        S('If age were 20, the program would skip child and show adult. Only one of the two ever runs.', 'Bila age 20, program melewati child dan menampilkan adult. Hanya salah satu yang dijalankan.', 4, v([20], ['age'], [0], lab(0, 'shows adult', 'menampilkan adult'))),
      ],
    },
    {
      title: T('Doing it again', 'Mengulanginya'), summary: T('Repeat work with a loop.', 'Ulangi pekerjaan dengan loop.'),
      code: {
        js: ['let total = 0;', 'for (let i = 1; i <= 3; i++) {', '  total = total + i;', '}', 'console.log(total);'],
        py: ['total = 0', 'for i in range(1, 4):', '    total = total + i', '', 'print(total)'],
      },
      notes: [
        T('Makes a box named total holding 0.', 'Membuat kotak bernama total yang berisi 0.'),
        T('Repeats with i being 1, then 2, then 3. In Python, range(1, 4) stops before 4. In JavaScript, i++ means add 1 to i.', 'Mengulang dengan i bernilai 1, lalu 2, lalu 3. Di Python, range(1, 4) berhenti sebelum 4. Di JavaScript, i++ berarti tambahkan 1 ke i.'),
        T('Adds i to total. This line runs once for each i.', 'Menambahkan i ke total. Baris ini dijalankan sekali untuk setiap i.'),
        END,
        T('Shows the total: 6.', 'Menampilkan totalnya: 6.'),
      ],
      quiz: { code: true, q: T('How many times does the line inside this loop run?', 'Berapa kali baris di dalam loop ini dijalankan?'), options: ['3', '1', '4'], answer: 0, why: T('i is 1, 2 and 3: three rounds.', 'i bernilai 1, 2, dan 3: tiga putaran.') },
      steps: [
        S('We want to add 1 + 2 + 3. We start with total holding 0.', 'Kita ingin menjumlahkan 1 + 2 + 3. Kita mulai dengan total berisi 0.', 0, v([0], ['total'], [0])),
        S('A for loop repeats some lines. The first time, i is 1.', 'Loop for mengulang beberapa baris. Putaran pertama, i bernilai 1.', 1, v([0, 1], ['total', 'i'], [1])),
        S('Inside the loop we add i to total: 0 + 1 is 1.', 'Di dalam loop kita menambahkan i ke total: 0 + 1 adalah 1.', 2, v([1, 1], ['total', 'i'], [0], lab(0, '0 + 1 = 1', '0 + 1 = 1'))),
        S('Back to the top: now i is 2, and total becomes 3.', 'Kembali ke atas: sekarang i bernilai 2, dan total menjadi 3.', 2, v([3, 2], ['total', 'i'], [0], lab(0, '1 + 2 = 3', '1 + 2 = 3'))),
        S('Once more: i is 3, and total becomes 6.', 'Sekali lagi: i bernilai 3, dan total menjadi 6.', 2, v([6, 3], ['total', 'i'], [0], lab(0, '3 + 3 = 6', '3 + 3 = 6'))),
        S('There are no more numbers, so the loop stops. We show total: 6.', 'Tidak ada angka lagi, jadi loop berhenti. Kita menampilkan total: 6.', 4, v([6], ['total'], [0], lab(0, 'shows 6', 'menampilkan 6'))),
      ],
    },
    {
      title: T('Your own command', 'Perintah buatanmu'), summary: T('Write once, use many times with a function.', 'Tulis sekali, pakai berkali-kali dengan fungsi.'),
      code: {
        js: ['function double(n) {', '  return n * 2;', '}', 'let a = double(4);', 'let b = double(10);', 'console.log(a + b);'],
        py: ['def double(n):', '    return n * 2', '', 'a = double(4)', 'b = double(10)', 'print(a + b)'],
      },
      notes: [
        T('Creates a function named double. n is the value you will give it.', 'Membuat fungsi bernama double. n adalah nilai yang akan kamu berikan.'),
        T('return hands the answer back: n times 2.', 'return mengembalikan jawabannya: n kali 2.'),
        END,
        T('Uses double with 4 and keeps the answer, 8, in a.', 'Memakai double dengan 4 dan menyimpan jawabannya, 8, di a.'),
        T('Uses it again with 10. b holds 20.', 'Memakainya lagi dengan 10. b berisi 20.'),
        T('Shows 8 + 20, which is 28.', 'Menampilkan 8 + 20, yaitu 28.'),
      ],
      quiz: { code: true, q: T('What does  double(5)  give back?', 'Apa hasil  double(5) ?'), options: ['10', '5', '7'], answer: 0, why: T('n is 5, and the function returns 5 times 2.', 'n bernilai 5, dan fungsi mengembalikan 5 kali 2.') },
      steps: [
        S('A function is a set of steps with a name. Here we create one called double. Nothing runs yet.', 'Fungsi adalah sekumpulan langkah yang diberi nama. Di sini kita membuat satu bernama double. Belum ada yang dijalankan.', 0, v([null], [''])),
        S('Inside, it takes a number n and gives back n times 2.', 'Di dalamnya, ia menerima angka n dan mengembalikan n kali 2.', 1, v([null], [''])),
        S('Writing double(4) runs the function with n as 4. The answer, 8, goes into a.', 'Menulis double(4) menjalankan fungsi dengan n bernilai 4. Jawabannya, 8, masuk ke a.', 3, v([8], ['a'], [0], lab(0, 'double(4) → 8', 'double(4) → 8'))),
        S('We can use it again with another number. double(10) gives 20.', 'Kita bisa memakainya lagi dengan angka lain. double(10) menghasilkan 20.', 4, v([8, 20], ['a', 'b'], [1], lab(1, 'double(10) → 20', 'double(10) → 20'))),
        S('We wrote the steps once and used them twice. Adding the answers shows 28.', 'Kita menulis langkahnya sekali dan memakainya dua kali. Menjumlahkan jawabannya menampilkan 28.', 5, v([8, 20], ['a', 'b'], [0, 1])),
      ],
    },
  ],
};

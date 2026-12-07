import { T } from '../i18n.js';
import { basics } from './categories.js';

// A variable is a box with a name: frames carry `names`, and the row diagram prints them under the boxes.
// Format: S(english, indonesian, codeLine, frame) is one step; the picture and the highlighted code line move together.
const v = (cells, names, hi = [], label) => ({ cells, names, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const variables = {
  category: basics, id: 'variables', diagram: 'variable', title: T('Variable', 'Variabel'),
  preview: v([7, 'Hi'], ['age', 'greeting'], [0]),
  blurb: T('A box with a name that holds a value.', 'Kotak bernama yang menyimpan sebuah nilai.'),
  lessons: [
    {
      title: T('A box with a name', 'Kotak bernama'), summary: T('How a program remembers something, and how it uses it.', 'Cara program mengingat sesuatu, dan cara memakainya.'),
      code: { js: ['let age = 7;', 'console.log(age);', 'console.log(age + 1);'], py: ['age = 7', 'print(age)', 'print(age + 1)'] },
      notes: [
        T('Makes a box named age and puts the number 7 inside. In JavaScript, let means "make a new box". Python needs no special word.', 'Membuat kotak bernama age dan menaruh angka 7 di dalamnya. Di JavaScript, let berarti "buat kotak baru". Python tidak perlu kata khusus.'),
        T('Looks inside the box named age and shows what is there: 7. The 7 stays in the box.', 'Melihat isi kotak bernama age dan menampilkannya: 7. Angka 7 tetap berada di dalam kotak.'),
        T('Works out age + 1, which is 8, and shows it. The box still holds 7, because nothing was put back into it.', 'Menghitung age + 1, yaitu 8, lalu menampilkannya. Kotaknya tetap berisi 7, karena tidak ada yang dimasukkan kembali.'),
      ],
      quiz: { q: T('After  console.log(age + 1)  has run, what does age hold?', 'Setelah  console.log(age + 1)  dijalankan, apa isi age?'), options: ['7', '8', T('Nothing', 'Kosong')], answer: 0, why: T('age + 1 only works out an answer to show. To change the box you must put a new value into it, like age = 8.', 'age + 1 hanya menghitung jawaban untuk ditampilkan. Untuk mengubah kotak, kamu harus memasukkan nilai baru, seperti age = 8.') },
      steps: [
        S('A program often needs to remember something: your age, a score, a name. It keeps it in a box. To find the box again later, the box has a name. Programmers call this a variable.', 'Program sering perlu mengingat sesuatu: umurmu, sebuah skor, sebuah nama. Ia menyimpannya di sebuah kotak. Agar kotak itu bisa ditemukan lagi, kotak itu diberi nama. Programmer menyebut ini variabel.', 0, v([7], ['age'])),
        S('Look at the first line. The name of the box is age, and the value we put inside is 7. The name goes on the left and the value on the right.', 'Lihat baris pertama. Nama kotaknya adalah age, dan nilai yang kita masukkan adalah 7. Nama di sebelah kiri dan nilai di sebelah kanan.', 0, v([7], ['age'], [0], lab(0, 'age holds 7', 'age berisi 7'))),
        S('The = sign does not mean "equals" like in maths. It means "put into". Read the line as: age gets the value 7.', 'Tanda = tidak berarti "sama dengan" seperti di matematika. Artinya "masukkan ke dalam". Bacalah baris itu sebagai: age mendapat nilai 7.', 0, v([7], ['age'], [0], lab(0, 'put 7 into age', 'masukkan 7 ke age'))),
        S('To use the box we write its name. console.log(age) looks inside the box named age and shows what is there: 7. Looking does not take the 7 out. It is still in the box.', 'Untuk memakai kotak, kita menulis namanya. console.log(age) melihat isi kotak bernama age dan menampilkannya: 7. Melihat tidak mengambil angka 7 keluar. Angka itu masih di dalam kotak.', 1, v([7], ['age'], [0], lab(0, 'shows 7', 'menampilkan 7'))),
        S('We can use the name inside a calculation too. age + 1 means: take what is in age, and add 1. That makes 8, and 8 is shown.', 'Kita juga bisa memakai nama dalam perhitungan. age + 1 artinya: ambil isi age, lalu tambah 1. Hasilnya 8, dan 8 ditampilkan.', 2, v([7], ['age'], [0], lab(0, 'age + 1 shows 8', 'age + 1 menampilkan 8'))),
        S('But look at the box: it still holds 7. We only worked out an answer and showed it. We never put the 8 back, so nothing in the box changed.', 'Tetapi lihat kotaknya: isinya masih 7. Kita hanya menghitung jawaban dan menampilkannya. Kita tidak pernah memasukkan 8 kembali, jadi isi kotak tidak berubah.', 2, v([7], ['age'], [0], lab(0, 'age is still 7', 'age tetap 7'))),
        S('Choose names that say what is inside: age is better than x. A name cannot have spaces or start with a digit, and capital letters count as different letters (Age and age are two different boxes).', 'Pilih nama yang menjelaskan isinya: age lebih baik daripada x. Nama tidak boleh berisi spasi atau diawali angka, dan huruf kapital dianggap berbeda (Age dan age adalah dua kotak berbeda).', 0, v([7], ['age'])),
      ],
    },
    {
      title: T('Changing and reusing values', 'Mengubah dan memakai ulang nilai'), summary: T('Why it is called a variable: its value can vary.', 'Kenapa disebut variabel: nilainya bisa berubah.'),
      code: { js: ['let score = 10;', 'score = score + 5;', 'console.log(score);'], py: ['score = 10', 'score = score + 5', 'print(score)'] },
      notes: [
        T('Makes a box named score with 10 inside.', 'Membuat kotak bernama score dengan angka 10 di dalamnya.'),
        T('First works out the right side: the 10 in score plus 5 is 15. Then it puts 15 into score. The old 10 is gone.', 'Pertama menghitung sisi kanan: angka 10 di score ditambah 5 adalah 15. Lalu memasukkan 15 ke score. Angka 10 yang lama hilang.'),
        T('Shows what is in score now: 15.', 'Menampilkan isi score sekarang: 15.'),
      ],
      quiz: { q: T('score holds 10. What does it hold after  score = score + 5 ?', 'score berisi 10. Apa isinya setelah  score = score + 5 ?'), options: ['10', '15', '5'], answer: 1, why: T('The right side is worked out first (10 + 5 = 15), and then 15 is put into score, replacing the 10.', 'Sisi kanan dihitung lebih dulu (10 + 5 = 15), lalu 15 dimasukkan ke score, menggantikan angka 10.') },
      steps: [
        S('Here is a game score, kept in a box named score. It starts at 10.', 'Ini skor sebuah permainan, disimpan di kotak bernama score. Skornya mulai dari 10.', 0, v([10], ['score'], [0])),
        S('The player earns 5 points. We want the box to hold 15 now. The line score = score + 5 does this in two moves, and the order matters.', 'Pemain mendapat 5 poin. Kita ingin kotaknya berisi 15 sekarang. Baris score = score + 5 melakukannya dalam dua langkah, dan urutannya penting.', 1, v([10], ['score'], [0])),
        S('Move 1: work out the right side first. Take what is in score, 10, and add 5. That gives 15, and the program holds the answer for a moment.', 'Langkah 1: hitung sisi kanan lebih dulu. Ambil isi score, yaitu 10, lalu tambah 5. Hasilnya 15, dan program menyimpan jawaban itu sebentar.', 1, v([10], ['score'], [0], lab(0, 'works out 10 + 5', 'menghitung 10 + 5'))),
        S('Move 2: put the answer into the box on the left. The 15 goes into score and replaces the 10. The 10 is gone for good.', 'Langkah 2: masukkan jawabannya ke kotak di sebelah kiri. Angka 15 masuk ke score dan menggantikan 10. Angka 10 hilang selamanya.', 1, v([15], ['score'], [0], lab(0, 'was 10', 'tadinya 10'))),
        S('Now asking for score gives 15. The name stayed the same and only the contents changed. This is why it is called a variable: its value can vary.', 'Sekarang meminta score memberi 15. Namanya tetap sama dan hanya isinya yang berubah. Itu sebabnya disebut variabel: nilainya bisa bervariasi.', 2, v([15], ['score'], [0], lab(0, 'score → 15', 'score → 15'))),
        S('This pattern is everywhere: a counter goes up by 1, a bank balance goes down, a timer ticks. Each is a box whose value is replaced again and again.', 'Pola ini ada di mana-mana: penghitung naik 1, saldo bank berkurang, timer berdetak. Masing-masing adalah kotak yang isinya terus diganti.', 2, v([15], ['score'], [0])),
      ],
    },
    {
      title: T('Many boxes working together', 'Banyak kotak bekerja bersama'), summary: T('Using names in sums, and a trap to avoid.', 'Memakai nama dalam perhitungan, dan jebakan yang perlu dihindari.'),
      code: { js: ['let apples = 3;', 'let pears = 5;', 'let total = apples + pears;', 'apples = 10;'], py: ['apples = 3', 'pears = 5', 'total = apples + pears', 'apples = 10'] },
      notes: [
        T('Makes a box named apples with 3 inside.', 'Membuat kotak bernama apples dengan angka 3 di dalamnya.'),
        T('Makes a second box named pears with 5 inside.', 'Membuat kotak kedua bernama pears dengan angka 5 di dalamnya.'),
        T('Adds the values inside apples and pears (3 + 5) and puts the answer, 8, in a new box named total.', 'Menjumlahkan isi apples dan pears (3 + 5) dan menaruh hasilnya, 8, di kotak baru bernama total.'),
        T('Puts 10 into apples, replacing the 3. The box total is not touched.', 'Memasukkan 10 ke apples, menggantikan angka 3. Kotak total tidak disentuh.'),
      ],
      quiz: { q: T('After  apples = 10  runs, what does total hold?', 'Setelah  apples = 10  dijalankan, apa isi total?'), options: ['8', '15', '10'], answer: 0, why: T('total was worked out earlier and stored as 8. It keeps that answer. It does not follow apples around.', 'total sudah dihitung sebelumnya dan disimpan sebagai 8. Ia mempertahankan jawaban itu. Ia tidak ikut berubah mengikuti apples.') },
      steps: [
        S('We can have as many boxes as we like. Each has its own name, so they never get mixed up. The first one is apples, holding 3.', 'Kita boleh punya kotak sebanyak yang kita mau. Masing-masing punya nama sendiri, jadi tidak akan tertukar. Yang pertama adalah apples, berisi 3.', 0, v([3], ['apples'], [0])),
        S('A second box, named pears, holds 5. The two boxes are separate: changing one never changes the other.', 'Kotak kedua, bernama pears, berisi 5. Kedua kotak itu terpisah: mengubah yang satu tidak pernah mengubah yang lain.', 1, v([3, 5], ['apples', 'pears'], [1], lab(1, 'new box', 'kotak baru'))),
        S('A program can use the names to do sums. apples + pears means: take what is inside both boxes and add it up.', 'Program bisa memakai nama untuk berhitung. apples + pears artinya: ambil isi kedua kotak lalu jumlahkan.', 2, v([3, 5], ['apples', 'pears'], [0, 1])),
        S('The answer, 8, goes into a third box named total.', 'Hasilnya, 8, masuk ke kotak ketiga bernama total.', 2, v([3, 5, 8], ['apples', 'pears', 'total'], [2], lab(2, 'total holds 8', 'total berisi 8'))),
        S('Now a trap. We put 10 into apples, so the first box changes from 3 to 10. What happens to total?', 'Sekarang sebuah jebakan. Kita memasukkan 10 ke apples, jadi kotak pertama berubah dari 3 menjadi 10. Apa yang terjadi pada total?', 3, v([10, 5, 8], ['apples', 'pears', 'total'], [0], lab(0, 'was 3', 'tadinya 3'))),
        S('Nothing. total still holds 8. It stored the answer from that moment and does not remember the recipe. To get the new sum, we would have to run the total line again.', 'Tidak ada. total tetap berisi 8. Ia menyimpan jawaban pada saat itu dan tidak mengingat resepnya. Untuk mendapat jumlah yang baru, kita harus menjalankan lagi baris total.', 3, v([10, 5, 8], ['apples', 'pears', 'total'], [2], lab(2, 'still 8', 'tetap 8'))),
        S('So far our boxes held numbers. A box can hold other kinds of values too, like words or true and false. The next topics look at each kind, called data types.', 'Sejauh ini kotak kita berisi angka. Kotak juga bisa menyimpan jenis nilai lain, seperti kata atau true dan false. Topik berikutnya membahas tiap jenis, yang disebut tipe data.', 3, v([10, 5, 8], ['apples', 'pears', 'total'])),
      ],
    },
  ],
};

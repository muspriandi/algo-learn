import { T } from '../i18n.js';
import { dataType } from './categories.js';

// The data types (integer, float, boolean, character). Same step format as variables.js: named boxes, `names` under each box.
const v = (cells, names, hi = [], label) => ({ cells, names, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const integers = {
  category: dataType, id: 'integers', diagram: 'variable', title: T('Integer', 'Integer'),
  preview: v([3, -2], ['apples', 'temp'], [0]),
  blurb: T('Whole numbers, positive or negative.', 'Bilangan bulat, positif atau negatif.'),
  lessons: [
    {
      title: T('Whole numbers and sums', 'Bilangan bulat dan penjumlahan'), summary: T('What an integer is, and what you can do with one.', 'Apa itu integer, dan apa yang bisa dilakukan dengannya.'),
      code: { js: ['let apples = 3;', 'let temp = -2;', 'let total = apples + 4;', 'let product = apples * 2;'], py: ['apples = 3', 'temp = -2', 'total = apples + 4', 'product = apples * 2'] },
      notes: [
        T('Makes a box named apples holding the whole number 3.', 'Membuat kotak bernama apples yang berisi bilangan bulat 3.'),
        T('Makes a box named temp holding -2. Whole numbers can be below zero too.', 'Membuat kotak bernama temp yang berisi -2. Bilangan bulat juga bisa di bawah nol.'),
        T('Adds 4 to the 3 in apples and keeps the answer, 7, in a new box named total.', 'Menambah 4 ke angka 3 di apples dan menyimpan hasilnya, 7, di kotak baru bernama total.'),
        T('Multiplies the 3 in apples by 2. The star * means times. The answer, 6, goes in product.', 'Mengalikan angka 3 di apples dengan 2. Tanda bintang * berarti kali. Hasilnya, 6, masuk ke product.'),
      ],
      quiz: { q: T('apples holds 3. What is  apples * 2 ?', 'apples berisi 3. Berapa  apples * 2 ?'), options: ['5', '6', '32'], answer: 1, why: T('The star * means multiply: 3 times 2 is 6. Adding would use +, which gives 5.', 'Tanda bintang * berarti kali: 3 kali 2 adalah 6. Penjumlahan memakai +, yang memberi 5.') },
      steps: [
        S('Programmers have a name for whole numbers like 1, 42 or 0: integers. An integer never has a decimal point. Here the box apples holds the integer 3.', 'Programmer punya nama untuk bilangan bulat seperti 1, 42, atau 0: integer. Integer tidak pernah punya titik desimal. Di sini kotak apples berisi integer 3.', 0, v([3], ['apples'], [0], lab(0, 'integer', 'integer'))),
        S('Integers can also be below zero. A temperature of -2 degrees is still a whole number. The minus sign is part of the number.', 'Integer juga bisa di bawah nol. Suhu -2 derajat tetap merupakan bilangan bulat. Tanda minus adalah bagian dari angka itu.', 1, v([3, -2], ['apples', 'temp'], [1], lab(1, 'still an integer', 'tetap integer'))),
        S('We use integers to count things: apples, steps, people, points. If you can count it in whole pieces, an integer is the right fit. Half an apple is not an integer.', 'Kita memakai integer untuk menghitung: apel, langkah, orang, poin. Kalau bisa dihitung dalam potongan utuh, integer cocok. Setengah apel bukan integer.', 1, v([3, -2], ['apples', 'temp'])),
        S('We can do sums with integers. apples + 4 takes the 3 from the box, adds 4, and the answer 7 goes into a new box named total. apples itself is untouched.', 'Kita bisa berhitung dengan integer. apples + 4 mengambil angka 3 dari kotak, menambah 4, dan hasilnya 7 masuk ke kotak baru bernama total. apples sendiri tidak berubah.', 2, v([3, -2, 7], ['apples', 'temp', 'total'], [2], lab(2, 'total: 7', 'total: 7'))),
        S('The star means times. apples * 2 is 3 times 2, which is 6. The other signs are - for taking away, and + for adding.', 'Tanda bintang berarti kali. apples * 2 adalah 3 kali 2, yaitu 6. Tanda lainnya adalah - untuk mengurang, dan + untuk menjumlah.', 3, v([3, -2, 7, 6], ['apples', 'temp', 'total', 'product'], [3], lab(3, 'product: 6', 'product: 6'))),
        S('Adding, taking away and multiplying whole numbers always gives a whole number back. Division is the tricky one, and it gets its own lesson.', 'Menjumlah, mengurang, dan mengalikan bilangan bulat selalu menghasilkan bilangan bulat. Pembagian adalah yang rumit, dan ia punya pelajaran sendiri.', 3, v([3, -2, 7, 6], ['apples', 'temp', 'total', 'product'])),
      ],
    },
    {
      title: T('Sharing and leftovers', 'Berbagi dan sisa'), summary: T('Division with whole numbers, and the remainder.', 'Pembagian dengan bilangan bulat, dan sisa bagi.'),
      code: { js: ['let sweets = 7;', 'let each = Math.floor(sweets / 2);', 'let left = sweets % 2;', 'let check = each * 2 + left;'], py: ['sweets = 7', 'each = sweets // 2', 'left = sweets % 2', 'check = each * 2 + left'] },
      notes: [
        T('Makes a box named sweets holding 7.', 'Membuat kotak bernama sweets yang berisi 7.'),
        T('Shares 7 sweets between 2 friends and keeps only the whole part. JavaScript uses Math.floor(7 / 2), Python uses 7 // 2. Each friend gets 3.', 'Membagi 7 permen untuk 2 teman dan hanya mengambil bagian utuhnya. JavaScript memakai Math.floor(7 / 2), Python memakai 7 // 2. Tiap teman mendapat 3.'),
        T('Finds what is left over after sharing, called the remainder. The % sign gives 1.', 'Mencari yang tersisa setelah dibagi, disebut sisa bagi. Tanda % memberi 1.'),
        T('Puts the pieces back together: 3 each for 2 friends, plus 1 left, is 7 again.', 'Menyatukan kembali potongannya: 3 untuk tiap dari 2 teman, ditambah sisa 1, menjadi 7 lagi.'),
      ],
      quiz: { q: T('What is  9 % 2 ?', 'Berapa  9 % 2 ?'), options: ['4', '1', '0'], answer: 1, why: T('2 goes into 9 four times (that is 8), and 1 is left over. So 9 % 2 is 1.', '2 muat 4 kali di dalam 9 (yaitu 8), dan tersisa 1. Jadi 9 % 2 adalah 1.') },
      steps: [
        S('We have 7 sweets to share between 2 friends. Sweets cannot be cut into pieces, so we want whole numbers.', 'Kita punya 7 permen untuk dibagi ke 2 teman. Permen tidak bisa dipotong, jadi kita ingin bilangan bulat.', 0, v([7], ['sweets'], [0])),
        S('A plain division of 7 by 2 gives 3.5, which is not a whole number. It is a float, a number with a decimal point. A friend cannot be given half a sweet in this story.', 'Pembagian biasa 7 dengan 2 menghasilkan 3.5, yang bukan bilangan bulat. Itu adalah float, angka dengan titik desimal. Dalam cerita ini, teman tidak bisa diberi setengah permen.', 1, v([7, 3.5], ['sweets', 'half'], [1], lab(1, 'a float, not whole', 'float, bukan bulat'))),
        S('So we ask for the whole part only. JavaScript writes Math.floor(7 / 2), and Python writes 7 // 2. Each friend gets 3 whole sweets.', 'Jadi kita hanya meminta bagian utuhnya. JavaScript menulis Math.floor(7 / 2), dan Python menulis 7 // 2. Tiap teman mendapat 3 permen utuh.', 1, v([7, 3], ['sweets', 'each'], [1], lab(1, 'each gets 3', 'tiap orang 3'))),
        S('Two friends times 3 sweets is 6, so one sweet is left over. The % sign gives exactly that leftover, called the remainder: 7 % 2 is 1.', 'Dua teman kali 3 permen adalah 6, jadi satu permen tersisa. Tanda % memberi tepat sisa itu, yang disebut sisa bagi: 7 % 2 adalah 1.', 2, v([7, 3, 1], ['sweets', 'each', 'left'], [2], lab(2, 'left over: 1', 'sisa: 1'))),
        S('The pieces fit back together: each * 2 + left is 3 * 2 + 1, which is 7, the number we started with. Whole part and remainder always add back up.', 'Potongannya bisa disatukan lagi: each * 2 + left adalah 3 * 2 + 1, yaitu 7, angka tempat kita mulai. Bagian utuh dan sisa selalu menjumlah kembali.', 3, v([7, 3, 1, 7], ['sweets', 'each', 'left', 'check'], [3], lab(3, 'back to 7', 'kembali ke 7'))),
        S('The remainder is handy. n % 2 is 0 for even numbers and 1 for odd ones, so programs use it to tell odd from even, or to do something every 5th time.', 'Sisa bagi sangat berguna. n % 2 adalah 0 untuk bilangan genap dan 1 untuk ganjil, jadi program memakainya untuk membedakan ganjil dan genap, atau melakukan sesuatu setiap kali ke-5.', 2, v([7, 3, 1, 7], ['sweets', 'each', 'left', 'check'])),
      ],
    },
  ],
};

export const floats = {
  category: dataType, id: 'floats', diagram: 'variable', title: T('Float', 'Float'),
  preview: v([2.5, 0.75], ['price', 'weight'], [0]),
  blurb: T('Numbers with a decimal point.', 'Bilangan dengan titik desimal.'),
  lessons: [
    {
      title: T('Numbers with a point', 'Angka dengan titik'), summary: T('What a float is, and how sums with decimals work.', 'Apa itu float, dan cara berhitung dengan desimal.'),
      code: { js: ['let price = 2.5;', 'let extra = 1.25;', 'let total = price + extra;', 'let half = total / 2;'], py: ['price = 2.5', 'extra = 1.25', 'total = price + extra', 'half = total / 2'] },
      notes: [
        T('Makes a box named price holding 2.5.', 'Membuat kotak bernama price yang berisi 2.5.'),
        T('Makes a box named extra holding 1.25.', 'Membuat kotak bernama extra yang berisi 1.25.'),
        T('Adds the two boxes: 2.5 + 1.25 is 3.75, kept in total.', 'Menjumlahkan kedua kotak: 2.5 + 1.25 adalah 3.75, disimpan di total.'),
        T('Divides total by 2 to get half of it: 1.875. The slash / means divide.', 'Membagi total dengan 2 untuk mendapat setengahnya: 1.875. Tanda garis miring / berarti bagi.'),
      ],
      quiz: { q: T('Which of these is a float?', 'Mana di antara ini yang merupakan float?'), options: ['3.14', '3', '"3.14"'], answer: 0, why: T('A float has a decimal point. 3 is an integer, and "3.14" in quotes is text.', 'Float punya titik desimal. 3 adalah integer, dan "3.14" dalam tanda kutip adalah teks.') },
      steps: [
        S('Prices, weights and distances are often not whole numbers. A coffee can cost 2.5 dollars. Whole numbers are not enough, so we need numbers with a decimal point.', 'Harga, berat, dan jarak sering kali bukan bilangan bulat. Secangkir kopi bisa berharga 2,5 dolar. Bilangan bulat tidak cukup, jadi kita butuh angka dengan titik desimal.', 0, v([2.5], ['price'], [0])),
        S('Numbers with a decimal point are called floats, short for floating point. 2.5 is a float, and so is 1.25 in the second box.', 'Angka dengan titik desimal disebut float, singkatan dari floating point. 2.5 adalah float, begitu juga 1.25 di kotak kedua.', 1, v([2.5, 1.25], ['price', 'extra'], [1], lab(1, 'float', 'float'))),
        S('In code we always write the decimal point as a dot, never a comma: 2.5, not 2,5. A comma means something else to a computer.', 'Di kode kita selalu menulis titik desimal sebagai titik, bukan koma: 2.5, bukan 2,5. Bagi komputer, koma berarti hal lain.', 1, v([2.5, 1.25], ['price', 'extra'])),
        S('Adding floats works just like adding integers. 2.5 + 1.25 is 3.75, and the answer goes into a new box named total.', 'Menjumlahkan float sama seperti menjumlahkan integer. 2.5 + 1.25 adalah 3.75, dan hasilnya masuk ke kotak baru bernama total.', 2, v([2.5, 1.25, 3.75], ['price', 'extra', 'total'], [2], lab(2, 'total: 3.75', 'total: 3.75'))),
        S('Dividing with a slash gives a float, even when the numbers you started with look whole. Half of 3.75 is 1.875.', 'Membagi dengan garis miring menghasilkan float, bahkan bila angka awalnya terlihat bulat. Setengah dari 3.75 adalah 1.875.', 3, v([2.5, 1.25, 3.75, 1.875], ['price', 'extra', 'total', 'half'], [3], lab(3, 'half: 1.875', 'half: 1.875'))),
        S('Mixing is fine: a float and an integer in one sum give a float, for example 2 + 0.5 is 2.5. Use floats for measuring, and integers for counting.', 'Mencampur itu boleh: float dan integer dalam satu penjumlahan menghasilkan float, misalnya 2 + 0.5 adalah 2.5. Pakai float untuk mengukur, dan integer untuk menghitung.', 3, v([2.5, 1.25, 3.75, 1.875], ['price', 'extra', 'total', 'half'])),
      ],
    },
    {
      title: T('Almost exact', 'Hampir tepat'), summary: T('Why computers sometimes round a little, and what to do.', 'Kenapa komputer kadang membulatkan sedikit, dan apa yang dilakukan.'),
      code: { js: ['let a = 0.1;', 'let b = 0.2;', 'let total = a + b;', 'console.log(total);', 'console.log(total.toFixed(2));'], py: ['a = 0.1', 'b = 0.2', 'total = a + b', 'print(total)', 'print(round(total, 2))'] },
      notes: [
        T('Makes a box named a holding 0.1.', 'Membuat kotak bernama a yang berisi 0.1.'),
        T('Makes a box named b holding 0.2.', 'Membuat kotak bernama b yang berisi 0.2.'),
        T('Adds them. You would expect exactly 0.3.', 'Menjumlahkannya. Kamu pasti mengira hasilnya tepat 0.3.'),
        T('Shows the answer: 0.30000000000000004, a tiny bit more than 0.3.', 'Menampilkan hasilnya: 0.30000000000000004, sedikit lebih besar dari 0.3.'),
        T('Rounds to 2 decimal places before showing it. JavaScript shows 0.30 and Python shows 0.3.', 'Membulatkan ke 2 angka desimal sebelum menampilkannya. JavaScript menampilkan 0.30 dan Python menampilkan 0.3.'),
      ],
      quiz: { q: T('Why can  0.1 + 0.2  print 0.30000000000000004?', 'Kenapa  0.1 + 0.2  bisa menampilkan 0.30000000000000004?'), options: [T('Computers store decimals as very close approximations', 'Komputer menyimpan desimal sebagai perkiraan yang sangat dekat'), T('The computer made a random mistake', 'Komputer membuat kesalahan acak'), T('Because 0.1 is an integer', 'Karena 0.1 adalah integer')], answer: 0, why: T('Many decimals cannot be stored perfectly, so a tiny difference can appear. It is normal in every language.', 'Banyak desimal tidak bisa disimpan dengan sempurna, jadi selisih kecil bisa muncul. Ini normal di semua bahasa.') },
      steps: [
        S('Here is something surprising about floats. We make two small boxes, 0.1 and 0.2.', 'Ini hal yang mengejutkan tentang float. Kita membuat dua kotak kecil, 0.1 dan 0.2.', 1, v([0.1, 0.2], ['a', 'b'], [0, 1])),
        S('Add them and you would expect exactly 0.3. That is what a calculator on paper would say.', 'Jumlahkan dan kamu pasti mengira hasilnya tepat 0.3. Itulah yang akan dikatakan kalkulator di kertas.', 2, v([0.1, 0.2, 0.3], ['a', 'b', 'total'], [2], lab(2, 'expected 0.3', 'dikira 0.3'))),
        S('But the computer shows 0.30000000000000004, a tiny bit more than 0.3.', 'Tetapi komputer menampilkan 0.30000000000000004, sedikit lebih besar dari 0.3.', 3, v([0.1, 0.2, '0.3…'], ['a', 'b', 'total'], [2], lab(2, 'really 0.30000000000000004', 'sebenarnya 0.30000000000000004'))),
        S('Why? A computer stores numbers using only 0s and 1s, and 0.1 cannot be written exactly that way. It is like writing one third in decimals: 0.3333 and so on, never quite exact. The computer keeps the closest number it can.', 'Kenapa? Komputer menyimpan angka hanya dengan 0 dan 1, dan 0.1 tidak bisa ditulis tepat dengan cara itu. Seperti menulis sepertiga dalam desimal: 0.3333 dan seterusnya, tidak pernah tepat. Komputer menyimpan angka terdekat yang bisa ia pakai.', 3, v([0.1, 0.2, '0.3…'], ['a', 'b', 'total'])),
        S('This is normal in every programming language, so it is not a bug. When you show a result, you can round it. toFixed(2) in JavaScript and round(total, 2) in Python keep 2 decimal places.', 'Ini normal di semua bahasa pemrograman, jadi bukan bug. Saat menampilkan hasil, kamu bisa membulatkannya. toFixed(2) di JavaScript dan round(total, 2) di Python menyimpan 2 angka desimal.', 4, v([0.1, 0.2, 0.3], ['a', 'b', 'total'], [2], lab(2, 'rounded: 0.3', 'dibulatkan: 0.3'))),
        S('For money, careful programmers go one step further: they count in whole cents with integers (250 cents, not 2.50 dollars), so no tiny differences can creep in.', 'Untuk uang, programmer yang teliti melangkah lebih jauh: mereka menghitung dalam sen utuh dengan integer (250 sen, bukan 2,50 dolar), supaya tidak ada selisih kecil yang menyelinap.', 4, v([0.1, 0.2, 0.3], ['a', 'b', 'total'])),
      ],
    },
  ],
};

export const booleans = {
  category: dataType, id: 'booleans', diagram: 'variable', title: T('Boolean', 'Boolean'),
  preview: v([true, false], ['sunny', 'warm'], [0]),
  blurb: T('Only two values: true or false.', 'Hanya dua nilai: true atau false.'),
  lessons: [
    {
      title: T('True, false and comparisons', 'True, false, dan perbandingan'), summary: T('Yes-or-no answers, and the questions that make them.', 'Jawaban ya atau tidak, dan pertanyaan yang menghasilkannya.'),
      code: { js: ['let age = 7;', 'let child = age < 13;', 'let voter = age >= 18;', 'let same = age === 7;'], py: ['age = 7', 'child = age < 13', 'voter = age >= 18', 'same = age == 7'] },
      notes: [
        T('Makes a box named age holding 7.', 'Membuat kotak bernama age yang berisi 7.'),
        T('Asks: is age less than 13? The answer is true, kept in child.', 'Bertanya: apakah age kurang dari 13? Jawabannya true, disimpan di child.'),
        T('Asks: is age 18 or more? The answer is false, kept in voter.', 'Bertanya: apakah age 18 atau lebih? Jawabannya false, disimpan di voter.'),
        T('Asks: is age exactly 7? The answer is true. JavaScript writes === for this question, and Python writes ==.', 'Bertanya: apakah age tepat 7? Jawabannya true. JavaScript menulis === untuk pertanyaan ini, dan Python menulis ==.'),
      ],
      quiz: { q: T('How many different values can a boolean hold?', 'Berapa banyak nilai berbeda yang bisa disimpan sebuah boolean?'), options: ['2', '10', T('Any number', 'Angka apa saja')], answer: 0, why: T('A boolean is either true or false: just two values.', 'Boolean hanya true atau false: cuma dua nilai.') },
      steps: [
        S('Some questions have only two answers: yes or no. Is it raining? Is the door open? A box can hold exactly that kind of answer. We start with an age.', 'Beberapa pertanyaan hanya punya dua jawaban: ya atau tidak. Apakah sedang hujan? Apakah pintunya terbuka? Sebuah kotak bisa menyimpan jawaban seperti itu. Kita mulai dengan sebuah umur.', 0, v([7], ['age'], [0])),
        S('The < sign asks: is age smaller than 13? Yes, 7 is smaller. The answer is the value true, and it goes into a box named child.', 'Tanda < bertanya: apakah age lebih kecil dari 13? Ya, 7 lebih kecil. Jawabannya adalah nilai true, dan masuk ke kotak bernama child.', 1, v([7, true], ['age', 'child'], [1], lab(1, '7 < 13: true', '7 < 13: true'))),
        S('This kind of value is called a boolean. It can only be true or false, with nothing in between.', 'Nilai seperti ini disebut boolean. Ia hanya bisa true atau false, tidak ada yang di antaranya.', 1, v([7, true], ['age', 'child'], [1], lab(1, 'boolean', 'boolean'))),
        S('The >= sign asks: is age 18 or more? No, 7 is not. The answer false goes into voter. The other signs are > (more than), <= (at most) and < (less than).', 'Tanda >= bertanya: apakah age 18 atau lebih? Tidak, 7 bukan. Jawaban false masuk ke voter. Tanda lainnya adalah > (lebih dari), <= (paling banyak) dan < (kurang dari).', 2, v([7, true, false], ['age', 'child', 'voter'], [2], lab(2, '7 >= 18: false', '7 >= 18: false'))),
        S('To ask "is it exactly equal?" we cannot use a single =, because that already means "put into". JavaScript writes three equal signs (===) and Python writes two (==). age === 7 is true.', 'Untuk bertanya "apakah tepat sama?" kita tidak bisa memakai satu =, karena itu sudah berarti "masukkan ke dalam". JavaScript menulis tiga tanda sama dengan (===) dan Python menulis dua (==). age === 7 bernilai true.', 3, v([7, true, false, true], ['age', 'child', 'voter', 'same'], [3], lab(3, 'same: true', 'same: true'))),
        S('Booleans are values like any others: they sit in boxes and can be used later. Python writes True and False with a capital letter, and JavaScript uses small letters. Programs use booleans to decide what to do next.', 'Boolean adalah nilai seperti yang lain: ia ada di kotak dan bisa dipakai nanti. Python menulis True dan False dengan huruf kapital, dan JavaScript memakai huruf kecil. Program memakai boolean untuk memutuskan apa yang dilakukan berikutnya.', 3, v([7, true, false, true], ['age', 'child', 'voter', 'same'])),
      ],
    },
    {
      title: T('And, or, not', 'Dan, atau, bukan'), summary: T('Combining true and false answers.', 'Menggabungkan jawaban true dan false.'),
      code: { js: ['let sunny = true;', 'let warm = false;', 'let beach = sunny && warm;', 'let walk = sunny || warm;', 'let indoors = !sunny;'], py: ['sunny = True', 'warm = False', 'beach = sunny and warm', 'walk = sunny or warm', 'indoors = not sunny'] },
      notes: [
        T('Makes a box named sunny holding true.', 'Membuat kotak bernama sunny yang berisi true.'),
        T('Makes a box named warm holding false.', 'Membuat kotak bernama warm yang berisi false.'),
        T('"and" needs both to be true. Sunny is true but warm is false, so beach is false. JavaScript writes and as &&.', '"and" butuh keduanya true. Sunny true tapi warm false, jadi beach bernilai false. JavaScript menulis and sebagai &&.'),
        T('"or" needs at least one to be true. Sunny is true, so walk is true. JavaScript writes or as ||.', '"or" butuh setidaknya satu yang true. Sunny true, jadi walk bernilai true. JavaScript menulis or sebagai ||.'),
        T('"not" flips the answer. Sunny is true, so indoors is false. JavaScript writes not as !.', '"not" membalik jawaban. Sunny true, jadi indoors bernilai false. JavaScript menulis not sebagai !.'),
      ],
      quiz: { q: T('sunny is true and warm is false. What is  sunny and warm ?', 'sunny bernilai true dan warm bernilai false. Apa hasil  sunny and warm ?'), options: ['true', 'false', T('Both', 'Keduanya')], answer: 1, why: T('"and" needs both sides to be true, and warm is false.', '"and" butuh kedua sisi bernilai true, dan warm bernilai false.') },
      steps: [
        S('We can join two yes-or-no answers into one. Today it is sunny, so sunny holds true.', 'Kita bisa menggabungkan dua jawaban ya atau tidak menjadi satu. Hari ini cerah, jadi sunny berisi true.', 0, v([true], ['sunny'], [0])),
        S('But it is not warm, so warm holds false. Now we have two answers to combine.', 'Tetapi tidak hangat, jadi warm berisi false. Sekarang kita punya dua jawaban untuk digabung.', 1, v([true, false], ['sunny', 'warm'], [1], lab(1, 'not warm', 'tidak hangat'))),
        S('"and" means both must be true. Going to the beach needs sunny and warm. Sunny is true but warm is false, so the answer is false.', '"and" artinya keduanya harus true. Pergi ke pantai butuh cerah dan hangat. Sunny true tetapi warm false, jadi jawabannya false.', 2, v([true, false, false], ['sunny', 'warm', 'beach'], [2], lab(2, 'and: false', 'and: false'))),
        S('"or" means at least one must be true. A walk needs sunny or warm. Sunny is true, so that is enough: the answer is true.', '"or" artinya setidaknya satu harus true. Jalan-jalan butuh cerah atau hangat. Sunny true, itu sudah cukup: jawabannya true.', 3, v([true, false, false, true], ['sunny', 'warm', 'beach', 'walk'], [3], lab(3, 'or: true', 'or: true'))),
        S('"not" flips an answer: true becomes false, and false becomes true. Staying indoors is not sunny. Sunny is true, so the answer is false.', '"not" membalik sebuah jawaban: true menjadi false, dan false menjadi true. Berada di dalam ruangan adalah bukan cerah. Sunny true, jadi jawabannya false.', 4, v([true, false, false, true, false], ['sunny', 'warm', 'beach', 'walk', 'indoors'], [4], lab(4, 'not: false', 'not: false'))),
        S('Remember: and is strict (both), or is easy (one is enough), not flips. Programs combine these to make decisions, like "if it is sunny and warm, go to the beach".', 'Ingat: and ketat (keduanya), or longgar (satu cukup), not membalik. Program menggabungkannya untuk mengambil keputusan, seperti "kalau cerah dan hangat, pergi ke pantai".', 4, v([true, false, false, true, false], ['sunny', 'warm', 'beach', 'walk', 'indoors'])),
      ],
    },
  ],
};

export const characters = {
  category: dataType, id: 'characters', diagram: 'variable', title: T('Character', 'Character'),
  preview: v(['A', '7'], ['letter', 'digit'], [0]),
  blurb: T('A single letter, digit or symbol, and text made of them.', 'Satu huruf, angka, atau simbol, dan teks yang dibuat darinya.'),
  lessons: [
    {
      title: T('Characters and text', 'Karakter dan teks'), summary: T('One character, and how a row of them makes a string.', 'Satu karakter, dan bagaimana barisannya membentuk string.'),
      code: { js: ['let letter = "A";', 'let digit = "7";', 'let word = "CAT";', 'let first = word[0];'], py: ['letter = "A"', 'digit = "7"', 'word = "CAT"', 'first = word[0]'] },
      notes: [
        T('Makes a box named letter holding the character A.', 'Membuat kotak bernama letter yang berisi karakter A.'),
        T('Makes a box named digit holding the character 7. It is text, not the number 7.', 'Membuat kotak bernama digit yang berisi karakter 7. Itu teks, bukan angka 7.'),
        T('Makes a box named word holding the text CAT: three characters in a row.', 'Membuat kotak bernama word yang berisi teks CAT: tiga karakter berderet.'),
        T('Takes the character at position 0, the first one: C.', 'Mengambil karakter di posisi 0, yang pertama: C.'),
      ],
      quiz: { q: T('In "CAT", which character is  word[1] ?', 'Pada "CAT", karakter mana yang merupakan  word[1] ?'), options: ['C', 'A', 'T'], answer: 1, why: T('Counting starts at 0: C is 0, A is 1, T is 2.', 'Hitungan dimulai dari 0: C adalah 0, A adalah 1, T adalah 2.') },
      steps: [
        S('A character is one single letter, digit or symbol, like A, 7 or !. We write it inside quote marks, so the computer knows it is text and not the name of a box.', 'Karakter adalah satu huruf, angka, atau simbol, seperti A, 7, atau !. Kita menuliskannya di dalam tanda kutip, supaya komputer tahu itu teks dan bukan nama kotak.', 0, v(['A'], ['letter'], [0], lab(0, 'character', 'karakter'))),
        S('The "7" in quotes is a character, not the number 7. Because it is text, you cannot add it up like an integer. A digit in quotes is just a picture of a digit.', 'Angka "7" dalam tanda kutip adalah karakter, bukan angka 7. Karena itu teks, ia tidak bisa dijumlahkan seperti integer. Angka dalam tanda kutip hanyalah gambar sebuah angka.', 1, v(['A', '7'], ['letter', 'digit'], [1], lab(1, 'text, not a number', 'teks, bukan angka'))),
        S('Put characters in a row and you get text. Programmers call a piece of text a string, like a string of beads. Here the string "CAT" is three characters.', 'Taruh karakter berderet dan kamu mendapat teks. Programmer menyebut potongan teks sebagai string, seperti untaian manik-manik. Di sini string "CAT" terdiri dari tiga karakter.', 2, { cells: ['C', 'A', 'T'], hi: [] }),
        S('Just like the boxes in an Array List, each character has a position number that starts at 0. C is 0, A is 1 and T is 2.', 'Sama seperti kotak pada Array List, setiap karakter punya nomor posisi yang dimulai dari 0. C adalah 0, A adalah 1, dan T adalah 2.', 2, { cells: ['C', 'A', 'T'], hi: [0, 1, 2] }),
        S('word[0] asks for the character at position 0, which is the first one: "C". The square brackets mean "the character at this position".', 'word[0] meminta karakter di posisi 0, yaitu yang pertama: "C". Tanda kurung siku berarti "karakter di posisi ini".', 3, { cells: ['C', 'A', 'T'], hi: [0], label: lab(0, 'word[0] is C', 'word[0] adalah C') }),
        S('The last character of a 3-letter word is at position 2, one less than the length. Asking for a position past the end gives an error or undefined, as with an Array List.', 'Karakter terakhir dari kata 3 huruf ada di posisi 2, satu kurang dari panjangnya. Meminta posisi di luar ujung memberi error atau undefined, seperti pada Array List.', 3, { cells: ['C', 'A', 'T'], hi: [2], label: lab(2, 'last is word[2]', 'terakhir word[2]') }),
      ],
    },
    {
      title: T('Joining and counting', 'Menggabung dan menghitung'), summary: T('Put text together, ask how long it is, and a trap.', 'Gabungkan teks, tanyakan panjangnya, dan sebuah jebakan.'),
      code: { js: ['let a = "Hi";', 'let b = "Ana";', 'let both = a + " " + b;', 'let size = both.length;', 'let tricky = "7" + "1";'], py: ['a = "Hi"', 'b = "Ana"', 'both = a + " " + b', 'size = len(both)', 'tricky = "7" + "1"'] },
      notes: [
        T('Makes a box named a holding the text Hi.', 'Membuat kotak bernama a yang berisi teks Hi.'),
        T('Makes a box named b holding the text Ana.', 'Membuat kotak bernama b yang berisi teks Ana.'),
        T('Joins a, a space and b into one text: Hi Ana. The space is a character too.', 'Menggabungkan a, sebuah spasi, dan b menjadi satu teks: Hi Ana. Spasi juga sebuah karakter.'),
        T('Counts the characters in both. The answer is 6.', 'Menghitung karakter di both. Jawabannya 6.'),
        T('Joins the text "7" and the text "1". It does not add numbers. The result is the text 71.', 'Menggabungkan teks "7" dan teks "1". Ini bukan penjumlahan angka. Hasilnya adalah teks 71.'),
      ],
      quiz: { q: T('What is  "7" + "1" ?', 'Apa hasil  "7" + "1" ?'), options: ['8', '"71"', T('An error', 'Sebuah error')], answer: 1, why: T('With text, + joins the pieces side by side. Only real numbers are added up.', 'Pada teks, + menyambung potongannya berdampingan. Hanya angka sungguhan yang dijumlahkan.') },
      steps: [
        S('Here are two pieces of text, a and b. Each is a string.', 'Ini dua potongan teks, a dan b. Masing-masing adalah sebuah string.', 1, v(['Hi', 'Ana'], ['a', 'b'], [0, 1])),
        S('A plus sign joins text together. "Hi" + " " + "Ana" puts the pieces side by side and makes "Hi Ana".', 'Tanda plus menggabungkan teks. "Hi" + " " + "Ana" menaruh potongannya berdampingan dan membuat "Hi Ana".', 2, v(['Hi', 'Ana', 'Hi Ana'], ['a', 'b', 'both'], [2], lab(2, 'joined', 'digabung'))),
        S('The " " in the middle is a space. A space is also a character, and without it the result would be "HiAna".', '" " di tengah adalah spasi. Spasi juga sebuah karakter, dan tanpanya hasilnya akan menjadi "HiAna".', 2, v(['Hi', 'Ana', 'Hi Ana'], ['a', 'b', 'both'], [2], lab(2, 'space is a character', 'spasi adalah karakter'))),
        S('Counting the characters gives the length. "Hi Ana" has 6 characters: H, i, the space, A, n, a. JavaScript writes both.length, and Python writes len(both).', 'Menghitung karakter memberi panjangnya. "Hi Ana" punya 6 karakter: H, i, spasi, A, n, a. JavaScript menulis both.length, dan Python menulis len(both).', 3, v(['Hi', 'Ana', 'Hi Ana', 6], ['a', 'b', 'both', 'size'], [3], lab(3, 'length: 6', 'panjang: 6'))),
        S('Now a trap. "7" + "1" are two pieces of text, so + joins them side by side. The answer is the text "71", not the number 8.', 'Sekarang sebuah jebakan. "7" + "1" adalah dua potongan teks, jadi + menyambungnya berdampingan. Jawabannya adalah teks "71", bukan angka 8.', 4, v(['Hi', 'Ana', 'Hi Ana', 6, '71'], ['a', 'b', 'both', 'size', 'tricky'], [4], lab(4, 'text, not 8', 'teks, bukan 8'))),
        S('So the same + does two jobs: it adds numbers, and it joins text. The computer decides by looking at the kind of value, which is why data types matter.', 'Jadi tanda + yang sama punya dua tugas: menjumlah angka, dan menyambung teks. Komputer memutuskannya dengan melihat jenis nilainya, itulah kenapa tipe data penting.', 4, v(['Hi', 'Ana', 'Hi Ana', 6, '71'], ['a', 'b', 'both', 'size', 'tricky'])),
      ],
    },
  ],
};

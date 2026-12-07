import { T } from '../i18n.js';
import { dataType } from './categories.js';

// The primitive data types. Same lesson format as variables.js: named boxes, `names` under each box.
const v = (cells, names, hi = [], label) => ({ cells, names, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });

export const integers = {
  category: dataType, id: 'integers', diagram: 'variable', title: T('Integer', 'Integer'),
  preview: v([3, -2], ['apples', 'temp'], [0]),
  blurb: T('Whole numbers, positive or negative.', 'Bilangan bulat, positif atau negatif.'),
  lessons: [
    {
      title: T('Whole numbers', 'Bilangan bulat'), summary: T('Numbers with no decimal point.', 'Angka tanpa titik desimal.'),
      code: { js: ['let apples = 3;', 'let temp = -2;'], py: ['apples = 3', 'temp = -2'] },
      notes: [T('Makes a box named apples holding the whole number 3.', 'Membuat kotak bernama apples yang berisi bilangan bulat 3.'), T('Makes a box named temp holding -2. Whole numbers can be below zero too.', 'Membuat kotak bernama temp yang berisi -2. Bilangan bulat juga bisa di bawah nol.')],
      quiz: { q: T('Which of these is an integer?', 'Mana di antara ini yang merupakan integer?'), options: ['5', '5.5', '"five"'], answer: 0, why: T('5 is a whole number. 5.5 has a decimal part, and "five" is text.', '5 adalah bilangan bulat. 5.5 punya bagian desimal, dan "five" adalah teks.') },
      steps: [
        { say: T('Programmers have a name for whole numbers like 1, 42 or 0: integers. They never have a decimal point.', 'Programmer punya nama untuk bilangan bulat seperti 1, 42, atau 0: integer. Integer tidak pernah punya titik desimal.'), line: 0, frame: v([3], ['apples'], [0], lab(0, 'integer', 'integer')) },
        { say: T('Integers can also be below zero. A temperature of -2 degrees is still a whole number.', 'Integer juga bisa di bawah nol. Suhu -2 derajat tetap merupakan bilangan bulat.'), line: 1, frame: v([3, -2], ['apples', 'temp'], [1], lab(1, 'still an integer', 'tetap integer')) },
        { say: T('We use integers to count things: apples, steps, people, points. If you can count it in whole pieces, an integer fits.', 'Kita memakai integer untuk menghitung: apel, langkah, orang, poin. Kalau bisa dihitung dalam potongan utuh, integer cocok.'), line: 1, frame: v([3, -2], ['apples', 'temp']) },
      ],
    },
    {
      title: T('Adding and multiplying', 'Menjumlah dan mengalikan'), summary: T('Doing sums with whole numbers.', 'Berhitung dengan bilangan bulat.'),
      code: { js: ['let a = 7;', 'let b = 2;', 'let total = a + b;', 'let product = a * b;'], py: ['a = 7', 'b = 2', 'total = a + b', 'product = a * b'] },
      notes: [T('Makes a box named a holding 7.', 'Membuat kotak bernama a yang berisi 7.'), T('Makes a box named b holding 2.', 'Membuat kotak bernama b yang berisi 2.'), T('Adds a and b (7 + 2) and keeps 9 in a box named total.', 'Menjumlahkan a dan b (7 + 2) dan menyimpan 9 di kotak bernama total.'), T('Multiplies a and b (7 × 2). The star * means times. The answer, 14, goes in product.', 'Mengalikan a dan b (7 × 2). Tanda bintang * berarti kali. Hasilnya, 14, masuk ke product.')],
      quiz: { q: T('a is 7 and b is 2. What is  a * b ?', 'a bernilai 7 dan b bernilai 2. Berapa  a * b ?'), options: ['5', '9', '14'], answer: 2, why: T('The star * means multiply: 7 times 2 is 14.', 'Tanda bintang * berarti kali: 7 kali 2 adalah 14.') },
      steps: [
        { say: T('We have two integer boxes, a and b.', 'Kita punya dua kotak integer, a dan b.'), line: 1, frame: v([7, 2], ['a', 'b'], [0, 1]) },
        { say: T('A plus sign adds them. 7 + 2 is 9, and the 9 goes into a new box named total.', 'Tanda plus menjumlahkannya. 7 + 2 adalah 9, dan angka 9 masuk ke kotak baru bernama total.'), line: 2, frame: v([7, 2, 9], ['a', 'b', 'total'], [2], lab(2, 'total: 9', 'total: 9')) },
        { say: T('The star means times. 7 * 2 is 14. Adding, taking away and multiplying whole numbers always gives a whole number.', 'Tanda bintang berarti kali. 7 * 2 adalah 14. Menjumlah, mengurang, dan mengalikan bilangan bulat selalu menghasilkan bilangan bulat.'), line: 3, frame: v([7, 2, 9, 14], ['a', 'b', 'total', 'product'], [3], lab(3, 'product: 14', 'product: 14')) },
      ],
    },
    {
      title: T('Sharing and leftovers', 'Berbagi dan sisa'), summary: T('Division with whole numbers.', 'Pembagian dengan bilangan bulat.'),
      code: { js: ['let sweets = 7;', 'let each = Math.floor(sweets / 2);', 'let left = sweets % 2;'], py: ['sweets = 7', 'each = sweets // 2', 'left = sweets % 2'] },
      notes: [T('Makes a box named sweets holding 7.', 'Membuat kotak bernama sweets yang berisi 7.'), T('Shares 7 sweets between 2 friends and keeps only the whole part. Each friend gets 3.', 'Membagi 7 permen untuk 2 teman dan hanya mengambil bagian utuhnya. Tiap teman mendapat 3.'), T('Finds what is left over after sharing, called the remainder. The % sign gives 1.', 'Mencari yang tersisa setelah dibagi, disebut sisa bagi. Tanda % memberi 1.')],
      quiz: { q: T('What is  7 % 2 ?', 'Berapa  7 % 2 ?'), options: ['3', '1', '0'], answer: 1, why: T('It is the remainder: 2 goes into 7 three times, and 1 is left over.', 'Itu sisa bagi: 2 muat 3 kali di dalam 7, dan tersisa 1.') },
      steps: [
        { say: T('We have 7 sweets to share between 2 friends. Sweets cannot be cut into pieces, so we stay with whole numbers.', 'Kita punya 7 permen untuk dibagi ke 2 teman. Permen tidak bisa dipotong, jadi kita tetap memakai bilangan bulat.'), line: 0, frame: v([7], ['sweets']) },
        { say: T('Each friend gets 3 whole sweets. In JavaScript we write Math.floor(7 / 2), and in Python 7 // 2, to keep only the whole part.', 'Tiap teman mendapat 3 permen utuh. Di JavaScript kita menulis Math.floor(7 / 2), dan di Python 7 // 2, untuk mengambil bagian utuhnya saja.'), line: 1, frame: v([7, 3], ['sweets', 'each'], [1], lab(1, 'each gets 3', 'tiap orang 3')) },
        { say: T('One sweet is left over. The % sign gives the leftover, called the remainder: 7 % 2 is 1.', 'Satu permen tersisa. Tanda % memberi sisanya, yang disebut sisa bagi: 7 % 2 adalah 1.'), line: 2, frame: v([7, 3, 1], ['sweets', 'each', 'left'], [2], lab(2, 'left over: 1', 'sisa: 1')) },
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
      title: T('Numbers with a point', 'Angka dengan titik'), summary: T('When whole numbers are not enough.', 'Saat bilangan bulat tidak cukup.'),
      code: { js: ['let price = 2.5;', 'let weight = 0.75;'], py: ['price = 2.5', 'weight = 0.75'] },
      notes: [T('Makes a box named price holding 2.5.', 'Membuat kotak bernama price yang berisi 2.5.'), T('Makes a box named weight holding 0.75.', 'Membuat kotak bernama weight yang berisi 0.75.')],
      quiz: { q: T('Which of these is a float?', 'Mana di antara ini yang merupakan float?'), options: ['3.14', '3', '"3.14"'], answer: 0, why: T('A float has a decimal point. 3 is an integer, and "3.14" in quotes is text.', 'Float punya titik desimal. 3 adalah integer, dan "3.14" dalam tanda kutip adalah teks.') },
      steps: [
        { say: T('Prices, weights and distances are often not whole numbers. A coffee can cost 2.5 dollars.', 'Harga, berat, dan jarak sering kali bukan bilangan bulat. Secangkir kopi bisa berharga 2,5 dolar.'), line: 0, frame: v([2.5], ['price'], [0]) },
        { say: T('Numbers with a decimal point are called floats, short for floating point. 2.5 and 0.75 are floats.', 'Angka dengan titik desimal disebut float, singkatan dari floating point. 2.5 dan 0.75 adalah float.'), line: 1, frame: v([2.5, 0.75], ['price', 'weight'], [1], lab(1, 'float', 'float')) },
        { say: T('In code we always use a dot for the decimal point, never a comma: 2.5, not 2,5.', 'Di kode kita selalu memakai titik untuk desimal, bukan koma: 2.5, bukan 2,5.'), line: 1, frame: v([2.5, 0.75], ['price', 'weight']) },
      ],
    },
    {
      title: T('Sums with decimals', 'Menghitung dengan desimal'), summary: T('Adding and dividing decimals.', 'Menjumlah dan membagi desimal.'),
      code: { js: ['let price = 2.5;', 'let extra = 1.25;', 'let total = price + extra;', 'let half = total / 2;'], py: ['price = 2.5', 'extra = 1.25', 'total = price + extra', 'half = total / 2'] },
      notes: [T('Makes a box named price holding 2.5.', 'Membuat kotak bernama price yang berisi 2.5.'), T('Makes a box named extra holding 1.25.', 'Membuat kotak bernama extra yang berisi 1.25.'), T('Adds the two boxes: 2.5 + 1.25 is 3.75, kept in total.', 'Menjumlahkan kedua kotak: 2.5 + 1.25 adalah 3.75, disimpan di total.'), T('Divides total by 2 to get half of it: 1.875. The slash / means divide.', 'Membagi total dengan 2 untuk mendapat setengahnya: 1.875. Tanda garis miring / berarti bagi.')],
      quiz: { q: T('price is 2.5 and extra is 1.25. What is  price + extra ?', 'price bernilai 2.5 dan extra bernilai 1.25. Berapa  price + extra ?'), options: ['3.75', '3.5', '2.75'], answer: 0, why: T('Add the whole parts and the decimal parts: 2.5 + 1.25 = 3.75.', 'Jumlahkan bagian utuh dan bagian desimalnya: 2.5 + 1.25 = 3.75.') },
      steps: [
        { say: T('We have two float boxes.', 'Kita punya dua kotak float.'), line: 1, frame: v([2.5, 1.25], ['price', 'extra'], [0, 1]) },
        { say: T('Adding floats works just like adding integers. 2.5 + 1.25 is 3.75.', 'Menjumlahkan float sama seperti menjumlahkan integer. 2.5 + 1.25 adalah 3.75.'), line: 2, frame: v([2.5, 1.25, 3.75], ['price', 'extra', 'total'], [2], lab(2, 'total: 3.75', 'total: 3.75')) },
        { say: T('Dividing with a slash gives a float, even when you started with whole parts. Half of 3.75 is 1.875.', 'Membagi dengan garis miring menghasilkan float, bahkan bila kamu mulai dari bagian utuh. Setengah dari 3.75 adalah 1.875.'), line: 3, frame: v([2.5, 1.25, 3.75, 1.875], ['price', 'extra', 'total', 'half'], [3], lab(3, 'half: 1.875', 'half: 1.875')) },
      ],
    },
    {
      title: T('Almost exact', 'Hampir tepat'), summary: T('Why computers sometimes round a little.', 'Kenapa komputer kadang membulatkan sedikit.'),
      code: { js: ['let a = 0.1;', 'let b = 0.2;', 'let total = a + b;', 'console.log(total);'], py: ['a = 0.1', 'b = 0.2', 'total = a + b', 'print(total)'] },
      notes: [T('Makes a box named a holding 0.1.', 'Membuat kotak bernama a yang berisi 0.1.'), T('Makes a box named b holding 0.2.', 'Membuat kotak bernama b yang berisi 0.2.'), T('Adds them. You would expect exactly 0.3.', 'Menjumlahkannya. Kamu pasti mengira hasilnya tepat 0.3.'), T('Shows the answer: 0.30000000000000004, a tiny bit more than 0.3.', 'Menampilkan hasilnya: 0.30000000000000004, sedikit lebih besar dari 0.3.')],
      quiz: { q: T('Why can  0.1 + 0.2  print 0.30000000000000004?', 'Kenapa  0.1 + 0.2  bisa menampilkan 0.30000000000000004?'), options: [T('Computers store decimals as very close approximations', 'Komputer menyimpan desimal sebagai perkiraan yang sangat dekat'), T('The computer made a random mistake', 'Komputer membuat kesalahan acak'), T('Because 0.1 is an integer', 'Karena 0.1 adalah integer')], answer: 0, why: T('Many decimals cannot be stored perfectly, so a tiny difference can appear. It is normal in every language.', 'Banyak desimal tidak bisa disimpan dengan sempurna, jadi selisih kecil bisa muncul. Ini normal di semua bahasa.') },
      steps: [
        { say: T('Here is something surprising about floats. We make two small boxes, 0.1 and 0.2.', 'Ini hal yang mengejutkan tentang float. Kita membuat dua kotak kecil, 0.1 dan 0.2.'), line: 1, frame: v([0.1, 0.2], ['a', 'b']) },
        { say: T('Add them and you would expect exactly 0.3.', 'Jumlahkan dan kamu pasti mengira hasilnya tepat 0.3.'), line: 2, frame: v([0.1, 0.2, 0.3], ['a', 'b', 'total'], [2], lab(2, 'expected 0.3', 'dikira 0.3')) },
        { say: T('But the computer prints 0.30000000000000004. Computers store decimals as very close approximations, not perfect copies, so a tiny difference can appear.', 'Tetapi komputer menampilkan 0.30000000000000004. Komputer menyimpan desimal sebagai perkiraan yang sangat dekat, bukan salinan sempurna, jadi selisih kecil bisa muncul.'), line: 3, frame: v([0.1, 0.2, '0.3…'], ['a', 'b', 'total'], [2], lab(2, 'really 0.30000000000000004', 'sebenarnya 0.30000000000000004')) },
        { say: T('This is normal in every programming language. When it matters, like with money, programmers round the answer or count in whole cents instead.', 'Ini normal di semua bahasa pemrograman. Saat hal itu penting, seperti untuk uang, programmer membulatkan hasilnya atau menghitung dalam sen utuh.'), line: 3, frame: v([0.1, 0.2, '0.3…'], ['a', 'b', 'total']) },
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
      title: T('True or false', 'Benar atau salah'), summary: T('A value with only two choices.', 'Nilai dengan hanya dua pilihan.'),
      code: { js: ['let raining = true;', 'let sunny = false;'], py: ['raining = True', 'sunny = False'] },
      notes: [T('Makes a box named raining holding true.', 'Membuat kotak bernama raining yang berisi true.'), T('Makes a box named sunny holding false.', 'Membuat kotak bernama sunny yang berisi false.')],
      quiz: { q: T('How many different values can a boolean hold?', 'Berapa banyak nilai berbeda yang bisa disimpan sebuah boolean?'), options: ['2', '10', T('Any number', 'Angka apa saja')], answer: 0, why: T('A boolean is either true or false: just two values.', 'Boolean hanya true atau false: cuma dua nilai.') },
      steps: [
        { say: T('Some questions have only two answers: yes or no. Is it raining? A box can hold exactly that kind of answer.', 'Beberapa pertanyaan hanya punya dua jawaban: ya atau tidak. Apakah sedang hujan? Sebuah kotak bisa menyimpan jawaban seperti itu.'), line: 0, frame: v([true], ['raining']) },
        { say: T('This kind of value is called a boolean. It can only be true or false, nothing in between.', 'Nilai seperti ini disebut boolean. Ia hanya bisa true atau false, tidak ada yang di antaranya.'), line: 0, frame: v([true], ['raining'], [0], lab(0, 'boolean', 'boolean')) },
        { say: T('The box sunny holds false. Python writes True and False with a capital letter, and JavaScript uses small letters.', 'Kotak sunny berisi false. Python menulis True dan False dengan huruf kapital, sedangkan JavaScript memakai huruf kecil.'), line: 1, frame: v([true, false], ['raining', 'sunny'], [1], lab(1, 'false', 'false')) },
      ],
    },
    {
      title: T('Yes or no questions', 'Pertanyaan ya atau tidak'), summary: T('Comparisons give true or false.', 'Perbandingan menghasilkan true atau false.'),
      code: { js: ['let age = 7;', 'let child = age < 13;', 'let voter = age >= 18;'], py: ['age = 7', 'child = age < 13', 'voter = age >= 18'] },
      notes: [T('Makes a box named age holding 7.', 'Membuat kotak bernama age yang berisi 7.'), T('Asks: is age less than 13? The answer is true, kept in child.', 'Bertanya: apakah age kurang dari 13? Jawabannya true, disimpan di child.'), T('Asks: is age 18 or more? The answer is false, kept in voter.', 'Bertanya: apakah age 18 atau lebih? Jawabannya false, disimpan di voter.')],
      quiz: { q: T('age is 7. What is the answer to  age < 13 ?', 'age bernilai 7. Apa jawaban dari  age < 13 ?'), options: ['true', 'false', '7'], answer: 0, why: T('Seven is smaller than 13, so the answer is true.', 'Tujuh lebih kecil dari 13, jadi jawabannya true.') },
      steps: [
        { say: T('Booleans usually come from questions. We start with age holding 7.', 'Boolean biasanya berasal dari pertanyaan. Kita mulai dengan age yang berisi 7.'), line: 0, frame: v([7], ['age']) },
        { say: T('The < sign asks: is age smaller than 13? Yes, so the answer true goes into child.', 'Tanda < bertanya: apakah age lebih kecil dari 13? Ya, jadi jawaban true masuk ke child.'), line: 1, frame: v([7, true], ['age', 'child'], [1], lab(1, '7 < 13: true', '7 < 13: true')) },
        { say: T('The >= sign asks: is age 18 or more? No, so the answer false goes into voter.', 'Tanda >= bertanya: apakah age 18 atau lebih? Tidak, jadi jawaban false masuk ke voter.'), line: 2, frame: v([7, true, false], ['age', 'child', 'voter'], [2], lab(2, '7 >= 18: false', '7 >= 18: false')) },
      ],
    },
    {
      title: T('And, or', 'Dan, atau'), summary: T('Combining true and false.', 'Menggabungkan true dan false.'),
      code: { js: ['let sunny = true;', 'let warm = false;', 'let beach = sunny && warm;', 'let walk = sunny || warm;'], py: ['sunny = True', 'warm = False', 'beach = sunny and warm', 'walk = sunny or warm'] },
      notes: [T('Makes a box named sunny holding true.', 'Membuat kotak bernama sunny yang berisi true.'), T('Makes a box named warm holding false.', 'Membuat kotak bernama warm yang berisi false.'), T('"and" needs both to be true. Sunny is true but warm is false, so beach is false.', '"and" butuh keduanya true. Sunny true tapi warm false, jadi beach bernilai false.'), T('"or" needs at least one to be true. Sunny is true, so walk is true.', '"or" butuh setidaknya satu yang true. Sunny true, jadi walk bernilai true.')],
      quiz: { q: T('sunny is true and warm is false. What is  sunny and warm ?', 'sunny bernilai true dan warm bernilai false. Apa hasil  sunny and warm ?'), options: ['true', 'false', T('Both', 'Keduanya')], answer: 1, why: T('"and" needs both sides to be true, and warm is false.', '"and" butuh kedua sisi bernilai true, dan warm bernilai false.') },
      steps: [
        { say: T('We can join two answers into one. Today it is sunny, but not warm.', 'Kita bisa menggabungkan dua jawaban menjadi satu. Hari ini cerah, tetapi tidak hangat.'), line: 1, frame: v([true, false], ['sunny', 'warm']) },
        { say: T('"and" means both must be true. Sunny is true but warm is false, so the beach plan is false. (JavaScript writes and as &&.)', '"and" artinya keduanya harus true. Sunny true tetapi warm false, jadi rencana ke pantai bernilai false. (JavaScript menulis and sebagai &&.)'), line: 2, frame: v([true, false, false], ['sunny', 'warm', 'beach'], [2], lab(2, 'and: false', 'and: false')) },
        { say: T('"or" means at least one must be true. Sunny is true, so the walk plan is true. (JavaScript writes or as ||.)', '"or" artinya setidaknya satu harus true. Sunny true, jadi rencana jalan-jalan bernilai true. (JavaScript menulis or sebagai ||.)'), line: 3, frame: v([true, false, false, true], ['sunny', 'warm', 'beach', 'walk'], [3], lab(3, 'or: true', 'or: true')) },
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
      title: T('One character', 'Satu karakter'), summary: T('The smallest piece of text.', 'Potongan teks terkecil.'),
      code: { js: ['let letter = "A";', 'let digit = "7";'], py: ['letter = "A"', 'digit = "7"'] },
      notes: [T('Makes a box named letter holding the character A.', 'Membuat kotak bernama letter yang berisi karakter A.'), T('Makes a box named digit holding the character 7. It is text, not the number 7.', 'Membuat kotak bernama digit yang berisi karakter 7. Itu teks, bukan angka 7.')],
      quiz: { q: T('Which one is a character?', 'Mana yang merupakan karakter?'), options: ['"A"', 'A', '7'], answer: 0, why: T('Quote marks show it is text. A on its own would look like the name of a box, and 7 is a number.', 'Tanda kutip menunjukkan itu teks. A tanpa kutip terlihat seperti nama kotak, dan 7 adalah angka.') },
      steps: [
        { say: T('A character is one single letter, digit or symbol, like A, 7 or !. We write it inside quote marks.', 'Karakter adalah satu huruf, angka, atau simbol, seperti A, 7, atau !. Kita menuliskannya di dalam tanda kutip.'), line: 0, frame: v(['A'], ['letter'], [0], lab(0, 'character', 'karakter')) },
        { say: T('The "7" in quotes is a character, not the number 7. Because it is text, you cannot add it up like an integer.', 'Angka "7" dalam tanda kutip adalah karakter, bukan angka 7. Karena itu teks, ia tidak bisa dijumlahkan seperti integer.'), line: 1, frame: v(['A', '7'], ['letter', 'digit'], [1], lab(1, 'text, not a number', 'teks, bukan angka')) },
        { say: T('Characters are the smallest pieces of text. Put them together and you get words and sentences.', 'Karakter adalah potongan teks terkecil. Gabungkan dan kamu mendapat kata dan kalimat.'), line: 1, frame: v(['A', '7'], ['letter', 'digit']) },
      ],
    },
    {
      title: T('Characters make text', 'Karakter membentuk teks'), summary: T('A row of characters is called a string.', 'Barisan karakter disebut string.'),
      code: { js: ['let word = "CAT";', 'let first = word[0];', 'let last = word[2];'], py: ['word = "CAT"', 'first = word[0]', 'last = word[2]'] },
      notes: [T('Makes a box named word holding the text CAT: three characters in a row.', 'Membuat kotak bernama word yang berisi teks CAT: tiga karakter berderet.'), T('Takes the character at position 0, the first one: C.', 'Mengambil karakter di posisi 0, yang pertama: C.'), T('Takes the character at position 2, the last one: T.', 'Mengambil karakter di posisi 2, yang terakhir: T.')],
      quiz: { q: T('In "CAT", which character is  word[1] ?', 'Pada "CAT", karakter mana yang merupakan  word[1] ?'), options: ['C', 'A', 'T'], answer: 1, why: T('Counting starts at 0: C is 0, A is 1, T is 2.', 'Hitungan dimulai dari 0: C adalah 0, A adalah 1, T adalah 2.') },
      steps: [
        { say: T('Put characters in a row and you get text. Programmers call a piece of text a string, like a string of beads.', 'Taruh karakter berderet dan kamu mendapat teks. Programmer menyebut potongan teks sebagai string, seperti untaian manik-manik.'), line: 0, frame: { cells: ['C', 'A', 'T'], hi: [] } },
        { say: T('Just like the boxes in an Array List, each character has a position number that starts at 0. word[0] is "C".', 'Sama seperti kotak pada Array List, setiap karakter punya nomor posisi yang dimulai dari 0. word[0] adalah "C".'), line: 1, frame: { cells: ['C', 'A', 'T'], hi: [0], label: { i: 0, text: T('word[0] is C', 'word[0] adalah C') } } },
        { say: T('word[2] is the last one, "T". Text is simply a row of characters.', 'word[2] adalah yang terakhir, "T". Teks hanyalah barisan karakter.'), line: 2, frame: { cells: ['C', 'A', 'T'], hi: [2], label: { i: 2, text: T('word[2] is T', 'word[2] adalah T') } } },
      ],
    },
    {
      title: T('Joining and counting', 'Menggabung dan menghitung'), summary: T('Put text together, and ask how long it is.', 'Gabungkan teks, dan tanyakan panjangnya.'),
      code: { js: ['let a = "Hi";', 'let b = "Ana";', 'let both = a + " " + b;', 'let size = both.length;'], py: ['a = "Hi"', 'b = "Ana"', 'both = a + " " + b', 'size = len(both)'] },
      notes: [T('Makes a box named a holding the text Hi.', 'Membuat kotak bernama a yang berisi teks Hi.'), T('Makes a box named b holding the text Ana.', 'Membuat kotak bernama b yang berisi teks Ana.'), T('Joins a, a space and b into one text: Hi Ana. The space is a character too.', 'Menggabungkan a, sebuah spasi, dan b menjadi satu teks: Hi Ana. Spasi juga sebuah karakter.'), T('Counts the characters in both. The answer is 6.', 'Menghitung karakter di both. Jawabannya 6.')],
      quiz: { q: T('How many characters are in "Hi Ana"?', 'Ada berapa karakter dalam "Hi Ana"?'), options: ['5', '6', '2'], answer: 1, why: T('H, i, a space, A, n, a: six characters. The space counts.', 'H, i, spasi, A, n, a: enam karakter. Spasi ikut dihitung.') },
      steps: [
        { say: T('Here are two pieces of text, a and b.', 'Ini dua potongan teks, a dan b.'), line: 1, frame: v(['Hi', 'Ana'], ['a', 'b'], [0, 1]) },
        { say: T('A plus sign joins text together. "Hi" + " " + "Ana" makes "Hi Ana". The " " in the middle is a space, which is also a character.', 'Tanda plus menggabungkan teks. "Hi" + " " + "Ana" menjadi "Hi Ana". " " di tengah adalah spasi, yang juga sebuah karakter.'), line: 2, frame: v(['Hi', 'Ana', 'Hi Ana'], ['a', 'b', 'both'], [2], lab(2, 'joined', 'digabung')) },
        { say: T('Counting the characters gives the length. "Hi Ana" has 6 characters, and the space counts.', 'Menghitung karakter memberi panjangnya. "Hi Ana" punya 6 karakter, dan spasi ikut dihitung.'), line: 3, frame: v(['Hi', 'Ana', 'Hi Ana', 6], ['a', 'b', 'both', 'size'], [3], lab(3, 'length: 6', 'panjang: 6')) },
      ],
    },
  ],
};

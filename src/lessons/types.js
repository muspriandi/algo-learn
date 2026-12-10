import { T } from '../i18n.js';
import { dataType } from './categories.js';

// The data types (integer, float, boolean, character). Same step format as variables.js: named boxes, short steps.
const v = (cells, names, hi = [], label) => ({ cells, names, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const integers = {
  category: dataType, id: 'integers', diagram: 'variable', title: T('Integer', 'Integer'),
  preview: v([3, -2], ['apples', 'temp'], [0]),
  blurb: T('Whole numbers, positive or negative.', 'Bilangan bulat, positif atau negatif.'),
  lessons: [
    {
      title: T('Whole numbers', 'Bilangan bulat'), summary: T('What an integer is.', 'Apa itu integer.'),
      code: { js: ['let apples = 3;', 'let temp = -2;', 'let total = apples + 4;'], py: ['apples = 3', 'temp = -2', 'total = apples + 4'] },
      notes: [
        T('Makes a box named apples holding the whole number 3.', 'Membuat kotak bernama apples yang berisi bilangan bulat 3.'),
        T('Makes a box named temp holding -2. Whole numbers can be below zero too.', 'Membuat kotak bernama temp yang berisi -2. Bilangan bulat juga bisa di bawah nol.'),
        T('Adds 4 to the 3 in apples and keeps the answer, 7, in a new box named total.', 'Menambah 4 ke angka 3 di apples dan menyimpan hasilnya, 7, di kotak baru bernama total.'),
      ],
      quiz: { q: T('Which of these is an integer?', 'Mana di antara ini yang merupakan integer?'), options: ['5', '5.5', '"five"'], answer: 0, why: T('5 is a whole number. 5.5 has a decimal point, and "five" is text.', '5 adalah bilangan bulat. 5.5 punya titik desimal, dan "five" adalah teks.') },
      steps: [
        S('A whole number like 1, 42 or 0 is called an integer. It never has a decimal point. Here apples holds the integer 3.', 'Bilangan bulat seperti 1, 42, atau 0 disebut integer. Integer tidak pernah punya titik desimal. Di sini apples berisi integer 3.', 0, v([3], ['apples'], [0], lab(0, 'integer', 'integer'))),
        S('Integers can be below zero too. A temperature of -2 degrees is still a whole number.', 'Integer juga bisa di bawah nol. Suhu -2 derajat tetap merupakan bilangan bulat.', 1, v([3, -2], ['apples', 'temp'], [1], lab(1, 'still an integer', 'tetap integer'))),
        S('We use integers to count things: apples, steps, people. Half an apple is not an integer.', 'Kita memakai integer untuk menghitung: apel, langkah, orang. Setengah apel bukan integer.', 1, v([3, -2], ['apples', 'temp'])),
        S('We can add integers. apples + 4 is 7, and the answer goes into a new box named total.', 'Kita bisa menjumlahkan integer. apples + 4 adalah 7, dan hasilnya masuk ke kotak baru bernama total.', 2, v([3, -2, 7], ['apples', 'temp', 'total'], [2], lab(2, 'total: 7', 'total: 7'))),
        S('We can also take away with a minus sign (-). Adding and taking away whole numbers always gives a whole number.', 'Kita juga bisa mengurang dengan tanda minus (-). Menjumlah dan mengurang bilangan bulat selalu menghasilkan bilangan bulat.', 2, v([3, -2, 7], ['apples', 'temp', 'total'])),
      ],
    },
    {
      title: T('Times, divide and leftovers', 'Kali, bagi, dan sisa'), summary: T('Three more things to do with integers.', 'Tiga hal lagi yang bisa dilakukan dengan integer.'),
      code: { js: ['let a = 8;', 'let twice = a * 2;', 'let half = Math.trunc(a / 2);', 'let left = a % 3;'], py: ['a = 8', 'twice = a * 2', 'half = a // 2', 'left = a % 3'] },
      notes: [
        T('Makes a box named a holding 8.', 'Membuat kotak bernama a yang berisi 8.'),
        T('Multiplies a by 2. The star * means times. The answer is 16.', 'Mengalikan a dengan 2. Tanda bintang * berarti kali. Hasilnya 16.'),
        T('Divides a by 2 and keeps only the whole part. The answer is 4. Python writes this as //, and JavaScript uses Math.trunc.', 'Membagi a dengan 2 dan hanya menyimpan bagian bulatnya. Hasilnya 4. Python menulisnya dengan //, dan JavaScript memakai Math.trunc.'),
        T('Finds what is left over after sharing 8 into groups of 3. The % sign gives 2.', 'Mencari yang tersisa setelah 8 dibagi ke kelompok berisi 3. Tanda % memberi 2.'),
      ],
      quiz: { q: T('What is  8 % 3 ?', 'Berapa  8 % 3 ?'), options: ['2', '5', '0'], answer: 0, why: T('3 fits into 8 two times (that is 6), and 2 is left over.', '3 muat 2 kali di dalam 8 (yaitu 6), dan tersisa 2.') },
      steps: [
        S('We start with a box a holding 8.', 'Kita mulai dengan kotak a yang berisi 8.', 0, v([8], ['a'], [0])),
        S('The star means times. a * 2 is 8 times 2, which is 16.', 'Tanda bintang berarti kali. a * 2 adalah 8 kali 2, yaitu 16.', 1, v([8, 16], ['a', 'twice'], [1], lab(1, 'twice: 16', 'dua kali: 16'))),
        S('Now we divide by 2 and keep only whole numbers: 4. With 7 we would get 3, not 3.5. Python writes // and JavaScript uses Math.trunc.', 'Sekarang kita membagi dengan 2 dan hanya menyimpan bilangan bulat: 4. Dengan 7 hasilnya 3, bukan 3.5. Python menulis // dan JavaScript memakai Math.trunc.', 2, v([8, 16, 4], ['a', 'twice', 'half'], [2], lab(2, 'half: 4', 'setengah: 4'))),
        S('Sometimes sharing leaves something over. 8 in groups of 3 makes 2 groups (that is 6), and 2 are left. The % sign gives the leftover: 8 % 3 is 2.', 'Kadang berbagi menyisakan sesuatu. 8 dalam kelompok berisi 3 menjadi 2 kelompok (yaitu 6), dan 2 tersisa. Tanda % memberi sisanya: 8 % 3 adalah 2.', 3, v([8, 16, 4, 2], ['a', 'twice', 'half', 'left'], [3], lab(3, 'left over: 2', 'sisa: 2'))),
        S('Programs use % to tell odd from even. If a number % 2 is 0, it is even. If not, it is odd.', 'Program memakai % untuk membedakan ganjil dan genap. Bila sebuah angka % 2 adalah 0, ia genap. Bila bukan, ia ganjil.', 3, v([8, 16, 4, 2], ['a', 'twice', 'half', 'left'])),
      ],
    },
  ],
};

export const floats = {
  category: dataType, id: 'floats', diagram: 'variable', title: T('Float', 'Float'),
  preview: v([2.5, 0.75], ['length', 'weight'], [0]),
  blurb: T('Numbers with a decimal point.', 'Bilangan dengan titik desimal.'),
  lessons: [
    {
      title: T('Numbers with a point', 'Angka dengan titik'), summary: T('When whole numbers are not enough.', 'Saat bilangan bulat tidak cukup.'),
      code: { js: ['let weight = 2.5;', 'let extra = 1.25;', 'let total = weight + extra;'], py: ['weight = 2.5', 'extra = 1.25', 'total = weight + extra'] },
      notes: [
        T('Makes a box named weight holding 2.5.', 'Membuat kotak bernama weight yang berisi 2.5.'),
        T('Makes a box named extra holding 1.25.', 'Membuat kotak bernama extra yang berisi 1.25.'),
        T('Adds the two boxes: 2.5 + 1.25 is 3.75, kept in total.', 'Menjumlahkan kedua kotak: 2.5 + 1.25 adalah 3.75, disimpan di total.'),
      ],
      quiz: { q: T('Which of these is a float?', 'Mana di antara ini yang merupakan float?'), options: ['3.14', '3', '"3.14"'], answer: 0, why: T('A float has a decimal point. 3 is an integer, and "3.14" in quotes is text.', 'Float punya titik desimal. 3 adalah integer, dan "3.14" dalam tanda kutip adalah teks.') },
      steps: [
        S('Weights, heights and distances are often not whole numbers. A bag of apples can weigh 2.5 kilos.', 'Berat, tinggi, dan jarak sering kali bukan bilangan bulat. Sekantong apel bisa berbobot 2,5 kilo.', 0, v([2.5], ['weight'], [0])),
        S('A number with a decimal point is called a float. 2.5 is a float, and so is 1.25. Python keeps integers and floats apart, while JavaScript calls them all numbers.', 'Angka dengan titik desimal disebut float. 2.5 adalah float, begitu juga 1.25. Python membedakan integer dan float, sedangkan JavaScript menyebut semuanya number.', 1, v([2.5, 1.25], ['weight', 'extra'], [1], lab(1, 'float', 'float'))),
        S('In code we write the decimal point as a dot, not a comma: 2.5, not 2,5.', 'Di kode kita menulis titik desimal sebagai titik, bukan koma: 2.5, bukan 2,5.', 1, v([2.5, 1.25], ['weight', 'extra'])),
        S('We add floats with + too. 2.5 + 1.25 is 3.75.', 'Float juga dijumlahkan dengan +. 2.5 + 1.25 adalah 3.75.', 2, v([2.5, 1.25, 3.75], ['weight', 'extra', 'total'], [2], lab(2, 'total: 3.75', 'total: 3.75'))),
        S('Careful: computers keep most decimals only approximately. 0.1 + 0.2 shows 0.30000000000000004, not exactly 0.3.', 'Hati-hati: komputer menyimpan sebagian besar desimal hanya secara perkiraan. 0.1 + 0.2 menampilkan 0.30000000000000004, bukan tepat 0.3.', 2, v([0.1, 0.2, '≈0.3'], ['a', 'b', 'sum'], [2], lab(2, 'not exactly 0.3', 'tidak tepat 0.3'))),
        S('Use floats for measuring, like a weight. Use integers for counting. For money, count in cents: 250 instead of 2.50.', 'Pakai float untuk mengukur, seperti berat. Pakai integer untuk menghitung. Untuk uang, hitung dalam sen: 250, bukan 2.50.', 2, v([2.5, 1.25, 3.75], ['weight', 'extra', 'total'])),
      ],
    },
    {
      title: T('Rounding', 'Membulatkan'), summary: T('Keeping a float short and neat.', 'Menjaga float tetap pendek dan rapi.'),
      code: { js: ['let pi = 3.14159;', 'let short = pi.toFixed(2);', 'let whole = Math.round(pi);'], py: ['pi = 3.14159', 'short = round(pi, 2)', 'whole = round(pi)'] },
      notes: [
        T('Makes a box named pi holding 3.14159.', 'Membuat kotak bernama pi yang berisi 3.14159.'),
        T('Keeps only 2 numbers after the point: 3.14. JavaScript toFixed(2) gives it back as text, while Python round(pi, 2) gives a number.', 'Hanya menyimpan 2 angka setelah titik: 3.14. toFixed(2) di JavaScript mengembalikannya sebagai teks, sedangkan round(pi, 2) di Python memberi angka.'),
        T('Rounds to the nearest whole number: 3.', 'Membulatkan ke bilangan bulat terdekat: 3.'),
      ],
      quiz: { q: T('What is 3.14159 rounded to the nearest whole number?', 'Berapa 3.14159 bila dibulatkan ke bilangan bulat terdekat?'), options: ['3', '4', '3.1'], answer: 0, why: T('3.14159 is closer to 3 than to 4.', '3.14159 lebih dekat ke 3 daripada ke 4.') },
      steps: [
        S('Some floats are very long. This box holds pi, which is 3.14159.', 'Beberapa float sangat panjang. Kotak ini berisi pi, yaitu 3.14159.', 0, v([3.14159], ['pi'], [0])),
        S('Often we only want a few numbers after the point. Rounding to 2 places keeps 3.14.', 'Sering kita hanya ingin beberapa angka setelah titik. Membulatkan ke 2 angka menyisakan 3.14.', 1, v([3.14159, 3.14], ['pi', 'short'], [1], lab(1, '2 places: 3.14', '2 angka: 3.14'))),
        S('We can also round to the nearest whole number. 3.14159 is closer to 3 than to 4, so we get 3.', 'Kita juga bisa membulatkan ke bilangan bulat terdekat. 3.14159 lebih dekat ke 3 daripada ke 4, jadi kita mendapat 3.', 2, v([3.14159, 3.14, 3], ['pi', 'short', 'whole'], [2], lab(2, 'nearest whole: 3', 'terdekat: 3'))),
        S('Rounding makes a neat answer to show on a screen. Exact halves can surprise you: for 2.5, JavaScript gives 3 but Python gives 2.', 'Pembulatan membuat jawaban rapi untuk ditampilkan di layar. Angka tepat setengah bisa mengejutkan: untuk 2.5, JavaScript memberi 3 tetapi Python memberi 2.', 2, v([3.14159, 3.14, 3], ['pi', 'short', 'whole'])),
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
      title: T('True or false', 'Benar atau salah'), summary: T('Yes-or-no answers.', 'Jawaban ya atau tidak.'),
      code: { js: ['let age = 7;', 'let child = age < 13;', 'let voter = age >= 18;'], py: ['age = 7', 'child = age < 13', 'voter = age >= 18'] },
      notes: [
        T('Makes a box named age holding 7.', 'Membuat kotak bernama age yang berisi 7.'),
        T('Asks: is age less than 13? The answer is true, kept in child.', 'Bertanya: apakah age kurang dari 13? Jawabannya true, disimpan di child.'),
        T('Asks: is age 18 or more? The answer is false, kept in voter.', 'Bertanya: apakah age 18 atau lebih? Jawabannya false, disimpan di voter.'),
      ],
      quiz: { q: T('How many different values can a boolean hold?', 'Berapa banyak nilai berbeda yang bisa disimpan sebuah boolean?'), options: ['2', '10', T('Any number', 'Angka apa saja')], answer: 0, why: T('A boolean is either true or false: just two values.', 'Boolean hanya true atau false: cuma dua nilai.') },
      steps: [
        S('Some questions have only two answers: yes or no. Is it raining? Is the door open? We start with an age.', 'Beberapa pertanyaan hanya punya dua jawaban: ya atau tidak. Apakah sedang hujan? Apakah pintunya terbuka? Kita mulai dengan sebuah umur.', 0, v([7], ['age'], [0])),
        S('The < sign asks: is age smaller than 13? Yes, so the answer is true.', 'Tanda < bertanya: apakah age lebih kecil dari 13? Ya, jadi jawabannya true.', 1, v([7, true], ['age', 'child'], [1], lab(1, '7 < 13: true', '7 < 13: true'))),
        S('The >= sign asks: is age 18 or more? No, so the answer is false.', 'Tanda >= bertanya: apakah age 18 atau lebih? Tidak, jadi jawabannya false.', 2, v([7, true, false], ['age', 'child', 'voter'], [2], lab(2, '7 >= 18: false', '7 >= 18: false'))),
        S('A value that can only be true or false is called a boolean.', 'Nilai yang hanya bisa true atau false disebut boolean.', 2, v([7, true, false], ['age', 'child', 'voter'], [1, 2], lab(2, 'boolean', 'boolean'))),
        S('Python writes True and False with a capital letter. JavaScript uses small letters.', 'Python menulis True dan False dengan huruf kapital. JavaScript memakai huruf kecil.', 2, v([7, true, false], ['age', 'child', 'voter'])),
      ],
    },
    {
      title: T('And, or, not', 'Dan, atau, bukan'), summary: T('Combining true and false.', 'Menggabungkan true dan false.'),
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
        S('But it is not warm, so warm holds false.', 'Tetapi tidak hangat, jadi warm berisi false.', 1, v([true, false], ['sunny', 'warm'], [1])),
        S('"and" means both must be true. The beach needs sunny and warm. Warm is false, so the answer is false.', '"and" artinya keduanya harus true. Pantai butuh cerah dan hangat. Warm false, jadi jawabannya false.', 2, v([true, false, false], ['sunny', 'warm', 'beach'], [2], lab(2, 'and: false', 'and: false'))),
        S('"or" means at least one must be true. A walk needs sunny or warm. Sunny is true, so the answer is true.', '"or" artinya setidaknya satu harus true. Jalan-jalan butuh cerah atau hangat. Sunny true, jadi jawabannya true.', 3, v([true, false, false, true], ['sunny', 'warm', 'beach', 'walk'], [3], lab(3, 'or: true', 'or: true'))),
        S('"not" flips an answer. Sunny is true, so "not sunny" is false.', '"not" membalik jawaban. Sunny true, jadi "not sunny" adalah false.', 4, v([true, false, false, true, false], ['sunny', 'warm', 'beach', 'walk', 'indoors'], [4], lab(4, 'not: false', 'not: false'))),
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
      title: T('Letters and words', 'Huruf dan kata'), summary: T('One character, and how many make a word.', 'Satu karakter, dan bagaimana banyak karakter membentuk kata.'),
      code: { js: ['let letter = "A";', 'let word = "CAT";', 'let first = word[0];'], py: ['letter = "A"', 'word = "CAT"', 'first = word[0]'] },
      notes: [
        T('Makes a box named letter holding the character A.', 'Membuat kotak bernama letter yang berisi karakter A.'),
        T('Makes a box named word holding the text CAT: three characters in a row.', 'Membuat kotak bernama word yang berisi teks CAT: tiga karakter berderet.'),
        T('Takes the character at position 0, the first one: C.', 'Mengambil karakter di posisi 0, yang pertama: C.'),
      ],
      quiz: { q: T('In "CAT", which character is  word[1] ?', 'Pada "CAT", karakter mana yang merupakan  word[1] ?'), options: ['C', 'A', 'T'], answer: 1, why: T('Counting starts at 0: C is 0, A is 1, T is 2.', 'Hitungan dimulai dari 0: C adalah 0, A adalah 1, T adalah 2.') },
      steps: [
        S('A character is one letter, digit or symbol, like A, 7 or !. We write it inside quote marks.', 'Karakter adalah satu huruf, angka, atau simbol, seperti A, 7, atau !. Kita menuliskannya di dalam tanda kutip.', 0, v(['A'], ['letter'], [0], lab(0, 'character', 'karakter'))),
        S('The quote marks tell the computer this is text. A "7" in quotes is text, not the number 7.', 'Tanda kutip memberi tahu komputer bahwa ini teks. Angka "7" dalam tanda kutip adalah teks, bukan angka 7.', 0, v(['A'], ['letter'], [0])),
        S('Put characters in a row and you get a word. A piece of text is called a string, like a string of beads.', 'Taruh karakter berderet dan kamu mendapat kata. Potongan teks disebut string, seperti untaian manik-manik.', 1, { cells: ['C', 'A', 'T'], hi: [] }),
        S('Like the boxes in an Array List, each character has a position number that starts at 0.', 'Seperti kotak pada Array List, setiap karakter punya nomor posisi yang dimulai dari 0.', 1, { cells: ['C', 'A', 'T'], hi: [0, 1, 2] }),
        S('word[0] asks for the character at position 0, which is the first one: C.', 'word[0] meminta karakter di posisi 0, yaitu yang pertama: C.', 2, { cells: ['C', 'A', 'T'], hi: [0], label: lab(0, 'word[0] is C', 'word[0] adalah C') }),
      ],
    },
    {
      title: T('Joining text', 'Menggabung teks'), summary: T('Put text together and count it.', 'Gabungkan teks dan hitung.'),
      code: { js: ['let a = "Hi";', 'let b = "Ana";', 'let both = a + " " + b;', 'let size = both.length;'], py: ['a = "Hi"', 'b = "Ana"', 'both = a + " " + b', 'size = len(both)'] },
      notes: [
        T('Makes a box named a holding the text Hi.', 'Membuat kotak bernama a yang berisi teks Hi.'),
        T('Makes a box named b holding the text Ana.', 'Membuat kotak bernama b yang berisi teks Ana.'),
        T('Joins a, a space and b into one text: Hi Ana.', 'Menggabungkan a, sebuah spasi, dan b menjadi satu teks: Hi Ana.'),
        T('Counts the characters in both. The answer is 6.', 'Menghitung karakter di both. Jawabannya 6.'),
      ],
      quiz: { q: T('How many characters are in "Hi Ana"?', 'Ada berapa karakter dalam "Hi Ana"?'), options: ['5', '6', '2'], answer: 1, why: T('H, i, a space, A, n, a: six characters. The space counts.', 'H, i, spasi, A, n, a: enam karakter. Spasi ikut dihitung.') },
      steps: [
        S('First, a holds the text Hi.', 'Pertama, a berisi teks Hi.', 0, v(['Hi'], ['a'], [0])),
        S('Here are two pieces of text, a and b.', 'Ini dua potongan teks, a dan b.', 1, v(['Hi', 'Ana'], ['a', 'b'], [0, 1])),
        S('A plus sign joins text together. "Hi" + " " + "Ana" makes "Hi Ana".', 'Tanda plus menggabungkan teks. "Hi" + " " + "Ana" menjadi "Hi Ana".', 2, v(['Hi', 'Ana', 'Hi Ana'], ['a', 'b', 'both'], [2], lab(2, 'joined', 'digabung'))),
        S('The " " in the middle is a space. A space is a character too.', '" " di tengah adalah spasi. Spasi juga sebuah karakter.', 2, v(['Hi', 'Ana', 'Hi Ana'], ['a', 'b', 'both'], [2], lab(2, 'space is a character', 'spasi adalah karakter'))),
        S('Counting the characters gives the length. "Hi Ana" has 6, and the space counts.', 'Menghitung karakter memberi panjangnya. "Hi Ana" punya 6, dan spasi ikut dihitung.', 3, v(['Hi', 'Ana', 'Hi Ana', 6], ['a', 'b', 'both', 'size'], [3], lab(3, 'length: 6', 'panjang: 6'))),
      ],
    },
  ],
};

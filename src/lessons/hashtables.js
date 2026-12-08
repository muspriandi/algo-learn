import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. Both lessons draw named boxes: the key is the name under each box.
const v = (cells, names, hi = [], label) => ({ cells, names, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const hashtables = {
  category: dataStructure, id: 'hashtables', diagram: 'variable', title: T('Hash Table', 'Hash Table'),
  preview: v([7, 9, 4], ['ana', 'bo', 'cy'], [0]),
  blurb: T('Find a value by its name, quickly.', 'Temukan nilai lewat namanya, dengan cepat.'),
  lessons: [
    {
      title: T('Finding by name', 'Mencari lewat nama'), summary: T('Keys and values: look things up by a name.', 'Key dan value: mencari sesuatu lewat nama.'),
      code: { js: ['const ages = { ana: 7, bo: 9 };', 'console.log(ages.ana);', 'ages.cy = 4;', 'ages.ana = 8;'], py: ['ages = {"ana": 7, "bo": 9}', 'print(ages["ana"])', 'ages["cy"] = 4', 'ages["ana"] = 8'] },
      notes: [
        T('Makes a hash table named ages with two entries: the key ana holds 7, and the key bo holds 9.', 'Membuat hash table bernama ages dengan dua isian: key ana berisi 7, dan key bo berisi 9.'),
        T('Looks up the key ana and gives back what is stored under it: 7.', 'Mencari key ana dan memberikan isi yang tersimpan di bawahnya: 7.'),
        T('Adds a new entry: the key cy now holds 4.', 'Menambahkan isian baru: key cy sekarang berisi 4.'),
        T('Writes to a key that already exists. The 7 is replaced by 8.', 'Menulis ke key yang sudah ada. Angka 7 diganti 8.'),
      ],
      quiz: { q: T('ages holds ana: 7. After  ages.ana = 8 , what is stored under ana?', 'ages berisi ana: 7. Setelah  ages.ana = 8 , apa yang tersimpan di bawah ana?'), options: ['7', '8', T('Both 7 and 8', '7 dan 8 sekaligus')], answer: 1, why: T('A key holds one value. Writing to an existing key replaces the old value.', 'Satu key menyimpan satu nilai. Menulis ke key yang sudah ada menggantikan nilai lamanya.') },
      steps: [
        S('An Array List finds things by position: box 0, box 1, box 2. But often we want to find something by name: what is Ana\'s age? A hash table stores values under names.', 'Array List mencari lewat posisi: kotak 0, kotak 1, kotak 2. Tapi sering kita ingin mencari lewat nama: berapa umur Ana? Hash table menyimpan nilai di bawah nama.', 0, v([7, 9], ['ana', 'bo'])),
        S('Each entry is a pair. The name is called the key, and what is stored under it is the value. Here the key ana holds the value 7.', 'Setiap isian adalah sepasang. Namanya disebut key, dan yang tersimpan di bawahnya adalah value. Di sini key ana berisi value 7.', 0, v([7, 9], ['ana', 'bo'], [0], lab(0, 'key ana → value 7', 'key ana → value 7'))),
        S('To read a value we give the key. ages.ana asks: what is stored under ana? The answer is 7. We never say which position.', 'Untuk membaca value kita memberikan key-nya. ages.ana bertanya: apa yang tersimpan di bawah ana? Jawabannya 7. Kita tidak pernah menyebut posisi.', 1, v([7, 9], ['ana', 'bo'], [0], lab(0, 'ages.ana → 7', 'ages.ana → 7'))),
        S('To add an entry, write under a new key. ages.cy = 4 makes a new entry.', 'Untuk menambah isian, tulis di bawah key baru. ages.cy = 4 membuat isian baru.', 2, v([7, 9, 4], ['ana', 'bo', 'cy'], [2], lab(2, 'new entry', 'isian baru'))),
        S('Writing to a key that already exists replaces its value. ages.ana = 8 puts 8 under ana, and the 7 is gone.', 'Menulis ke key yang sudah ada menggantikan value-nya. ages.ana = 8 menaruh 8 di bawah ana, dan angka 7 hilang.', 3, v([8, 9, 4], ['ana', 'bo', 'cy'], [0], lab(0, 'was 7', 'tadinya 7'))),
        S('Asking for a key that is not there gives undefined in JavaScript, and stops Python with an error.', 'Meminta key yang tidak ada menghasilkan undefined di JavaScript, dan menghentikan Python dengan error.', 3, v([8, 9, 4], ['ana', 'bo', 'cy'])),
      ],
    },
    {
      title: T('Counting words', 'Menghitung kata'), summary: T('A real use: how many times does each word appear?', 'Contoh nyata: berapa kali setiap kata muncul?'),
      code: { js: ['const counts = {};', 'counts["cat"] = (counts["cat"] ?? 0) + 1;', 'counts["dog"] = (counts["dog"] ?? 0) + 1;', 'counts["cat"] = (counts["cat"] ?? 0) + 1;'], py: ['counts = {}', 'counts["cat"] = counts.get("cat", 0) + 1', 'counts["dog"] = counts.get("dog", 0) + 1', 'counts["cat"] = counts.get("cat", 0) + 1'] },
      notes: [
        T('Makes an empty hash table named counts. It has no entries yet.', 'Membuat hash table kosong bernama counts. Belum ada isiannya.'),
        T('Takes the count for cat, or 0 if cat is not there yet, and adds 1. cat is new, so it becomes 1. In JavaScript, ?? 0 means: use 0 if there is nothing there.', 'Mengambil hitungan cat, atau 0 bila cat belum ada, lalu menambah 1. cat masih baru, jadi menjadi 1. Di JavaScript, ?? 0 berarti: pakai 0 bila belum ada isinya.'),
        T('The same for dog. It is new, so it becomes 1.', 'Sama untuk dog. Ia baru, jadi menjadi 1.'),
        T('cat is already there with 1, so it becomes 2.', 'cat sudah ada dengan 1, jadi menjadi 2.'),
      ],
      quiz: { q: T('counts holds cat: 1. After counting cat once more, what is stored under cat?', 'counts berisi cat: 1. Setelah cat dihitung sekali lagi, apa yang tersimpan di bawah cat?'), options: ['1', '2', '11'], answer: 1, why: T('The old count, 1, is read, 1 is added, and the answer 2 replaces it under the same key.', 'Hitungan lama, 1, dibaca, 1 ditambahkan, dan jawaban 2 menggantikannya di bawah key yang sama.') },
      steps: [
        S('Here is a job hash tables do well: counting how often each word appears, such as in "cat dog cat". The words are the keys, and the counts are the values. We start with an empty table.', 'Ini pekerjaan yang dikuasai hash table: menghitung seberapa sering setiap kata muncul, misalnya dalam "cat dog cat". Kata-katanya adalah key, dan hitungannya adalah value. Kita mulai dengan tabel kosong.', 0, v([null], [''], [], lab(0, 'empty table', 'tabel kosong'))),
        S('The first word is cat. It is not in the table yet, so we start from 0 and add 1.', 'Kata pertama adalah cat. Ia belum ada di tabel, jadi kita mulai dari 0 dan menambah 1.', 1, v([1], ['cat'], [0], lab(0, 'cat: 0 + 1 = 1', 'cat: 0 + 1 = 1'))),
        S('The next word is dog. Also new, so a second entry: dog with the count 1.', 'Kata berikutnya adalah dog. Juga baru, jadi isian kedua: dog dengan hitungan 1.', 2, v([1, 1], ['cat', 'dog'], [1], lab(1, 'new entry', 'isian baru'))),
        S('The last word is cat again. We do not make a second cat. We read the count under cat (1), add 1, and write the answer back.', 'Kata terakhir adalah cat lagi. Kita tidak membuat cat kedua. Kita membaca hitungan di bawah cat (1), menambah 1, dan menulis jawabannya kembali.', 3, v([2, 1], ['cat', 'dog'], [0], lab(0, 'cat: 1 + 1 = 2', 'cat: 1 + 1 = 2'))),
        S('Now the table says: cat appeared 2 times, dog appeared 1 time.', 'Sekarang tabel berkata: cat muncul 2 kali, dog muncul 1 kali.', 3, v([2, 1], ['cat', 'dog'])),
        S('How is it quick? The computer turns each key into a number that says where to look, so it usually does not check every entry.', 'Kenapa cepat? Komputer mengubah setiap key menjadi angka yang menunjukkan tempat mencarinya, jadi biasanya tidak perlu memeriksa semua isian.', 3, v([2, 1], ['cat', 'dog'])),
      ],
    },
  ],
};

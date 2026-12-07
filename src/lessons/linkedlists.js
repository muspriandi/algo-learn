import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. Boxes (nodes) are drawn spaced apart with arrows, see drawList in iso.js.
// frame extras: links [[from, to]], dim [idx], head (set below), label {i, text}.
const n = (cells, o = {}) => ({ cells, hi: [], head: true, ...o });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });
const MAKE_C = T('Makes a box (called a node) holding 2. Its next is empty, which means nothing comes after it.', 'Membuat sebuah kotak (disebut node) berisi 2. Next-nya kosong, artinya tidak ada apa pun sesudahnya.');
const MAKE_B = T('Makes a node holding 8 whose next arrow points at the node c.', 'Membuat node berisi 8 yang panah next-nya menunjuk ke node c.');
const MAKE_A = T('Makes a node holding 5 whose next arrow points at b. Following the arrows gives 5, then 8, then 2.', 'Membuat node berisi 5 yang panah next-nya menunjuk ke b. Mengikuti panah menghasilkan 5, lalu 8, lalu 2.');

export const linkedlists = {
  category: dataStructure, id: 'linkedlists', diagram: 'list', title: T('Linked List', 'Linked List'),
  preview: { cells: [5, 8, 2], hi: [1], head: true },
  blurb: T('Boxes joined by arrows, each pointing to the next one.', 'Kotak-kotak yang disambung panah, masing-masing menunjuk ke kotak berikutnya.'),
  lessons: [
    {
      title: T('A chain of boxes', 'Rantai kotak'), summary: T('Boxes that point to the next one, and why that is useful.', 'Kotak yang menunjuk ke kotak berikutnya, dan kenapa itu berguna.'),
      code: { js: ['const c = { value: 2, next: null };', 'const b = { value: 8, next: c };', 'const a = { value: 5, next: b };'], py: ['c = {"value": 2, "next": None}', 'b = {"value": 8, "next": c}', 'a = {"value": 5, "next": b}'] },
      notes: [MAKE_C, MAKE_B, MAKE_A],
      quiz: { q: T('What does each node in a linked list hold?', 'Apa yang disimpan setiap node dalam linked list?'), options: [T('A value and an arrow to the next node', 'Sebuah nilai dan panah ke node berikutnya'), T('Only a value', 'Hanya sebuah nilai'), T('A position number', 'Sebuah nomor posisi')], answer: 0, why: T('The arrow is what joins the boxes into a chain.', 'Panah itulah yang menyambung kotak-kotak menjadi rantai.') },
      steps: [
        S('So far our boxes sat side by side in a row. A linked list is different: each box, called a node, holds a value and an arrow to the next box. The boxes can sit anywhere. This first node holds 2 and its arrow leads nowhere.', 'Sejauh ini kotak kita berderet berdampingan. Linked list berbeda: setiap kotak, yang disebut node, menyimpan sebuah nilai dan panah ke kotak berikutnya. Kotak boleh berada di mana saja. Node pertama ini menyimpan 2 dan panahnya tidak menuju ke mana pun.', 0, n([2], { head: false, hi: [0], label: lab(0, 'value 2, nothing next', 'nilai 2, tidak ada lanjutan') })),
        S('In the code, a node is a little bundle with two parts: value, and next. For this node next is null, which means "nothing comes after me". It is the end of the chain.', 'Di kode, sebuah node adalah bungkusan kecil dengan dua bagian: value, dan next. Untuk node ini next-nya null, yang berarti "tidak ada apa pun sesudahku". Ini adalah ujung rantai.', 0, n([2], { head: false, hi: [0], label: lab(0, 'next: null = the end', 'next: null = ujung') })),
        S('We make a second node holding 8. Its next is c, so its arrow points at the node holding 2.', 'Kita membuat node kedua berisi 8. Next-nya adalah c, jadi panahnya menunjuk ke node yang berisi 2.', 1, n([8, 2], { head: false, hi: [0], label: lab(0, 'points at 2', 'menunjuk ke 2') })),
        S('A third node, 5, points at the 8. Follow the arrows and you read the whole chain: 5, then 8, then 2.', 'Node ketiga, 5, menunjuk ke 8. Ikuti panahnya dan kamu membaca seluruh rantai: 5, lalu 8, lalu 2.', 2, n([5, 8, 2], { hi: [0, 1, 2] })),
        S('The first node of the chain is called the head. We only need to remember the head, and the arrows lead us to all the rest. Nothing in the list has a position number.', 'Node pertama dalam rantai disebut head. Kita cukup mengingat head, dan panah akan menuntun kita ke yang lain. Tidak ada satu pun dalam daftar yang punya nomor posisi.', 2, n([5, 8, 2], { hi: [0] })),
        S('Why bother, when an Array List already exists? Because the boxes do not have to be side by side. Adding or removing a box only changes arrows, and nothing has to shift. The next lessons show how.', 'Untuk apa repot, kalau Array List sudah ada? Karena kotak tidak harus berdampingan. Menambah atau menghapus kotak hanya mengubah panah, dan tidak ada yang perlu bergeser. Pelajaran berikutnya menunjukkan caranya.', 2, n([5, 8, 2])),
      ],
    },
    {
      title: T('Following the arrows', 'Mengikuti panah'), summary: T('Visiting every node, one by one.', 'Mengunjungi setiap node, satu per satu.'),
      // five lines in both languages so one `line` number fits each; the Python comment stands in for JavaScript's closing brace
      code: { js: ['let node = a;', 'while (node !== null) {', '  console.log(node.value);', '  node = node.next;', '}'], py: ['node = a', 'while node is not None:', '    print(node["value"])', '    node = node["next"]', '# end of the loop'] },
      notes: [
        T('Starts at the head, the node a.', 'Mulai dari head, yaitu node a.'),
        T('Checks: is there a node here? If yes, run the lines inside the loop. If node is empty, stop.', 'Memeriksa: apakah ada node di sini? Kalau ya, jalankan baris di dalam perulangan. Kalau node kosong, berhenti.'),
        T('Shows the value of the node we are standing on.', 'Menampilkan nilai node yang sedang kita tempati.'),
        T('Follows the arrow: node becomes the next node, or empty if the arrow leads nowhere.', 'Mengikuti panah: node menjadi node berikutnya, atau kosong kalau panahnya tidak menuju ke mana pun.'),
        T('The end of the loop. The program jumps back up to the check.', 'Akhir perulangan. Program melompat kembali ke pemeriksaan di atas.'),
      ],
      quiz: { q: T('To reach the third node, where do you start?', 'Untuk mencapai node ketiga, kamu mulai dari mana?'), options: [T('At the head, following the arrows', 'Dari head, mengikuti panah'), T('At the third node directly', 'Langsung di node ketiga'), T('At the last node', 'Di node terakhir')], answer: 0, why: T('There are no position numbers, so you always walk from the head along the arrows.', 'Tidak ada nomor posisi, jadi kamu selalu berjalan dari head mengikuti panah.') },
      steps: [
        { say: T('To read the whole list we start at the head. The variable node is our finger: it points at the node we are looking at.', 'Untuk membaca seluruh daftar, kita mulai dari head. Variabel node adalah jari kita: ia menunjuk ke node yang sedang kita lihat.'), line: 0, frame: n([5, 8, 2], { hi: [0], label: lab(0, 'node is 5', 'node adalah 5') }) },
        { say: T('The loop begins with a check: is node empty? It is not, because it holds the 5, so we go inside.', 'Perulangan dimulai dengan pemeriksaan: apakah node kosong? Tidak, karena ia memegang angka 5, jadi kita masuk ke dalam.'), line: 1, frame: n([5, 8, 2], { hi: [0], label: lab(0, 'not empty: go in', 'tidak kosong: masuk') }) },
        { say: T('Show the value of this node: 5.', 'Tampilkan nilai node ini: 5.'), line: 2, frame: n([5, 8, 2], { hi: [0], label: lab(0, 'shows 5', 'menampilkan 5') }) },
        { say: T('Follow the arrow: node becomes the next node, the 8. Then the program jumps back to the check.', 'Ikuti panah: node menjadi node berikutnya, yaitu 8. Lalu program kembali ke pemeriksaan.'), line: 3, frame: n([5, 8, 2], { hi: [1], label: lab(1, 'node is 8', 'node adalah 8') }) },
        { say: T('The check passes again, so we show the value of this node: 8.', 'Pemeriksaan lolos lagi, jadi kita tampilkan nilai node ini: 8.'), line: 2, frame: n([5, 8, 2], { hi: [1], label: lab(1, 'shows 8', 'menampilkan 8') }) },
        { say: T('Follow the arrow again: node becomes the 2.', 'Ikuti panah lagi: node menjadi angka 2.'), line: 3, frame: n([5, 8, 2], { hi: [2], label: lab(2, 'node is 2', 'node adalah 2') }) },
        { say: T('Check passes, and we show the value: 2.', 'Pemeriksaan lolos, dan kita tampilkan nilainya: 2.'), line: 2, frame: n([5, 8, 2], { hi: [2], label: lab(2, 'shows 2', 'menampilkan 2') }) },
        { say: T('The 2 has no next node, so node becomes empty. Now the check fails and the loop stops: we visited every node. Unlike an Array List, we cannot jump straight to the third box. We must follow the arrows from the head.', 'Angka 2 tidak punya node berikutnya, jadi node menjadi kosong. Sekarang pemeriksaan gagal dan perulangan berhenti: kita sudah mengunjungi semua node. Tidak seperti Array List, kita tidak bisa langsung melompat ke kotak ketiga. Kita harus mengikuti panah dari head.'), line: 1, frame: n([5, 8, 2], { hi: [], label: lab(2, 'arrow leads nowhere', 'panah tidak menuju ke mana pun') }) },
      ],
    },
    {
      title: T('Adding and removing', 'Menambah dan menghapus'), summary: T('Change two arrows to add, one to remove, and nothing shifts.', 'Ubah dua panah untuk menambah, satu untuk menghapus, dan tidak ada yang bergeser.'),
      code: { js: ['const c = { value: 2, next: null };', 'const a = { value: 5, next: c };', 'const x = { value: 8, next: c };', 'a.next = x;', 'a.next = c;'], py: ['c = {"value": 2, "next": None}', 'a = {"value": 5, "next": c}', 'x = {"value": 8, "next": c}', 'a["next"] = x', 'a["next"] = c'] },
      notes: [
        T('Makes a node holding 2 with nothing after it.', 'Membuat node berisi 2 tanpa apa pun sesudahnya.'),
        T('Makes a node holding 5 that points at the 2.', 'Membuat node berisi 5 yang menunjuk ke angka 2.'),
        T('Makes a new node holding 8 that also points at the 2.', 'Membuat node baru berisi 8 yang juga menunjuk ke angka 2.'),
        T('Changes the arrow of the 5 so it points at the new node instead of the 2. The chain is now 5, 8, 2.', 'Mengubah panah angka 5 agar menunjuk ke node baru, bukan ke angka 2. Rantainya sekarang 5, 8, 2.'),
        T('Changes the arrow of the 5 again so it skips the 8 and points straight at the 2. The 8 is no longer in the chain.', 'Mengubah panah angka 5 sekali lagi agar melewati angka 8 dan langsung menunjuk ke angka 2. Angka 8 tidak lagi ada di dalam rantai.'),
      ],
      quiz: { q: T('To remove the middle node, what do we change?', 'Untuk menghapus node di tengah, apa yang kita ubah?'), options: [T('The arrow of the node before it', 'Panah dari node sebelumnya'), T('The value of every node', 'Nilai setiap node'), T('Nothing', 'Tidak ada')], answer: 0, why: T('Pointing the earlier node past it takes the middle node out of the chain.', 'Mengarahkan node sebelumnya melewatinya mengeluarkan node tengah dari rantai.') },
      steps: [
        S('We have a short chain: 5, then 2. We want to put an 8 between them.', 'Kita punya rantai pendek: 5, lalu 2. Kita ingin menaruh angka 8 di antaranya.', 1, n([5, 2])),
        S('In an Array List we would shift everything over. Here we just make a new node, 8, and point it at the 2 (its next). Nothing else moves yet.', 'Di Array List kita akan menggeser semuanya. Di sini kita cukup membuat node baru, 8, dan menunjukkannya ke angka 2 (next-nya). Belum ada yang lain yang bergeser.', 2, n([5, 8, 2], { links: [[0, 2], [1, 2]], hi: [1], label: lab(1, 'new node', 'node baru') })),
        S('Now we change one arrow: the 5 points at the 8 instead of the 2. The chain is 5, 8, 2. The order matters: the new node pointed at the 2 first, so the 2 was never lost.', 'Sekarang kita mengubah satu panah: angka 5 menunjuk ke 8, bukan ke 2. Rantainya menjadi 5, 8, 2. Urutannya penting: node baru menunjuk ke 2 lebih dulu, jadi angka 2 tidak pernah hilang.', 3, n([5, 8, 2], { hi: [0], label: lab(0, 'arrow changed', 'panah diubah') })),
        S('Only two arrows were touched, however long the list is. That is why linked lists are good at adding in the middle.', 'Hanya dua panah yang disentuh, sepanjang apa pun daftarnya. Itu sebabnya linked list bagus untuk menambah di tengah.', 3, n([5, 8, 2])),
        S('Now we remove the 8 again. We do not shift anything. We point the 5 straight at the 2, skipping over the 8.', 'Sekarang kita menghapus angka 8 lagi. Kita tidak menggeser apa pun. Kita menunjuk angka 5 langsung ke angka 2, melewati angka 8.', 4, n([5, 8, 2], { links: [[0, 2], [1, 2]], hi: [0], label: lab(0, 'skips the 8', 'melewati 8') })),
        S('Nothing points at the 8 any more, so it is no longer part of the list. It fades away. Following the arrows from the head now gives 5, then 2.', 'Tidak ada lagi yang menunjuk ke 8, jadi ia bukan bagian dari daftar. Ia memudar. Mengikuti panah dari head sekarang menghasilkan 5, lalu 2.', 4, n([5, 8, 2], { links: [[0, 2]], dim: [1] })),
        S('The trade-off: a linked list is quick to add and remove, but slow to find the third box, because you must follow the arrows. An Array List is the opposite. Which one is better depends on what your program does most.', 'Pertukarannya: linked list cepat untuk menambah dan menghapus, tetapi lambat untuk mencari kotak ketiga, karena kamu harus mengikuti panah. Array List sebaliknya. Mana yang lebih baik tergantung apa yang paling sering dilakukan programmu.', 4, n([5, 2])),
      ],
    },
  ],
};

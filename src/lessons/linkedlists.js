import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. Boxes (nodes) are drawn spaced apart with arrows, see drawList in iso.js.
// frame extras: links [[from, to]], dim [idx], head (set below), label {i, text}.
const n = (cells, o = {}) => ({ cells, hi: [], head: true, ...o });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const linkedlists = {
  category: dataStructure, id: 'linkedlists', diagram: 'list', title: T('Linked List', 'Linked List'),
  preview: { cells: [5, 8, 2], hi: [1], head: true },
  blurb: T('Boxes joined by arrows, each pointing to the next one.', 'Kotak-kotak yang disambung panah, masing-masing menunjuk ke kotak berikutnya.'),
  lessons: [
    {
      title: T('A chain of boxes', 'Rantai kotak'), summary: T('Boxes that point to the next one.', 'Kotak yang menunjuk ke kotak berikutnya.'),
      code: { js: ['const c = { value: 2, next: null };', 'const b = { value: 8, next: c };', 'const a = { value: 5, next: b };'], py: ['c = {"value": 2, "next": None}', 'b = {"value": 8, "next": c}', 'a = {"value": 5, "next": b}'] },
      notes: [
        T('Makes a box (called a node) holding 2. Its next is empty, which means nothing comes after it.', 'Membuat sebuah kotak (disebut node) berisi 2. Next-nya kosong, artinya tidak ada apa pun sesudahnya.'),
        T('Makes a node holding 8 whose next arrow points at the node c.', 'Membuat node berisi 8 yang panah next-nya menunjuk ke node c.'),
        T('Makes a node holding 5 whose next arrow points at b. Following the arrows gives 5, then 8, then 2.', 'Membuat node berisi 5 yang panah next-nya menunjuk ke b. Mengikuti panah menghasilkan 5, lalu 8, lalu 2.'),
      ],
      quiz: { q: T('What does each node in a linked list hold?', 'Apa yang disimpan setiap node dalam linked list?'), options: [T('A value and an arrow to the next node', 'Sebuah nilai dan panah ke node berikutnya'), T('Only a value', 'Hanya sebuah nilai'), T('A position number', 'Sebuah nomor posisi')], answer: 0, why: T('The arrow is what joins the boxes into a chain.', 'Panah itulah yang menyambung kotak-kotak menjadi rantai.') },
      steps: [
        S('So far our boxes sat side by side in a row. A linked list is different: each box, called a node, holds a value and an arrow to the next box.', 'Sejauh ini kotak kita berderet berdampingan. Linked list berbeda: setiap kotak, yang disebut node, menyimpan sebuah nilai dan panah ke kotak berikutnya.', 0, n([2], { head: false, hi: [0], label: lab(0, 'value 2, nothing next', 'nilai 2, tidak ada lanjutan') })),
        S('This node holds 2, and its arrow leads nowhere. That makes it the end of the chain.', 'Node ini berisi 2, dan panahnya tidak menuju ke mana pun. Itu menjadikannya ujung rantai.', 0, n([2], { head: false, hi: [0] })),
        S('A second node holds 8. Its arrow points at the node holding 2.', 'Node kedua berisi 8. Panahnya menunjuk ke node yang berisi 2.', 1, n([8, 2], { head: false, hi: [0], label: lab(0, 'points at 2', 'menunjuk ke 2') })),
        S('A third node holds 5 and points at the 8. Follow the arrows and you read the chain: 5, then 8, then 2.', 'Node ketiga berisi 5 dan menunjuk ke 8. Ikuti panahnya dan kamu membaca rantai: 5, lalu 8, lalu 2.', 2, n([5, 8, 2], { hi: [0, 1, 2] })),
        S('The first node is called the head. We only need to remember the head, and the arrows lead us to all the rest.', 'Node pertama disebut head. Kita cukup mengingat head, dan panah akan menuntun kita ke yang lain.', 2, n([5, 8, 2], { hi: [0] })),
      ],
    },
    {
      title: T('Hop by hop', 'Lompat demi lompat'), summary: T('Reading a chain by following the arrows.', 'Membaca rantai dengan mengikuti panah.'),
      code: { js: ['const a = { value: 5, next: { value: 8, next: { value: 2, next: null } } };', 'let node = a;', 'console.log(node.value);', 'node = node.next;', 'console.log(node.value);'], py: ['a = {"value": 5, "next": {"value": 8, "next": {"value": 2, "next": None}}}', 'node = a', 'print(node["value"])', 'node = node["next"]', 'print(node["value"])'] },
      notes: [
        T('Builds the chain from the last lesson in one line: 5, then 8, then 2.', 'Membuat rantai dari pelajaran tadi dalam satu baris: 5, lalu 8, lalu 2.'),
        T('Starts at the head, the node a. The variable node is our finger: it points at the node we are looking at.', 'Mulai dari head, yaitu node a. Variabel node adalah jari kita: ia menunjuk ke node yang sedang kita lihat.'),
        T('Shows the value of the node we are on.', 'Menampilkan nilai node yang sedang kita tempati.'),
        T('Follows the arrow: node becomes the next node.', 'Mengikuti panah: node menjadi node berikutnya.'),
        T('Shows the value of the node we are on now.', 'Menampilkan nilai node yang sedang kita tempati sekarang.'),
      ],
      quiz: { q: T('To reach the third node, where do you start?', 'Untuk mencapai node ketiga, kamu mulai dari mana?'), options: [T('At the head, following the arrows', 'Dari head, mengikuti panah'), T('At the third node directly', 'Langsung di node ketiga'), T('At the last node', 'Di node terakhir')], answer: 0, why: T('There are no position numbers, so you always walk from the head along the arrows.', 'Tidak ada nomor posisi, jadi kamu selalu berjalan dari head mengikuti panah.') },
      steps: [
        S('Here is the same chain as before, written in one line.', 'Ini rantai yang sama seperti tadi, ditulis dalam satu baris.', 0, n([5, 8, 2])),
        S('To read the chain we start at the head. The variable node is our finger, and it points at the head.', 'Untuk membaca rantai kita mulai dari head. Variabel node adalah jari kita, dan ia menunjuk ke head.', 1, n([5, 8, 2], { hi: [0], label: lab(0, 'node is 5', 'node adalah 5') })),
        S('Show the value we are standing on: 5.', 'Tampilkan nilai yang sedang kita tempati: 5.', 2, n([5, 8, 2], { hi: [0], label: lab(0, 'shows 5', 'menampilkan 5') })),
        S('Now follow the arrow. The finger moves one hop, and node is now the 8.', 'Sekarang ikuti panah. Jari bergerak satu lompatan, dan node sekarang adalah 8.', 3, n([5, 8, 2], { hi: [1], label: lab(1, 'node is 8', 'node adalah 8') })),
        S('Show the value we are standing on now: 8.', 'Tampilkan nilai yang sedang kita tempati sekarang: 8.', 4, n([5, 8, 2], { hi: [1], label: lab(1, 'shows 8', 'menampilkan 8') })),
        S('We moved one hop at a time. To reach the third node we would need two hops from the head. We cannot jump straight to it, unlike an Array List.', 'Kita bergerak satu lompatan demi satu. Untuk mencapai node ketiga kita perlu dua lompatan dari head. Kita tidak bisa langsung melompat ke sana, tidak seperti Array List.', 4, n([5, 8, 2], { hi: [2], label: lab(2, 'two hops from head', 'dua lompatan dari head') })),
        S('The last node has nothing next, so that is where we must stop.', 'Node terakhir tidak punya lanjutan, jadi di situlah kita harus berhenti.', 4, n([5, 8, 2], { hi: [2] })),
      ],
    },
    {
      title: T('Adding a box', 'Menambah sebuah kotak'), summary: T('Change an arrow and nothing has to move.', 'Ubah satu panah dan tidak ada yang perlu bergeser.'),
      code: { js: ['const c = { value: 2, next: null };', 'const a = { value: 5, next: c };', 'const x = { value: 8, next: c };', 'a.next = x;'], py: ['c = {"value": 2, "next": None}', 'a = {"value": 5, "next": c}', 'x = {"value": 8, "next": c}', 'a["next"] = x'] },
      notes: [
        T('Makes a node holding 2 with nothing after it.', 'Membuat node berisi 2 tanpa apa pun sesudahnya.'),
        T('Makes a node holding 5 that points at the 2.', 'Membuat node berisi 5 yang menunjuk ke angka 2.'),
        T('Makes a new node holding 8 that also points at the 2.', 'Membuat node baru berisi 8 yang juga menunjuk ke angka 2.'),
        T('Changes the arrow of the 5 so it points at the new node instead of the 2. The chain is now 5, 8, 2.', 'Mengubah panah angka 5 agar menunjuk ke node baru, bukan ke angka 2. Rantainya sekarang 5, 8, 2.'),
      ],
      quiz: { q: T('To add a node in the middle, how many arrows change or get made?', 'Untuk menambah node di tengah, berapa panah yang diubah atau dibuat?'), options: [T('Just two', 'Hanya dua'), T('All of them', 'Semuanya'), T('None', 'Tidak ada')], answer: 0, why: T('The new node gets an arrow to the next node, and the node before it is pointed at the new one.', 'Node baru mendapat panah ke node berikutnya, dan node sebelumnya diarahkan ke node baru.') },
      steps: [
        S('First we make the end of the chain, a node holding 2.', 'Pertama kita membuat ujung rantai, node berisi 2.', 0, n([2], { head: false, hi: [0] })),
        S('We have a short chain: 5, then 2. We want to put an 8 between them.', 'Kita punya rantai pendek: 5, lalu 2. Kita ingin menaruh angka 8 di antaranya.', 1, n([5, 2])),
        S('In an Array List we would shift everything over. Here we just make a new node, 8, and point it at the 2. Nothing else moves.', 'Di Array List kita akan menggeser semuanya. Di sini kita cukup membuat node baru, 8, dan menunjukkannya ke angka 2. Tidak ada yang lain bergeser.', 2, n([5, 8, 2], { links: [[0, 2], [1, 2]], hi: [1], label: lab(1, 'new node', 'node baru') })),
        S('Now we change one arrow: the 5 points at the 8 instead of the 2.', 'Sekarang kita mengubah satu panah: angka 5 menunjuk ke 8, bukan ke 2.', 3, n([5, 8, 2], { hi: [0], label: lab(0, 'arrow changed', 'panah diubah') })),
        S('The chain is now 5, 8, 2. Only two arrows were touched, however long the list is.', 'Rantai sekarang adalah 5, 8, 2. Hanya dua panah yang disentuh, sepanjang apa pun daftarnya.', 3, n([5, 8, 2])),
        S('So adding is quick once you are at the right spot. But getting there means following the arrows from the head, which takes longer in a long list.', 'Jadi menambah itu cepat bila kamu sudah di tempat yang tepat. Tapi untuk sampai ke sana harus mengikuti panah dari head, yang makin lama pada daftar panjang.', 3, n([5, 8, 2])),
      ],
    },
  ],
};

import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. A tree frame lists the circles level by level: A, then its two children B and C,
// then B's children D and E, and so on (drawTree in iso.js). null leaves a slot empty.
const f = (cells, hi = [], label) => ({ cells, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });
const TREE = ['A', 'B', 'C', 'D', 'E'];

export const trees = {
  category: dataStructure, id: 'trees', diagram: 'tree', title: T('Tree', 'Tree'),
  preview: f(TREE, [0]),
  blurb: T('Circles arranged in levels, like a family tree.', 'Lingkaran yang tersusun dalam tingkatan, seperti pohon keluarga.'),
  lessons: [
    {
      title: T('Circles in levels', 'Lingkaran dalam tingkatan'), summary: T('Root, parent, child and leaf.', 'Root, parent, child, dan leaf.'),
      code: { js: ['const d = { value: "D", children: [] };', 'const e = { value: "E", children: [] };', 'const b = { value: "B", children: [d, e] };', 'const c = { value: "C", children: [] };', 'const a = { value: "A", children: [b, c] };'], py: ['d = {"value": "D", "children": []}', 'e = {"value": "E", "children": []}', 'b = {"value": "B", "children": [d, e]}', 'c = {"value": "C", "children": []}', 'a = {"value": "A", "children": [b, c]}'] },
      notes: [
        T('Makes a circle D with no children: its list of children is empty.', 'Membuat lingkaran D tanpa anak: daftar anaknya kosong.'),
        T('Makes a circle E, also with no children.', 'Membuat lingkaran E, juga tanpa anak.'),
        T('Makes a circle B whose children are D and E.', 'Membuat lingkaran B yang anak-anaknya adalah D dan E.'),
        T('Makes a circle C with no children.', 'Membuat lingkaran C tanpa anak.'),
        T('Makes a circle A whose children are B and C. A is at the top of the tree.', 'Membuat lingkaran A yang anak-anaknya adalah B dan C. A ada di puncak pohon.'),
      ],
      quiz: { q: T('What do we call the circle at the very top of a tree?', 'Apa sebutan untuk lingkaran paling atas dari sebuah tree?'), options: [T('The root', 'Root'), T('A leaf', 'Leaf'), T('A child', 'Child')], answer: 0, why: T('The top circle is the root. Everything else hangs below it.', 'Lingkaran paling atas adalah root. Semua yang lain tergantung di bawahnya.') },
      steps: [
        S('Not everything fits in a row. A family tree, or the folders on a computer, are arranged in levels. Programmers call this a tree.', 'Tidak semua hal muat dalam satu baris. Pohon keluarga, atau folder di komputer, tersusun dalam tingkatan. Programmer menyebut ini tree.', 4, f(TREE)),
        S('The circle at the top is called the root. Everything else hangs below it.', 'Lingkaran paling atas disebut root. Semua yang lain tergantung di bawahnya.', 4, f(TREE, [0], lab(0, 'the root', 'root'))),
        S('The circles right below a circle are its children, and the circle above is their parent. A is the parent of B and C.', 'Lingkaran tepat di bawah sebuah lingkaran adalah anak-anaknya, dan lingkaran di atasnya adalah orang tuanya. A adalah parent dari B dan C.', 4, f(TREE, [1, 2], lab(1, 'children of A', 'anak-anak A'))),
        S('A circle with no children is called a leaf. D, E and C are leaves.', 'Lingkaran tanpa anak disebut leaf. D, E, dan C adalah leaf.', 0, f(TREE, [3, 4, 2], lab(3, 'leaves', 'leaf'))),
        S('E is made the same way as D, with an empty list.', 'E dibuat sama seperti D, dengan daftar kosong.', 1, f(TREE, [4], lab(4, 'E', 'E'))),
        S('In code, each circle keeps a list of its children. B keeps D and E in its list. D and E have empty lists, so they are leaves.', 'Di kode, setiap lingkaran menyimpan daftar anak-anaknya. B menyimpan D dan E di daftarnya. D dan E punya daftar kosong, jadi mereka leaf.', 2, f(TREE, [1, 3, 4], lab(1, 'B lists D and E', 'B mendaftar D dan E'))),
        S('C is also made with an empty list, so it is a leaf too.', 'C juga dibuat dengan daftar kosong, jadi ia juga leaf.', 3, f(TREE, [2], lab(2, 'C', 'C'))),
        S('A lists B and C. Follow the lists down from A and you reach every circle. Folders on your computer work the same way.', 'A mendaftar B dan C. Ikuti daftarnya turun dari A dan kamu mencapai setiap lingkaran. Folder di komputermu bekerja dengan cara yang sama.', 4, f(TREE, [0])),
      ],
    },
    {
      title: T('Walking down', 'Berjalan ke bawah'), summary: T('Reaching a circle by following the children.', 'Mencapai sebuah lingkaran dengan mengikuti anak-anaknya.'),
      code: { js: ['const a = { value: "A", children: [{ value: "B", children: [{ value: "D", children: [] }, { value: "E", children: [] }] }, { value: "C", children: [] }] };', 'let node = a;', 'console.log(node.value);', 'node = node.children[0];', 'console.log(node.value);', 'node = node.children[0];', 'console.log(node.value);'], py: ['a = {"value": "A", "children": [{"value": "B", "children": [{"value": "D", "children": []}, {"value": "E", "children": []}]}, {"value": "C", "children": []}]}', 'node = a', 'print(node["value"])', 'node = node["children"][0]', 'print(node["value"])', 'node = node["children"][0]', 'print(node["value"])'] },
      notes: [
        T('Builds the tree from the last lesson in one line.', 'Membuat tree dari pelajaran tadi dalam satu baris.'),
        T('Starts at the root, the circle a. The variable node is our finger: it points at the circle we are looking at.', 'Mulai dari root, yaitu lingkaran a. Variabel node adalah jari kita: ia menunjuk ke lingkaran yang sedang kita lihat.'),
        T('Shows the value of the circle we are on.', 'Menampilkan nilai lingkaran yang sedang kita tempati.'),
        T('Moves the finger down to the first child of this circle. Position 0 means the first one.', 'Menggerakkan jari turun ke anak pertama dari lingkaran ini. Posisi 0 berarti yang pertama.'),
        T('Shows the value of the circle we are on now.', 'Menampilkan nilai lingkaran yang sedang kita tempati sekarang.'),
        T('Moves down to the first child again.', 'Turun ke anak pertama lagi.'),
        T('Shows the value of the circle we are on now.', 'Menampilkan nilai lingkaran yang sedang kita tempati sekarang.'),
      ],
      quiz: { q: T('Starting at A, which path reaches D?', 'Mulai dari A, jalur mana yang mencapai D?'), options: [T('A, then B, then D', 'A, lalu B, lalu D'), T('A, then C, then D', 'A, lalu C, lalu D'), T('A, then D', 'A, lalu D')], answer: 0, why: T('D is a child of B, and B is a child of A. You go down one level at a time.', 'D adalah anak dari B, dan B adalah anak dari A. Kamu turun satu tingkat demi satu.') },
      steps: [
        S('Here is the same tree as before, written in one line.', 'Ini tree yang sama seperti tadi, ditulis dalam satu baris.', 0, f(TREE)),
        S('To find a circle in a tree, we always start at the root. The variable node is our finger, and it points at A.', 'Untuk menemukan lingkaran di dalam tree, kita selalu mulai dari root. Variabel node adalah jari kita, dan ia menunjuk ke A.', 1, f(TREE, [0], lab(0, 'node is A', 'node adalah A'))),
        S('Show the value we are standing on: A.', 'Tampilkan nilai yang sedang kita tempati: A.', 2, f(TREE, [0], lab(0, 'shows A', 'menampilkan A'))),
        S('Now move down. children[0] means the first child, so the finger goes down to B.', 'Sekarang turun. children[0] berarti anak pertama, jadi jari turun ke B.', 3, f(TREE, [1], lab(1, 'node is B', 'node adalah B'))),
        S('Show the value we are standing on: B.', 'Tampilkan nilai yang sedang kita tempati: B.', 4, f(TREE, [1], lab(1, 'shows B', 'menampilkan B'))),
        S('Move down again. The first child of B is D, so the finger goes to D.', 'Turun lagi. Anak pertama dari B adalah D, jadi jari pindah ke D.', 5, f(TREE, [3], lab(3, 'node is D', 'node adalah D'))),
        S('Show D. It is a leaf, so we cannot go lower: asking for its child gives nothing in JavaScript and an error in Python.', 'Tampilkan D. Ia leaf, jadi kita tidak bisa turun lagi: meminta anaknya tidak memberi apa pun di JavaScript dan error di Python.', 6, f(TREE, [3], lab(3, 'a leaf: the end', 'leaf: ujungnya'))),
      ],
    },
  ],
};

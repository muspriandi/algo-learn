import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. A graph frame lists the towns (up to five) and the roads between them as pairs of
// positions; hiEdges draws some roads bold (drawGraph in iso.js). Town order: A B C D E, laid out as a ring.
const TOWNS = ['A', 'B', 'C', 'D', 'E'];
const ROADS = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4]]; // A-B, A-C, B-D, C-E, D-E
const g = (hi = [], label, hiEdges = []) => ({ cells: TOWNS, edges: ROADS, hi, label, hiEdges });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const graphs = {
  category: dataStructure, id: 'graphs', diagram: 'graph', title: T('Graph', 'Graph'),
  preview: g([0], null, [[0, 1], [0, 2]]),
  blurb: T('Dots joined by lines, like a map of towns and roads.', 'Titik-titik yang dihubungkan garis, seperti peta kota dan jalan.'),
  lessons: [
    {
      title: T('Dots and lines', 'Titik dan garis'), summary: T('Nodes, edges, and how to write a map in code.', 'Node, edge, dan cara menulis sebuah peta di kode.'),
      code: { js: ['const roads = {', '  A: ["B", "C"],', '  B: ["A", "D"],', '  C: ["A", "E"],', '  D: ["B", "E"],', '  E: ["C", "D"],', '};'], py: ['roads = {', '    "A": ["B", "C"],', '    "B": ["A", "D"],', '    "C": ["A", "E"],', '    "D": ["B", "E"],', '    "E": ["C", "D"],', '}'] },
      notes: [
        T('Starts a hash table named roads. For each town, it will keep a list of the towns it is joined to.', 'Memulai hash table bernama roads. Untuk setiap kota, ia akan menyimpan daftar kota yang terhubung dengannya.'),
        T('Town A is joined to B and C.', 'Kota A terhubung ke B dan C.'),
        T('Town B is joined to A and D.', 'Kota B terhubung ke A dan D.'),
        T('Town C is joined to A and E.', 'Kota C terhubung ke A dan E.'),
        T('Town D is joined to B and E.', 'Kota D terhubung ke B dan E.'),
        T('Town E is joined to C and D.', 'Kota E terhubung ke C dan D.'),
        T('The end of the map.', 'Akhir peta.'),
      ],
      quiz: { q: T('In a graph, what do we call the lines between the dots?', 'Pada graph, apa sebutan untuk garis di antara titik-titik?'), options: [T('Edges', 'Edge'), T('Nodes', 'Node'), T('Leaves', 'Leaf')], answer: 0, why: T('The dots are nodes, and the lines between them are edges.', 'Titiknya adalah node, dan garis di antaranya adalah edge.') },
      steps: [
        S('Some things are joined in a web, not in a row or in levels: a map of towns and roads, or friends on a phone. Programmers call this a graph.', 'Beberapa hal terhubung seperti jaring, bukan berderet atau bertingkat: peta kota dan jalan, atau teman di ponsel. Programmer menyebut ini graph.', 0, g()),
        S('A graph is made of dots and lines. The dots are called nodes, and the lines between them are called edges. Here the nodes are five towns, A to E, and the edges are roads.', 'Graph terdiri dari titik dan garis. Titiknya disebut node, dan garis di antaranya disebut edge. Di sini node-nya adalah lima kota, A sampai E, dan edge-nya adalah jalan.', 0, g([0, 1, 2, 3, 4], lab(0, 'five nodes', 'lima node'))),
        S('In code, for each town we write down which towns it is joined to. Town A has roads to B and C.', 'Di kode, untuk setiap kota kita menuliskan kota mana saja yang terhubung dengannya. Kota A punya jalan ke B dan C.', 1, g([0, 1, 2], lab(0, 'A: B and C', 'A: B dan C'), [[0, 1], [0, 2]])),
        S('Town B has roads to A and D.', 'Kota B punya jalan ke A dan D.', 2, g([1, 0, 3], lab(1, 'B: A and D', 'B: A dan D'), [[1, 0], [1, 3]])),
        S('Roads work both ways. A lists B, and B lists A. It is the same road, written from each end.', 'Jalan bisa dilalui dua arah. A mencantumkan B, dan B mencantumkan A. Itu jalan yang sama, ditulis dari tiap ujung.', 2, g([0, 1], lab(0, 'same road both ways', 'jalan sama dua arah'), [[0, 1]])),
        S('Town C has roads to A and E.', 'Kota C punya jalan ke A dan E.', 3, g([2, 0, 4], lab(2, 'C: A and E', 'C: A dan E'), [[2, 0], [2, 4]])),
        S('Town D has roads to B and E.', 'Kota D punya jalan ke B dan E.', 4, g([3, 1, 4], lab(3, 'D: B and E', 'D: B dan E'), [[3, 1], [3, 4]])),
        S('We do this for every town, and the whole map is written down. The roads form a loop: A, B, D, E, C and back to A.', 'Kita melakukannya untuk setiap kota, dan seluruh peta tertulis. Jalan-jalannya membentuk lingkaran: A, B, D, E, C, dan kembali ke A.', 5, g([], null, ROADS)),
      ],
    },
    {
      title: T('Finding neighbours', 'Mencari tetangga'), summary: T('Who is next door, and moving along a road.', 'Siapa yang bersebelahan, dan berpindah lewat sebuah jalan.'),
      code: { js: ['const roads = { A: ["B", "C"], B: ["A", "D"], C: ["A", "E"], D: ["B", "E"], E: ["C", "D"] };', 'let town = "A";', 'console.log(roads[town]);', 'town = roads[town][0];', 'console.log(roads[town]);'], py: ['roads = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "E"], "D": ["B", "E"], "E": ["C", "D"]}', 'town = "A"', 'print(roads[town])', 'town = roads[town][0]', 'print(roads[town])'] },
      notes: [
        T('Writes down the map from the last lesson in one line.', 'Menulis peta dari pelajaran tadi dalam satu baris.'),
        T('Starts at town A, the first town. The variable town is our finger: it points at the town we are in.', 'Mulai di kota A, kota pertama. Variabel town adalah jari kita: ia menunjuk ke kota tempat kita berada.'),
        T('Looks up the list for this town and shows it: the neighbours of A are B and C.', 'Mencari daftar untuk kota ini dan menampilkannya: tetangga A adalah B dan C.'),
        T('Moves the finger along the first road, to the first neighbour: town becomes B.', 'Menggerakkan jari lewat jalan pertama, ke tetangga pertama: town menjadi B.'),
        T('Shows the neighbours of B: A and D.', 'Menampilkan tetangga B: A dan D.'),
      ],
      quiz: { q: T('Town A is joined to B and C. Which towns can you reach from A in one step?', 'Kota A terhubung ke B dan C. Kota mana yang bisa dicapai dari A dalam satu langkah?'), options: [T('B and C', 'B dan C'), T('D and E', 'D dan E'), T('Only B', 'Hanya B')], answer: 0, why: T('One step means one road, and A has roads to B and C.', 'Satu langkah berarti satu jalan, dan A punya jalan ke B dan C.') },
      steps: [
        S('Here is the same map as before, written in one line.', 'Ini peta yang sama seperti tadi, ditulis dalam satu baris.', 0, g()),
        S('Let us walk around the map. The variable town is our finger, and it starts at A.', 'Mari berjalan di peta. Variabel town adalah jari kita, dan ia mulai di A.', 1, g([0], lab(0, 'we are at A', 'kita di A'))),
        S('roads[town] looks up this town in the map and gives its list of neighbours. The neighbours of A are B and C.', 'roads[town] mencari kota ini di peta dan memberi daftar tetangganya. Tetangga A adalah B dan C.', 2, g([1, 2], lab(1, 'neighbours: B, C', 'tetangga: B, C'), [[0, 1], [0, 2]])),
        S('Now we travel along the first road. roads[town][0] is the first neighbour, B, so the finger moves to B.', 'Sekarang kita berjalan lewat jalan pertama. roads[town][0] adalah tetangga pertama, B, jadi jari berpindah ke B.', 3, g([1], lab(1, 'we moved to B', 'kita pindah ke B'), [[0, 1]])),
        S('From B, the neighbours are A and D. We can go back to A, or on to D.', 'Dari B, tetangganya adalah A dan D. Kita bisa kembali ke A, atau lanjut ke D.', 4, g([0, 3], lab(3, 'neighbours: A, D', 'tetangga: A, D'), [[1, 0], [1, 3]])),
        S('Unlike a tree, a graph can lead you around in a loop and back to where you started. That is fine, and it is just like real roads.', 'Tidak seperti tree, graph bisa membawamu berputar dan kembali ke tempat awal. Itu tidak masalah, dan sama seperti jalan sungguhan.', 4, g([], null, ROADS)),
        S('Maps, friends on a social app and metro lines are all graphs. Whenever things are joined to many others, think graph.', 'Peta, teman di aplikasi sosial, dan jalur metro semuanya adalah graph. Kapan pun sesuatu terhubung ke banyak hal lain, pikirkan graph.', 4, g([])),
      ],
    },
  ],
};

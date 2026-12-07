import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. A queue is drawn as a row, front on the left; `diagram: 'queue'` labels the two ends.
// An empty line is one empty slot ([null]).
const f = (cells, hi = [], label) => ({ cells, hi, label });
const L3 = [5, 8, 2];
const MAKE3 = T('Makes a line of three: 5 at the front, then 8, then 2 at the back, and names it queue.', 'Membuat antrean berisi tiga: 5 di depan, lalu 8, lalu 2 di belakang, dan menamainya queue.');

export const queues = {
  category: dataStructure, id: 'queues', diagram: 'queue', title: T('Queue', 'Queue'), preview: f([5, 8, 2, 9]),
  blurb: T('A line where the first one in is the first one out.', 'Antrean: yang pertama masuk adalah yang pertama keluar.'),
  lessons: [
    {
      title: T('A line at the shop', 'Antrean di toko'), summary: T('Join at the back, leave from the front.', 'Bergabung di belakang, keluar dari depan.'),
      code: { js: ['const queue = [5, 8];', 'queue.push(2);', 'queue.push(9);'], py: ['queue = [5, 8]', 'queue.append(2)', 'queue.append(9)'] },
      notes: [T('Makes a line with 5 at the front and 8 behind it, and names it queue.', 'Membuat antrean dengan 5 di depan dan 8 di belakangnya, lalu menamainya queue.'), T('Adds a 2 at the back of the line.', 'Menambahkan angka 2 di belakang antrean.'), T('Adds a 9 at the back, behind the 2.', 'Menambahkan angka 9 di belakang, tepat di belakang angka 2.')],
      quiz: { q: T('A line has 5 at the front and 8 behind it. A 2 joins. Where does the 2 stand?', 'Antrean punya 5 di depan dan 8 di belakangnya. Angka 2 bergabung. Di mana angka 2 berdiri?'), options: [T('At the front', 'Di depan'), T('At the back', 'Di belakang'), T('In the middle', 'Di tengah')], answer: 1, why: T('New arrivals always join at the back.', 'Yang baru datang selalu bergabung di belakang.') },
      steps: [
        { say: T('Think of people waiting in a line at a shop. New people join at the back, and the person at the front is served first. Programmers call this a queue.',
                 'Bayangkan orang-orang mengantre di toko. Orang baru bergabung di belakang, dan orang paling depan dilayani lebih dulu. Programmer menyebut ini queue.'), line: 0, frame: f([5, 8]) },
        { say: T('Joining the line is called enqueue (in code, push). A 2 arrives and joins the back.', 'Bergabung ke antrean disebut enqueue (di kode, push). Angka 2 datang dan bergabung di belakang.'), line: 1, frame: f([5, 8, 2], [2], { i: 2, text: T('joined the back', 'bergabung di belakang') }) },
        { say: T('Another person, the 9, joins behind the 2. The line grows to the right.', 'Satu orang lagi, angka 9, bergabung di belakang angka 2. Antreannya memanjang ke kanan.'), line: 2, frame: f([5, 8, 2, 9], [3], { i: 3, text: T('newest', 'terbaru') }) },
        { say: T('Everyone waits for their turn in the order they arrived. Nobody can jump the line. That is what makes it a queue.', 'Semua menunggu giliran sesuai urutan datangnya. Tidak ada yang boleh menyerobot. Itu yang membuatnya disebut queue.'), line: 2, frame: f([5, 8, 2, 9]) },
      ],
    },
    {
      title: T('Serving the front', 'Melayani yang di depan'), summary: T('The first one in is the first one out.', 'Yang pertama masuk adalah yang pertama keluar.'),
      code: { js: ['const queue = [5, 8, 2];', 'queue.shift();', 'queue.shift();'], py: ['queue = [5, 8, 2]', 'queue.pop(0)', 'queue.pop(0)'] },
      notes: [MAKE3, T('Takes the person at the front off the line and hands them to you. You get the 5.', 'Mengambil orang paling depan dari antrean dan memberikannya padamu. Kamu mendapat angka 5.'), T('Takes the next person at the front. Now you get the 8.', 'Mengambil orang paling depan berikutnya. Sekarang kamu mendapat angka 8.')],
      quiz: { q: T('A line holds 5, 8 and 2, with the 5 at the front. You serve one person. Who is it?', 'Antrean berisi 5, 8, dan 2, dengan 5 di depan. Kamu melayani satu orang. Siapa dia?'), options: ['5', '8', '2'], answer: 0, why: T('The front of the line is served first: first in, first out.', 'Orang paling depan dilayani lebih dulu: yang pertama masuk, pertama keluar.') },
      steps: [
        { say: T('Here is a line of three. The 5 is at the front because it came first.', 'Ini antrean berisi tiga orang. Angka 5 ada di depan karena datang paling awal.'), line: 0, frame: f(L3) },
        { say: T('Serving the next person is called dequeue. In code it is shift (in Python, pop(0)). It takes the person at the front, so we get the 5.',
                 'Melayani orang berikutnya disebut dequeue. Di kode namanya shift (di Python, pop(0)). Ia mengambil orang paling depan, jadi kita mendapat angka 5.'), line: 1, frame: f([8, 2], [0], { i: 0, text: T('5 was served', '5 dilayani') }) },
        { say: T('Do it again and the 8 is served. Everyone steps forward one place. First in, first out.', 'Lakukan lagi dan angka 8 dilayani. Semua maju satu tempat. Yang pertama masuk, pertama keluar.'), line: 2, frame: f([2], [0], { i: 0, text: T('8 was served', '8 dilayani') }) },
        { say: T('The 2 came last, so it waits longest. If the line is empty there is no one to serve: JavaScript answers undefined, and Python stops with an error.',
                 'Angka 2 datang paling akhir, jadi menunggu paling lama. Kalau antrean kosong, tidak ada yang bisa dilayani: JavaScript menjawab undefined, dan Python berhenti dengan error.'), line: 2, frame: f([null], [], { i: 0, text: T('empty line', 'antrean kosong') }) },
      ],
    },
    {
      title: T('Who is next?', 'Siapa berikutnya?'), summary: T('Look at the front without serving.', 'Lihat yang di depan tanpa melayani.'),
      code: { js: ['const queue = [5, 8, 2];', 'queue[0];', 'queue.length;'], py: ['queue = [5, 8, 2]', 'queue[0]', 'len(queue)'] },
      notes: [MAKE3, T('Looks at the person at the front, the 5, but leaves them in line.', 'Melihat orang paling depan, yaitu angka 5, tapi membiarkannya tetap mengantre.'), T('Asks how many people are in the line. The answer is 3.', 'Bertanya ada berapa orang di antrean. Jawabannya 3.')],
      quiz: { q: T('What does looking at the front of a queue do to the line?', 'Apa yang terjadi pada antrean saat kamu melihat orang paling depan?'), options: [T('Serves the first person', 'Melayani orang pertama'), T('Nothing, the line stays the same', 'Tidak ada, antrean tetap sama'), T('Moves the first person to the back', 'Memindahkan orang pertama ke belakang')], answer: 1, why: T('Looking only looks. Nobody is served or moved.', 'Melihat hanya melihat. Tidak ada yang dilayani atau dipindah.') },
      steps: [
        { say: T('Sometimes you only want to know who is next, without serving them.', 'Kadang kamu cuma ingin tahu siapa yang berikutnya, tanpa melayaninya.'), line: 0, frame: f(L3) },
        { say: T('Looking at the front tells you who is next. Nobody leaves, and the line stays exactly the same.', 'Melihat bagian depan memberi tahu siapa yang berikutnya. Tidak ada yang keluar, dan antrean tetap sama persis.'), line: 1, frame: f(L3, [0], { i: 0, text: T('next: 5', 'berikutnya: 5') }) },
        { say: T('You can also ask how long the line is. Here there are 3 people.', 'Kamu juga bisa bertanya seberapa panjang antreannya. Di sini ada 3 orang.'), line: 2, frame: f(L3, [0, 1, 2]) },
      ],
    },
    {
      title: T('Print jobs, a real use', 'Antrean cetak, contoh nyata'), summary: T('Why printers handle jobs in order.', 'Kenapa printer mengerjakan tugas berurutan.'),
      code: { js: ['const jobs = ["A"];', 'jobs.push("B");', 'jobs.shift();', 'jobs.shift();'], py: ['jobs = ["A"]', 'jobs.append("B")', 'jobs.pop(0)', 'jobs.pop(0)'] },
      notes: [T('Makes a queue of print jobs with document A waiting.', 'Membuat antrean tugas cetak dengan dokumen A yang menunggu.'), T('Document B joins the back of the queue.', 'Dokumen B bergabung di belakang antrean.'), T('The printer takes the job at the front, which is A.', 'Printer mengambil tugas paling depan, yaitu A.'), T('The printer takes the next job, which is B.', 'Printer mengambil tugas berikutnya, yaitu B.')],
      quiz: { q: T('Documents A, then B, then C are sent to the printer. Which one prints first?', 'Dokumen A, lalu B, lalu C dikirim ke printer. Mana yang dicetak pertama?'), options: ['A', 'B', 'C'], answer: 0, why: T('A queue is first in, first out, and A was sent first.', 'Queue itu yang pertama masuk, pertama keluar, dan A dikirim paling awal.') },
      steps: [
        { say: T('Every printer keeps a queue. You send document A, and it waits for its turn.', 'Setiap printer punya antrean. Kamu mengirim dokumen A, dan ia menunggu gilirannya.'), line: 0, frame: f(['A']) },
        { say: T('Someone else sends document B. It joins the back of the queue.', 'Orang lain mengirim dokumen B. Ia bergabung di belakang antrean.'), line: 1, frame: f(['A', 'B'], [1], { i: 1, text: T('newest', 'terbaru') }) },
        { say: T('The printer is free, so it takes the job at the front. A prints first, because it was sent first.', 'Printer sedang bebas, jadi ia mengambil tugas paling depan. A dicetak lebih dulu, karena dikirim lebih dulu.'), line: 2, frame: f(['B'], [0], { i: 0, text: T('A is printing', 'A sedang dicetak') }) },
        { say: T('Then B prints. Nobody gets skipped, so it is fair. That is why queues are used wherever things must be handled in the order they arrive.', 'Lalu B dicetak. Tidak ada yang terlewat, jadi adil. Itu sebabnya queue dipakai di mana pun hal harus ditangani sesuai urutan datangnya.'), line: 3, frame: f([null], [], { i: 0, text: T('all done', 'semua selesai') }) },
      ],
    },
  ],
};

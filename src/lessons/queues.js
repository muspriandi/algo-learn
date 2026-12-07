import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. A queue is drawn as a row, front on the left; `diagram: 'queue'` labels the two ends.
// An empty line is one empty slot ([null]).
const f = (cells, hi = [], label) => ({ cells, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });
const L3 = [5, 8, 2];
const MAKE3 = T('Makes a line of three: 5 at the front, then 8, then 2 at the back, and names it queue.', 'Membuat antrean berisi tiga: 5 di depan, lalu 8, lalu 2 di belakang, dan menamainya queue.');

export const queues = {
  category: dataStructure, id: 'queues', diagram: 'queue', title: T('Queue', 'Queue'), preview: f([5, 8, 2, 9]),
  blurb: T('A line where the first one in is the first one out.', 'Antrean: yang pertama masuk adalah yang pertama keluar.'),
  lessons: [
    {
      title: T('A line at the shop', 'Antrean di toko'), summary: T('Join at the back, leave from the front: first in, first out.', 'Bergabung di belakang, keluar dari depan: yang pertama masuk, pertama keluar.'),
      code: { js: ['const queue = [5, 8];', 'queue.push(2);', 'queue.push(9);'], py: ['queue = [5, 8]', 'queue.append(2)', 'queue.append(9)'] },
      notes: [T('Makes a line with 5 at the front and 8 behind it, and names it queue.', 'Membuat antrean dengan 5 di depan dan 8 di belakangnya, lalu menamainya queue.'), T('Adds a 2 at the back of the line.', 'Menambahkan angka 2 di belakang antrean.'), T('Adds a 9 at the back, behind the 2.', 'Menambahkan angka 9 di belakang, tepat di belakang angka 2.')],
      quiz: { q: T('A line has 5 at the front and 8 behind it. A 2 joins. Where does the 2 stand?', 'Antrean punya 5 di depan dan 8 di belakangnya. Angka 2 bergabung. Di mana angka 2 berdiri?'), options: [T('At the front', 'Di depan'), T('At the back', 'Di belakang'), T('In the middle', 'Di tengah')], answer: 1, why: T('New arrivals always join at the back.', 'Yang baru datang selalu bergabung di belakang.') },
      steps: [
        S('Think of people waiting in a line at a shop. New people join at the back, and the person at the front is served first. Programmers call this a queue. Here two people wait: 5 at the front, 8 behind.', 'Bayangkan orang-orang mengantre di toko. Orang baru bergabung di belakang, dan orang paling depan dilayani lebih dulu. Programmer menyebut ini queue. Di sini dua orang menunggu: 5 di depan, 8 di belakangnya.', 0, f([5, 8])),
        S('Joining the line is called enqueue (in code, push). A 2 arrives and joins the back.', 'Bergabung ke antrean disebut enqueue (di kode, push). Angka 2 datang dan bergabung di belakang.', 1, f([5, 8, 2], [2], lab(2, 'joined the back', 'bergabung di belakang'))),
        S('Another person, the 9, joins behind the 2. The line grows to the right, and nobody in it has to move.', 'Satu orang lagi, angka 9, bergabung di belakang angka 2. Antreannya memanjang ke kanan, dan tidak ada yang perlu bergeser.', 2, f([5, 8, 2, 9], [3], lab(3, 'newest', 'terbaru'))),
        S('Everyone waits for their turn in the order they arrived. Nobody can jump the line. That is what makes it a queue.', 'Semua menunggu giliran sesuai urutan datangnya. Tidak ada yang boleh menyerobot. Itu yang membuatnya disebut queue.', 2, f([5, 8, 2, 9])),
        S('This fairness is the whole point. Compare it with a stack: in a stack the newest thing leaves first, and in a queue the oldest thing leaves first. Same row of things, opposite rule.', 'Keadilan ini adalah intinya. Bandingkan dengan stack: di stack yang terbaru keluar duluan, dan di queue yang terlama keluar duluan. Barisan yang sama, aturan yang berlawanan.', 2, f([5, 8, 2, 9], [0], lab(0, 'oldest, leaves first', 'terlama, keluar duluan'))),
      ],
    },
    {
      title: T('Serving and peeking', 'Melayani dan mengintip'), summary: T('Take the front, look at the front, and an empty line.', 'Mengambil yang di depan, melihat yang di depan, dan antrean kosong.'),
      code: { js: ['const queue = [5, 8, 2];', 'queue[0];', 'queue.shift();', 'queue.shift();', 'queue.length;'], py: ['queue = [5, 8, 2]', 'queue[0]', 'queue.pop(0)', 'queue.pop(0)', 'len(queue)'] },
      notes: [
        MAKE3,
        T('Looks at the person at the front, the 5, but leaves them in line.', 'Melihat orang paling depan, yaitu angka 5, tapi membiarkannya tetap mengantre.'),
        T('Takes the person at the front off the line and hands them to you. You get the 5. In Python this is pop(0), taking from position 0.', 'Mengambil orang paling depan dari antrean dan memberikannya padamu. Kamu mendapat angka 5. Di Python ini pop(0), mengambil dari posisi 0.'),
        T('Takes the next person at the front. Now you get the 8.', 'Mengambil orang paling depan berikutnya. Sekarang kamu mendapat angka 8.'),
        T('Asks how many people are in the line right now. After two people were served, 1 is left.', 'Bertanya ada berapa orang di antrean saat ini. Setelah dua orang dilayani, tersisa 1.'),
      ],
      quiz: { q: T('A line holds 5, 8 and 2, with the 5 at the front. You serve one person. Who is it?', 'Antrean berisi 5, 8, dan 2, dengan 5 di depan. Kamu melayani satu orang. Siapa dia?'), options: ['5', '8', '2'], answer: 0, why: T('The front of the line is served first: first in, first out.', 'Orang paling depan dilayani lebih dulu: yang pertama masuk, pertama keluar.') },
      steps: [
        S('Here is a line of three. The 5 is at the front because it came first, and the 2 is at the back because it came last.', 'Ini antrean berisi tiga. Angka 5 ada di depan karena datang paling awal, dan angka 2 ada di belakang karena datang paling akhir.', 0, f(L3)),
        S('Sometimes you only want to know who is next, without serving them. queue[0] looks at the front. Nobody leaves, and the line stays exactly the same.', 'Kadang kamu cuma ingin tahu siapa yang berikutnya, tanpa melayaninya. queue[0] melihat bagian depan. Tidak ada yang keluar, dan antrean tetap sama persis.', 1, f(L3, [0], lab(0, 'next: 5', 'berikutnya: 5'))),
        S('Serving the next person is called dequeue. In code it is shift (in Python, pop(0)). It takes the person at the front, so we get the 5.', 'Melayani orang berikutnya disebut dequeue. Di kode namanya shift (di Python, pop(0)). Ia mengambil orang paling depan, jadi kita mendapat angka 5.', 2, f([8, 2], [0], lab(0, '5 was served', '5 dilayani'))),
        S('Everyone behind steps forward one place. The 8 is the new front. Do it again and the 8 is served. First in, first out.', 'Semua di belakangnya maju satu tempat. Angka 8 menjadi yang terdepan. Lakukan lagi dan angka 8 dilayani. Yang pertama masuk, pertama keluar.', 3, f([2], [0], lab(0, '8 was served', '8 dilayani'))),
        S('Now only the 2 is left, so the length of the line is 1. The 2 came last, so it waited longest.', 'Sekarang tinggal angka 2, jadi panjang antrean adalah 1. Angka 2 datang paling akhir, jadi ia menunggu paling lama.', 4, f([2], [0], lab(0, 'length: 1', 'panjang: 1'))),
        S('If the line is empty there is no one to serve: JavaScript answers undefined, and Python stops with an error. So check the length before serving.', 'Kalau antrean kosong tidak ada yang bisa dilayani: JavaScript menjawab undefined, dan Python berhenti dengan error. Jadi periksa panjangnya sebelum melayani.', 4, f([null], [], lab(0, 'empty line', 'antrean kosong'))),
      ],
    },
    {
      title: T('Print jobs, a real use', 'Antrean cetak, contoh nyata'), summary: T('Why printers handle jobs in order, and queue versus stack.', 'Kenapa printer mengerjakan tugas berurutan, dan queue dibanding stack.'),
      code: { js: ['const jobs = ["A"];', 'jobs.push("B");', 'jobs.push("C");', 'jobs.shift();', 'jobs.shift();'], py: ['jobs = ["A"]', 'jobs.append("B")', 'jobs.append("C")', 'jobs.pop(0)', 'jobs.pop(0)'] },
      notes: [T('Makes a queue of print jobs with document A waiting.', 'Membuat antrean tugas cetak dengan dokumen A yang menunggu.'), T('Document B joins the back of the queue.', 'Dokumen B bergabung di belakang antrean.'), T('Document C joins the back, behind B.', 'Dokumen C bergabung di belakang, setelah B.'), T('The printer takes the job at the front, which is A.', 'Printer mengambil tugas paling depan, yaitu A.'), T('The printer takes the next job, which is B.', 'Printer mengambil tugas berikutnya, yaitu B.')],
      quiz: { q: T('Documents A, then B, then C are sent to the printer. Which one prints first?', 'Dokumen A, lalu B, lalu C dikirim ke printer. Mana yang dicetak pertama?'), options: ['A', 'B', 'C'], answer: 0, why: T('A queue is first in, first out, and A was sent first.', 'Queue itu yang pertama masuk, pertama keluar, dan A dikirim paling awal.') },
      steps: [
        S('Every printer keeps a queue. You send document A, and it waits for its turn.', 'Setiap printer punya antrean. Kamu mengirim dokumen A, dan ia menunggu gilirannya.', 0, f(['A'])),
        S('Someone else sends document B. It joins the back of the queue.', 'Orang lain mengirim dokumen B. Ia bergabung di belakang antrean.', 1, f(['A', 'B'], [1], lab(1, 'newest', 'terbaru'))),
        S('Then document C is sent. The queue now holds A, B and C, in the order they arrived.', 'Lalu dokumen C dikirim. Antrean sekarang berisi A, B, dan C, sesuai urutan kedatangannya.', 2, f(['A', 'B', 'C'], [2], lab(2, 'newest', 'terbaru'))),
        S('The printer is free, so it takes the job at the front. A prints first, because it was sent first.', 'Printer sedang bebas, jadi ia mengambil tugas paling depan. A dicetak lebih dulu, karena dikirim lebih dulu.', 3, f(['B', 'C'], [0], lab(0, 'A is printing', 'A sedang dicetak'))),
        S('Then B prints, and C waits for its turn. Nobody gets skipped, so it is fair. If the printer used a stack, C would print first and A might wait forever.', 'Lalu B dicetak, dan C menunggu gilirannya. Tidak ada yang terlewat, jadi adil. Kalau printer memakai stack, C akan dicetak lebih dulu dan A mungkin menunggu selamanya.', 4, f(['C'], [0], lab(0, 'B is printing', 'B sedang dicetak'))),
        S('That is why queues are used wherever things must be handled in the order they arrive: print jobs, customers, messages, a playlist of songs coming up next.', 'Itu sebabnya queue dipakai di mana pun hal harus ditangani sesuai urutan datangnya: tugas cetak, pelanggan, pesan, daftar lagu yang akan diputar berikutnya.', 4, f(['C'])),
      ],
    },
  ],
};

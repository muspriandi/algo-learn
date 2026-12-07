import { T } from '../i18n.js';
import { dataStructure } from './categories.js';

// Same lesson format as arrays.js. A queue is drawn as a row, front on the left; `diagram: 'queue'` labels the two ends.
// An empty line is one empty slot ([null]).
const f = (cells, hi = [], label) => ({ cells, hi, label });
const lab = (i, en, id) => ({ i, text: T(en, id) });
const S = (en, id, line, frame) => ({ say: T(en, id), line, frame });

export const queues = {
  category: dataStructure, id: 'queues', diagram: 'queue', title: T('Queue', 'Queue'), preview: f([5, 8, 2, 9]),
  blurb: T('A line where the first one in is the first one out.', 'Antrean: yang pertama masuk adalah yang pertama keluar.'),
  lessons: [
    {
      title: T('A line at the shop', 'Antrean di toko'), summary: T('Join at the back, leave from the front.', 'Bergabung di belakang, keluar dari depan.'),
      code: { js: ['const queue = [5, 8];', 'queue.push(2);', 'queue.shift();'], py: ['queue = [5, 8]', 'queue.append(2)', 'queue.pop(0)'] },
      notes: [
        T('Makes a line with 5 at the front and 8 behind it, and names it queue.', 'Membuat antrean dengan 5 di depan dan 8 di belakangnya, lalu menamainya queue.'),
        T('Adds a 2 at the back of the line.', 'Menambahkan angka 2 di belakang antrean.'),
        T('Takes the person at the front off the line and hands them to you. You get the 5. In Python this is pop(0).', 'Mengambil orang paling depan dari antrean dan memberikannya padamu. Kamu mendapat angka 5. Di Python ini pop(0).'),
      ],
      quiz: { q: T('A line has 5 at the front and 8 behind it. A 2 joins. Where does the 2 stand?', 'Antrean punya 5 di depan dan 8 di belakangnya. Angka 2 bergabung. Di mana angka 2 berdiri?'), options: [T('At the front', 'Di depan'), T('At the back', 'Di belakang'), T('In the middle', 'Di tengah')], answer: 1, why: T('New arrivals always join at the back.', 'Yang baru datang selalu bergabung di belakang.') },
      steps: [
        S('Think of people waiting in a line at a shop. New people join at the back, and the person at the front is served first. Programmers call this a queue.', 'Bayangkan orang-orang mengantre di toko. Orang baru bergabung di belakang, dan orang paling depan dilayani lebih dulu. Programmer menyebut ini queue.', 0, f([5, 8])),
        S('Joining the line is called push (some call it enqueue). A 2 arrives and joins the back.', 'Bergabung ke antrean disebut push (sebagian menyebutnya enqueue). Angka 2 datang dan bergabung di belakang.', 1, f([5, 8, 2], [2], lab(2, 'joined the back', 'bergabung di belakang'))),
        S('Nobody can jump the line. Everyone waits for their turn in the order they arrived.', 'Tidak ada yang boleh menyerobot. Semua menunggu giliran sesuai urutan datangnya.', 1, f([5, 8, 2])),
        S('Serving the next person is called shift (in Python, pop(0)). It takes the person at the front, so we get the 5.', 'Melayani orang berikutnya disebut shift (di Python, pop(0)). Ia mengambil orang paling depan, jadi kita mendapat angka 5.', 2, f([8, 2], [0], lab(0, '5 was served', '5 dilayani'))),
        S('The first one in is the first one out. Programmers call this first in, first out. A stack is the opposite.', 'Yang pertama masuk adalah yang pertama keluar. Programmer menyebutnya first in, first out. Stack adalah kebalikannya.', 2, f([8, 2])),
      ],
    },
    {
      title: T('Print jobs, a real use', 'Antrean cetak, contoh nyata'), summary: T('Why printers handle jobs in order.', 'Kenapa printer mengerjakan tugas berurutan.'),
      code: { js: ['const jobs = ["A"];', 'jobs.push("B");', 'jobs.shift();', 'jobs.shift();'], py: ['jobs = ["A"]', 'jobs.append("B")', 'jobs.pop(0)', 'jobs.pop(0)'] },
      notes: [T('Makes a queue of print jobs with document A waiting.', 'Membuat antrean tugas cetak dengan dokumen A yang menunggu.'), T('Document B joins the back of the queue.', 'Dokumen B bergabung di belakang antrean.'), T('The printer takes the job at the front, which is A.', 'Printer mengambil tugas paling depan, yaitu A.'), T('The printer takes the next job, which is B.', 'Printer mengambil tugas berikutnya, yaitu B.')],
      quiz: { q: T('Documents A, then B, then C are sent to the printer. Which one prints first?', 'Dokumen A, lalu B, lalu C dikirim ke printer. Mana yang dicetak pertama?'), options: ['A', 'B', 'C'], answer: 0, why: T('A queue is first in, first out, and A was sent first.', 'Queue itu yang pertama masuk, pertama keluar, dan A dikirim paling awal.') },
      steps: [
        S('Every printer keeps a queue. You send document A, and it waits for its turn.', 'Setiap printer punya antrean. Kamu mengirim dokumen A, dan ia menunggu gilirannya.', 0, f(['A'])),
        S('Someone else sends document B. It joins the back of the queue.', 'Orang lain mengirim dokumen B. Ia bergabung di belakang antrean.', 1, f(['A', 'B'], [1], lab(1, 'newest', 'terbaru'))),
        S('The printer is free, so it takes the job at the front. A prints first, because it was sent first.', 'Printer sedang bebas, jadi ia mengambil tugas paling depan. A dicetak lebih dulu, karena dikirim lebih dulu.', 2, f(['B'], [0], lab(0, 'A is printing', 'A sedang dicetak'))),
        S('Then B prints. Nobody gets skipped, so it is fair.', 'Lalu B dicetak. Tidak ada yang terlewat, jadi adil.', 3, f([null], [], lab(0, 'all done', 'semua selesai'))),
        S('Queues are used wherever things must be handled in the order they arrive: print jobs, customers, messages.', 'Queue dipakai di mana pun hal harus ditangani sesuai urutan datangnya: tugas cetak, pelanggan, pesan.', 3, f([null])),
      ],
    },
  ],
};

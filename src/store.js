// All persistence in one place. Every access is guarded: private mode / blocked storage must not break the app.
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(`algolab:${k}`)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(`algolab:${k}`, JSON.stringify(v)); } catch {} };

export const store = {
  get: read, set: write,
  done: () => read('done', {}),                       // { "arrays/1": true }
  markDone(id) { const d = read('done', {}); if (d[id]) return false; d[id] = 1; write('done', d); return true; },
  recent: () => read('recent', null),                 // last lesson id opened
  visit: id => write('recent', id),
};

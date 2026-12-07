// Isometric array diagram, drawn as SVG. A frame is { cells: [value|null...], hi: [idx], label?: {i, text}, len? }.
// Grid units are projected with x -> right/down, y -> left/down, z -> up.
const S = 66, C = Math.cos(Math.PI / 6) * S, N = Math.sin(Math.PI / 6) * S, H = 0.62;
const P = (x, y, z) => [(x - y) * C, (x + y) * N - z * S * 0.9];
const pts = a => a.map(p => P(...p).map(n => n.toFixed(1)).join(',')).join(' ');
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, text) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  return e;
};

function cube(g, i, v, on, fresh) {
  const cls = `${v == null ? 'empty' : on ? 'on' : ''}${fresh ? ' fresh' : ''}`;
  const x = i, y = 0, z = H;
  const c = el('g', { class: `cube ${cls}` });
  c.style.setProperty('--i', i);
  if (v == null) { // empty slot: just the floor tile
    c.append(el('polygon', { class: 'top', points: pts([[x, y, 0], [x + 1, y, 0], [x + 1, y + 1, 0], [x, y + 1, 0]]) }));
  } else {
    c.append(
      el('polygon', { class: 'left', points: pts([[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, 0], [x, y + 1, 0]]) }),
      el('polygon', { class: 'right', points: pts([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, 0], [x + 1, y, 0]]) }),
      el('polygon', { class: 'top', points: pts([[x, y, z], [x + 1, y, z], [x + 1, y + 1, z], [x, y + 1, z]]) }),
    );
    const [ox, oy] = P(x, y, z); // value lies flat on the top face: map grid units onto the screen
    const t = el('text', { class: 'val', transform: `matrix(${C} ${N} ${-C} ${N} ${ox} ${oy})`, x: .5, y: .5, dy: '.13', 'text-anchor': 'middle' }, v);
    c.append(t);
  }
  const [ix, iy] = P(x + .5, y + 1.15, 0);
  c.append(el('text', { class: 'idx', x: ix, y: iy + 18, 'text-anchor': 'middle' }, i));
  g.append(c);
}

// prev: the frame drawn before (null on the first step). A cube is `fresh` when its value is new or changed, so it drops in.
export function drawArray(host, f, prev) {
  const n = f.cells.length;
  const left = P(0, 1, 0)[0] - 30, right = P(n, 0, 0)[0] + 70, top = P(0, 0, H)[1] - 56, bottom = P(n, 1, 0)[1] + 46;
  const svg = el('svg', { viewBox: `${left} ${top} ${right - left} ${bottom - top}`, role: 'img', class: 'iso',
    'aria-label': f.aria });
  svg.style.width = `${right - left}px`; // 1:1 so text keeps its size; shrinks only when the stage is narrower
  const g = el('g'); svg.append(g);
  f.cells.forEach((v, i) => cube(g, i, v, f.hi?.includes(i), !prev || prev.cells[i] !== v));
  if (f.label) { // pill above a cell
    const [px, py] = P(f.label.i + .5, .5, H);
    const w = f.label.text.length * 7.4 + 22;
    const tag = el('g', { class: 'tag', transform: `translate(${px} ${py - 40})` }); svg.append(tag);
    tag.append(el('rect', { x: -16, y: -13, width: w, height: 24, rx: 12 }), el('text', { x: w / 2 - 16, y: 4, 'text-anchor': 'middle' }, f.label.text), el('path', { d: 'M-5 11 L0 17 L5 11 Z' }));
  }
  host.replaceChildren(svg);
}

// Isometric diagrams, drawn as SVG. A frame is { cells: [value|null...], hi: [idx], label?: {i, text}, aria, names?: [string...] }.
// With `names` each box carries its variable name underneath instead of an index.
// drawArray lays the cells in a row (index 0 first); drawStack piles them up (cells[0] at the bottom).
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

const PLATE = .85, THICK = H, LEVEL = H * 1.12; // stack plates; LEVEL - THICK is the air between two

// x, z0: grid position of the cube's back-bottom corner; slot: index text under it (null = none); stagger: drop delay order
// r: 0 draws a box; otherwise a round piece of that radius in the same grid cell (h = how tall it is)
function cube(g, x, z0, v, on, fresh, slot, stagger = 0, y = 0, r = 0, h = H) {
  const cls = `${v == null ? 'empty' : on ? 'on' : ''}${fresh ? ' fresh' : ''}`;
  const z = z0 + h;
  const c = el('g', { class: `cube ${cls}` });
  c.style.setProperty('--i', stagger);
  const [cx, cy] = P(x + .5, y + .5, z), base = P(x + .5, y + .5, z0)[1], rx = r * C * Math.SQRT2, ry = r * N * Math.SQRT2;
  if (v == null) { // empty slot: just the floor tile
    c.append(r ? el('ellipse', { class: 'top', cx, cy: base, rx, ry })
      : el('polygon', { class: 'top', points: pts([[x, y, z0], [x + 1, y, z0], [x + 1, y + 1, z0], [x, y + 1, z0]]) }));
  } else if (r) {
    c.append(
      el('path', { class: 'left', d: `M${cx - rx} ${cy} V${base} A${rx} ${ry} 0 0 0 ${cx + rx} ${base} V${cy} Z` }),
      el('ellipse', { class: 'top', cx, cy, rx, ry }),
      // on top of the piece; a plate's top is covered by the next one, so it writes on the rim
      el('text', { class: 'val round', x: cx, y: r === PLATE ? (cy + base) / 2 + ry : cy, dy: '.35em', 'text-anchor': 'middle' }, v));
  } else {
    c.append(
      el('polygon', { class: 'left', points: pts([[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z0], [x, y + 1, z0]]) }),
      el('polygon', { class: 'right', points: pts([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z0], [x + 1, y, z0]]) }),
      el('polygon', { class: 'top', points: pts([[x, y, z], [x + 1, y, z], [x + 1, y + 1, z], [x, y + 1, z]]) }),
    );
    // value: upright on the front face (flat on the top face it reads tilted, and a 9 looks like a 6)
    const [fx, fy] = P(x, y + 1, z);
    const t = el('text', { class: 'val', transform: `matrix(${C} ${N} 0 ${S * .9} ${fx} ${fy})`, x: .5, y: H / 2, dy: '.13', 'text-anchor': 'middle' }, v);
    const len = String(v).length; if (len > 3) t.style.fontSize = len > 5 ? '.2px' : len > 4 ? '.25px' : '.31px'; // long values shrink to fit the face
    c.append(t);
  }
  if (slot != null) {
    const [ix, iy] = r ? [cx, base + ry - 2] : P(x + .5, y + 1.15, 0); // straight under a round piece
    c.append(el('text', { class: 'idx', x: ix, y: iy + 18, 'text-anchor': 'middle' }, slot));
  }
  g.append(c);
}

// prev: the frame drawn before (null on the first step). A cube is `fresh` when its value is new or changed, so it drops in.
export function drawArray(host, f, prev) {
  // a queue always shows four slots (empty ones are dashed), so the picture keeps its size as the line changes
  const cells = f.ends ? [...f.cells, ...Array(Math.max(0, 4 - f.cells.length)).fill(null)] : f.cells, n = Math.max(cells.length, f.names ? 3 : 0); // names: a few named boxes keep a steady size
  const step = f.ends ? 1.4 : 1; // round pieces need air between them; boxes sit side by side
  // Centre on the boxes that are drawn (m of them): their middle is (m - 1) * C / 2. The width only depends on n, so the scale stays steady.
  const m = cells.length, W = (n * step + 1) * C + 100, left = (m - 1) * step * C / 2 - W / 2, top = P(0, 0, H)[1] - (f.count ? 56 + 18 * (f.rows ?? 2) : 56), // search frames keep room for the readout above the row (rows: how many text lines it has)
    bottom = P(m * step, 1, 0)[1] + 64;
  const svg = el('svg', { viewBox: `${left} ${top} ${W} ${bottom - top}`, role: 'img', class: 'iso',
    'aria-label': f.aria });
  const g = el('g'); svg.append(g);
  // A queue (f.ends = {front, back}) labels the two ends instead of numbering the boxes, and a box counts as new
  // only when its value was not in the line before (the others just shuffle forward).
  const n1 = cells.findLastIndex(v => v != null), count = c => c.filter(v => v != null).length;
  cells.forEach((v, i) => {
    const slot = f.names ? f.names[i] ?? null : !f.ends ? i : v == null ? null : n1 === 0 ? `${f.ends.front} · ${f.ends.back}` : i === 0 ? f.ends.front : i === n1 ? f.ends.back : null;
    const fresh = !prev || (f.ends ? !prev.cells.includes(v) : prev.cells[i] !== v);
    cube(g, i * step, 0, v, f.hi?.includes(i), fresh, slot, i, 0, f.ends ? .45 : 0); // a queue holds round pieces
    if (f.seen?.includes(i)) g.lastChild.classList.add('seen'); // search: already checked
    if (f.found === i) g.lastChild.classList.add('found');
  });
  if (f.ends && prev && count(prev.cells) > count(f.cells) && prev.cells[0] != null && f.cells[0] !== prev.cells[0]) { // served: the front box leaves
    cube(g, 0, 0, prev.cells[0], false, false, null, 0, 0, .45); g.lastChild.classList.add('gone-left');
  }
  if (f.label) { // pill above a cell
    const [px, py] = P(f.label.i * step + .5, .5, H);
    const w = f.label.text.length * 7.4 + 22;
    const tag = el('g', { class: 'tag', transform: `translate(${px} ${py - 54})` }); svg.append(tag);
    tag.append(el('rect', { x: -16, y: -13, width: w, height: 24, rx: 12 }), el('text', { x: w / 2 - 16, y: 4, 'text-anchor': 'middle' }, f.label.text), el('path', { d: 'M-5 11 L0 17 L5 11 Z' }));
  }
  if (f.count) svg.append(el('text', { class: 'count', x: left + 14, y: top + 24 }, f.count)); // search: checks so far
  f.vars?.split('\n').forEach((line, j) => svg.append(el('text', { class: 'count', x: left + 14, y: top + 44 + 20 * j }, line))); // and the variables the code keeps, one per line
  host.replaceChildren(svg);
}

// Stack: plates pile upward from the floor. A pill sits beside a cube (right side is free): `label` for a lesson note, and a
// quiet "top" pointer on the top cube otherwise. f.top = the word for "top" in the current language.
export function drawStack(host, f, prev) {
  const levels = Math.max(f.cells.length, 4), reach = C + 170;
  const top = P(0, 0, levels * LEVEL)[1] - 50, bottom = P(1.5, 1.5, 0)[1] + 34;
  const svg = el('svg', { viewBox: `${-reach} ${top} ${reach * 2} ${bottom - top}`, role: 'img', class: 'iso pile', 'aria-label': f.aria });
  const g = el('g'); svg.append(g);
  g.append(el('polygon', { class: 'floor', points: pts([[-.6, -.6, 0], [1.6, -.6, 0], [1.6, 1.6, 0], [-.6, 1.6, 0]]) })); // the table the pile stands on
  if (!f.cells.length) cube(g, 0, 0, null, false, !prev || prev.cells.length > 0, null, 0, 0, PLATE);
  f.cells.forEach((v, k) => cube(g, 0, k * LEVEL, v, f.hi?.includes(k), !prev || prev.cells[k] !== v, null, 0, 0, PLATE, THICK));
  for (let k = f.cells.length; k < (prev?.cells.length ?? 0); k++) { // popped: the old top lifts off and fades
    cube(g, 0, k * LEVEL, prev.cells[k], false, false, null, 0, 0, PLATE, THICK); g.lastChild.classList.add('gone');
  }
  const pill = (k, text, cls) => {
    const [px, py] = P(1, .5, k * LEVEL + H / 2), w = text.length * 7.4 + 22;
    const tag = el('g', { class: `tag ${cls}`, transform: `translate(${PLATE * C * Math.SQRT2 + 8} ${py})` }); svg.append(tag);
    tag.append(el('rect', { x: 0, y: -12, width: w, height: 24, rx: 12 }), el('text', { x: w / 2, y: 4, 'text-anchor': 'middle' }, text), el('path', { d: 'M0 -5 L-6 0 L0 5 Z' }));
  };
  const topI = f.cells.length - 1;
  if (f.label) pill(f.label.i, f.label.text, '');
  if (topI >= 0 && f.label?.i !== topI && f.top) pill(topI, f.top, 'soft');
  if (topI < 0 && f.empty) pill(0, f.empty, 'soft');
  host.replaceChildren(svg);
}

// Linked list: boxes spaced apart, joined by curved arrows. A frame also takes
//   links: [[from, to]...] (default: each box points at the next), dim: [idx] (faded, no longer in the chain),
//   head: text under the first box, endText: text beside a box whose arrow leads nowhere.
const GAP = 1.8; // distance between boxes along the row, in box widths
export function drawList(host, f, prev) {
  const m = f.cells.length, n = Math.max(m, 3), links = f.links ?? f.cells.slice(1).map((_, i) => [i, i + 1]);
  const span = (m - 1) * GAP, W = ((n - 1) * GAP + 2) * C + 140, left = span * C / 2 - W / 2, top = P(0, 0, H)[1] - 130, bottom = P(span + 1, 1, 0)[1] + 64;
  const svg = el('svg', { viewBox: `${left} ${top} ${W} ${bottom - top}`, role: 'img', class: 'iso', 'aria-label': f.aria });
  const g = el('g'); svg.append(g);
  f.cells.forEach((v, i) => {
    cube(g, i * GAP, 0, v, f.hi?.includes(i), !prev || !prev.cells.includes(v), i === 0 ? f.head ?? null : null, i);
    if (f.dim?.includes(i)) g.lastChild.classList.add('dim');
  });
  links.forEach(([a, b]) => { // arrow from the right edge of box a to the left edge of box b, arching over anything between
    const [sx, sy] = P(a * GAP + 1, .5, H), [ex, ey] = P(b * GAP, .5, H), lift = 26 + 28 * (b - a - 1);
    const cx = (sx + ex) / 2, cy = (sy + ey) / 2 - 2 * lift, dx = ex - cx, dy = ey - cy, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
    const arrow = el('g', { class: 'link' });
    arrow.append(
      el('path', { d: `M${sx} ${sy} Q${cx} ${cy} ${ex} ${ey}`, fill: 'none' }),
      el('path', { class: 'tip', d: `M${ex} ${ey} L${ex - ux * 11 - uy * 5} ${ey - uy * 11 + ux * 5} L${ex - ux * 11 + uy * 5} ${ey - uy * 11 - ux * 5}Z` }));
    svg.append(arrow);
  });
  if (f.endText) { // a box nothing points on from ends the chain
    const from = new Set(links.map(l => l[0]));
    f.cells.forEach((v, i) => {
      if (from.has(i) || f.dim?.includes(i)) return;
      const [x, y] = P(i * GAP + 1.25, .5, H / 2);
      svg.append(el('text', { class: 'idx endmark', x, y: y + 4 }, f.endText));
    });
  }
  if (f.label) {
    const [px, py] = P(f.label.i * GAP + .5, .5, H), w = f.label.text.length * 7.4 + 22;
    const tag = el('g', { class: 'tag', transform: `translate(${px} ${py - 54})` }); svg.append(tag);
    tag.append(el('rect', { x: -16, y: -13, width: w, height: 24, rx: 12 }), el('text', { x: w / 2 - 16, y: 4, 'text-anchor': 'middle' }, f.label.text), el('path', { d: 'M-5 11 L0 17 L5 11 Z' }));
  }
  host.replaceChildren(svg);
}

// Tree: boxes in levels, joined by lines. f.cells lists the boxes level by level (a box's children are the next two slots
// after the ones before it: box i has children 2i+1 and 2i+2); null leaves a slot empty. The root is at the top of the picture.
export function drawTree(host, f, prev) {
  const cells = f.cells, depth = Math.max(Math.ceil(Math.log2(cells.length + 1)), 3), GX = 1.6, SP = 1.25, span = SP * 2 ** (depth - 1);
  // each level sits lower on screen (the grid diagonal x = y) and siblings spread sideways (the other diagonal)
  const pos = i => { const L = Math.floor(Math.log2(i + 1)), k = i - (2 ** L - 1), off = (k + .5) * span / 2 ** L - span / 2; return [L * GX + off - .5, L * GX - off - .5]; };
  const total = 2 ** depth - 1, xs = [], ys = []; // bounds of the whole (virtual) tree, so the picture keeps one size and stays centred
  for (let i = 0; i < total; i++) { const [x, y] = pos(i); for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const [sx, sy] = P(x + dx, y + dy, 0); xs.push(sx); ys.push(sy); } const [, ty] = P(pos(i)[0], pos(i)[1], H); ys.push(ty); }
  const left = Math.min(...xs) - 50, top = Math.min(...ys) - 80, W = Math.max(...xs) + 50 - left, Hh = Math.max(...ys) + 60 - top;
  const svg = el('svg', { viewBox: `${left} ${top} ${W} ${Hh}`, role: 'img', class: 'iso tree', 'aria-label': f.aria });
  const g = el('g'); svg.append(g);
  cells.forEach((v, i) => { // lines first, so the boxes cover their ends
    if (v == null || i === 0) return;
    const p = (i - 1) >> 1; if (cells[p] == null) return;
    const [px, py] = pos(p), [cx, cy] = pos(i), [ax, ay] = P(px + .5, py + .5, H / 2), [bx, by] = P(cx + .5, cy + .5, H / 2);
    g.append(el('path', { class: 'edge', d: `M${ax} ${ay} L${bx} ${by}` }));
  });
  cells.map((v, i) => [v, i]).filter(([v]) => v != null).sort((a, b) => { const [ax, ay] = pos(a[1]), [bx, by] = pos(b[1]); return (ax + ay) - (bx + by); }) // back to front
    .forEach(([v, i]) => { const [x, y] = pos(i); cube(g, x, 0, v, f.hi?.includes(i), !prev || !prev.cells.includes(v), null, i, y, .5); });
  if (f.label) {
    const [x, y] = pos(f.label.i), [px, py] = P(x + .5, y + .5, H), w = f.label.text.length * 7.4 + 22;
    const tag = el('g', { class: 'tag', transform: `translate(${px} ${py - 54})` }); svg.append(tag);
    tag.append(el('rect', { x: -16, y: -13, width: w, height: 24, rx: 12 }), el('text', { x: w / 2 - 16, y: 4, 'text-anchor': 'middle' }, f.label.text), el('path', { d: 'M-5 11 L0 17 L5 11 Z' }));
  }
  host.replaceChildren(svg);
}

// Graph: boxes placed freely, with lines between any two of them. f.cells are the boxes (null = not drawn yet),
// f.edges = [[i, j]...] the lines, f.hiEdges = lines drawn bold in the accent colour. Up to five boxes, laid out as a ring.
const GRAPH = [[0, 0], [-1.7, 1.1], [1.7, 1.1], [-.9, 2.4], [.9, 2.4]]; // [sideways, down] for each box
export function drawGraph(host, f, prev) {
  const pos = i => { const [s, u] = GRAPH[i]; return [u + s - .5, u - s - .5]; }; // down the screen = grid diagonal, sideways = the other one
  const xs = [], ys = []; // bounds of all five places, so the picture keeps one size and stays centred
  GRAPH.forEach((_, i) => { const [x, y] = pos(i); for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const [sx, sy] = P(x + dx, y + dy, 0); xs.push(sx); ys.push(sy); } ys.push(P(x, y, H)[1]); });
  const left = Math.min(...xs) - 60, top = Math.min(...ys) - 80, W = Math.max(...xs) + 60 - left, Hh = Math.max(...ys) + 60 - top;
  const svg = el('svg', { viewBox: `${left} ${top} ${W} ${Hh}`, role: 'img', class: 'iso graph', 'aria-label': f.aria });
  const g = el('g'); svg.append(g);
  const same = (a, b, [p, q]) => (a === p && b === q) || (a === q && b === p);
  (f.edges ?? []).forEach(([a, b]) => { // lines first, so the boxes cover their ends
    if (f.cells[a] == null || f.cells[b] == null) return;
    const [ax, ay] = pos(a), [bx, by] = pos(b), [x1, y1] = P(ax + .5, ay + .5, H / 2), [x2, y2] = P(bx + .5, by + .5, H / 2);
    g.append(el('path', { class: `edge${(f.hiEdges ?? []).some(e => same(a, b, e)) ? ' on' : ''}`, d: `M${x1} ${y1} L${x2} ${y2}` }));
  });
  f.cells.map((v, i) => [v, i]).filter(([v]) => v != null).sort((a, b) => { const [ax, ay] = pos(a[1]), [bx, by] = pos(b[1]); return (ax + ay) - (bx + by); }) // back to front
    .forEach(([v, i]) => { const [x, y] = pos(i); cube(g, x, 0, v, f.hi?.includes(i), !prev || !prev.cells.includes(v), null, i, y, .5); });
  if (f.label) {
    const [x, y] = pos(f.label.i), [px, py] = P(x + .5, y + .5, H), w = f.label.text.length * 7.4 + 22;
    const tag = el('g', { class: 'tag', transform: `translate(${px} ${py - 54})` }); svg.append(tag);
    tag.append(el('rect', { x: -16, y: -13, width: w, height: 24, rx: 12 }), el('text', { x: w / 2 - 16, y: 4, 'text-anchor': 'middle' }, f.label.text), el('path', { d: 'M-5 11 L0 17 L5 11 Z' }));
  }
  host.replaceChildren(svg);
}

/* Line drawings for the Kiddush site. Every drawing shows what its section says.
   Run: node tools/drawings.js   ->  writes src/drawings.ts */
const fs = require('fs'), path = require('path');
const INK = '#4a4a4a', SH = '#ececec', FAINT = '#e3e3e3', PAPER = '#fafafa', PINK = '#ff0083', ROSE = '#ffd6ea', FLOOR = '#cfcfcf', LINE = '#c4c4c4';

/* K keeps the line weight the same when a drawing is scaled */
let K = 1;
const n = v => +(+v).toFixed(2);
const w = v => n(v * K);
const P = (d, fill = 'none', stroke = INK, sw = 3, extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w(sw)}"${extra}/>`;
const R = (x, y, wd, h, fill = '#fff', stroke = INK, sw = 3, rx = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(wd)}" height="${n(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${w(sw)}"/>`;
const C = (cx, cy, r, fill = '#fff', stroke = INK, sw = 3) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w(sw)}"/>`;
const E = (cx, cy, rx, ry, fill = '#fff', stroke = INK, sw = 3, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''} fill="${fill}" stroke="${stroke}" stroke-width="${w(sw)}"/>`;
const T = (x, y, body, rot = 0) => `<g transform="translate(${n(x)} ${n(y)})${rot ? ` rotate(${rot})` : ''}">${body}</g>`;
const S = (x, y, s, fn, rot = 0) => { const o = K; K = o / s; const b = fn(); K = o; return `<g transform="translate(${n(x)} ${n(y)})${rot ? ` rotate(${rot})` : ''} scale(${s})">${b}</g>`; };
const svg = (wd, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wd} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

const cloud = (x, y, s = 1) => `<path d="M0 34q4-18 24-16 8-20 32-16 22 3 22 20 14-2 18 12z" fill="#f2f2f2" transform="translate(${x} ${y}) scale(${s})"/>`;
const heartD = 'M0 16q-18-11-18-22 0-9 9-9 6 0 9 6 3-6 9-6 9 0 9 9 0 11-18 22z';
const heart = (x, y, s = 1) => S(x, y, s, () => P(heartD, ROSE, PINK, 2.5));
const floorLine = (x1, x2, y) => P(`M${x1} ${y}H${x2}`, 'none', FLOOR, 3);

/* hand-drawn arrow, ending at (x2,y2) */
function arrow(x1, y1, cx, cy, x2, y2) {
  const dx = x2 - cx, dy = y2 - cy, L = Math.hypot(dx, dy), bx = -dx / L, by = -dy / L, a = .5, s = 15;
  const h1 = [bx * Math.cos(a) - by * Math.sin(a), bx * Math.sin(a) + by * Math.cos(a)].map(v => n(v * s));
  const h2 = [bx * Math.cos(-a) - by * Math.sin(-a), bx * Math.sin(-a) + by * Math.cos(-a)].map(v => n(v * s));
  return P(`M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}M${x2} ${y2}l${h1[0]} ${h1[1]}M${x2} ${y2}l${h2[0]} ${h2[1]}`, 'none', INK, 2.4);
}
const label = (x, y, text, anchor = 'start', size = 36) =>
  `<text x="${x}" y="${y}" font-family="Caveat, 'Segoe Print', cursive" font-weight="600" font-size="${size}" fill="${INK}" text-anchor="${anchor}">${
    text.split('\n').map((t, i) => `<tspan x="${x}" dy="${i ? '1em' : 0}">${t}</tspan>`).join('')}</text>`;

/* ================= objects: ground at y=0, centered on x=0 ================= */
const candle = (h = 56) => P('M-16 0q0-9 16-9t16 9z') + P('M-4-9q-3-12 0-24h8q3 12 0 24z') + P('M-12-33h24l-4-8h-16z', SH) +
  R(-6, -41 - h, 12, h) + P(`M0 ${-45 - h}q-9-9 0-24 9 15 0 24z`, ROSE, PINK, 2.5) +
  P(`M-15 ${-60 - h}l-7-5M15 ${-60 - h}l7-5M0 ${-76 - h}v-7`, 'none', PINK, 2.5);
const candles = (h = 56) => T(-24, 0, candle(h)) + T(24, 0, candle(h));

const challah = () => P('M-64 0q0-9 9-9h110q9 0 9 9z', SH) +
  P('M-54-10q-4-20 20-22 6-13 26-10 12-12 28-4 20-6 26 10 20 2 16 24-4 6-14 6h-88q-14 0-14-4z') +
  P('M-34-30q16 2 20 18M-8-40q16 6 18 30M18-44q14 8 12 34M44-34q8 8 6 22', 'none', INK, 2.2);

const cup = () => P('M-22-58h44q-2 30-22 34-20-4-22-34z') + P('M-18-44q4 14 18 16 14-2 18-16z', ROSE, 'none', 0) +
  P('M-22-58h44q-2 30-22 34-20-4-22-34z', 'none') + P('M-19-48h38', 'none', INK, 2) +
  P('M-4-24v18h8v-18') + P('M-20 0q0-7 20-7t20 7z');

/* open sefer, about 300 wide */
function sefer() {
  let s = P('M-142-122l-12 4 10 132q74-18 144 6 70-24 144-6l10-132-12-4z') +
    P('M-134-4l-8-132q70-30 142 2 72-32 142-2l-8 132q-68-22-134 4-66-26-134-4z') + P('M0-134v134');
  for (let i = 0; i < 6; i++) s += P(`M-116 ${-110 + i * 17}q48-14 96 2M20 ${-108 + i * 17}q48-16 96-2`, 'none', '#bdbdbd', 3);
  return s + P('M70-146v62l12-10 12 10v-66', ROSE, PINK, 2.4);
}

/* shtender: a standing lectern with an open book */
function shtender() {
  let s = P('M-46 0l14-16h64l14 16z') + R(-7, -124, 14, 110) + P('M-80-122h160l-14-58h-132z') +
    P('M-4-130q-30-8-60-2l10-44q26-6 50 2z') + P('M4-130q30-8 60-2l-10-44q-26-6-50 2z');
  for (let j = 0; j < 4; j++) s += P(`M-50 ${-158 + j * 8}q18-4 38 1M12 ${-157 + j * 8}q20-5 38-1`, 'none', LINE, 2);
  return s + R(-84, -124, 168, 9, '#fff', INK, 3, 3) + P('M28-128v22l5-5 5 5v-24', ROSE, PINK, 2.2);
}

/* laptop showing a head with a network inside: AI and psychology */
function laptop() {
  const nodes = [[-20, -84], [-2, -98], [12, -80], [-14, -64], [6, -62]], links = [[0, 1], [1, 2], [0, 3], [1, 3], [2, 4], [3, 4], [1, 4]];
  return R(-72, -124, 144, 98, '#fff', INK, 3, 8) + R(-62, -114, 124, 78, '#f6f6f6', INK, 2, 3) +
    P('M-14-36v-12q-22-8-22-30 0-28 30-30 28 0 32 26l10 14-8 3v10q0 7-8 7h-10v12', '#fff', INK, 2.4) +
    links.map(([a, b]) => P(`M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}`, 'none', '#9a9a9a', 1.8)).join('') +
    nodes.map(([x, y], i) => i === 1 ? C(x, y, 6, ROSE, PINK, 2.2) : C(x, y, 4, '#fff', INK, 1.8)).join('') +
    P('M-2-110v-6M-12-106l-4-4M8-106l4-4', 'none', PINK, 2.2) +
    P('M-90 0L-74-26H74L90 0Z') + P('M-48-13h96', 'none', SH, 5);
}

/* a wall calendar with two days a week circled */
function calendar() {
  let s = R(-62, -150, 124, 142, '#fff', INK, 3, 8) + P('M-62-120v-22q0-8 8-8h108q8 0 8 8v22z', SH) +
    R(-34, -160, 8, 22, '#fff', INK, 2.5, 4) + R(26, -160, 8, 22, '#fff', INK, 2.5, 4);
  const cols = [-40, -14, 12, 38], rows = [-96, -68, -40];
  for (const y of rows) for (const x of cols) s += R(x - 6, y - 6, 12, 12, 'none', '#bdbdbd', 2, 3);
  for (const y of rows.slice(0, 2)) for (const x of [cols[0], cols[2]]) s += C(x, y, 12, 'none', PINK, 3);
  return s;
}

/* one card, pivot at its bottom center */
const card = (x, y, rot, inner = '', wd = 64, h = 96) => T(x, y, R(-wd / 2, -h, wd, h, '#fff', INK, 3, 8) + R(-wd / 2 + 7, -h + 7, wd - 14, h - 14, 'none', '#dedede', 2, 5) + inner, rot);
const question = () => P('M-10-62q1-14 12-13 10 1 9 11-1 7-7 10-3 3-3 10M0-30v1', 'none', PINK, 4);
const deck = () => card(-34, 0, -18) + card(34, 0, 18) + card(0, -6, 0, question());

const bubbles = () => P('M-76-118q0-14 14-14h64q14 0 14 14v26q0 14-14 14h-46l-18 14 4-14q-18 0-18-14z') +
  C(-50, -105, 3.5, INK, 'none', 0) + C(-34, -105, 3.5, INK, 'none', 0) + C(-18, -105, 3.5, INK, 'none', 0) +
  P('M-6-86q0-14 14-14h60q14 0 14 14v24q0 14-14 14h-6l4 14-18-14h-40q-14 0-14-14z', ROSE, PINK, 3) +
  P('M10-80h44M10-68h28', 'none', '#fff', 3.5);

const notes = () => E(-22, 0, 11, 8, INK, INK, 2, -20) + E(22, -10, 11, 8, INK, INK, 2, -20) +
  P('M-12-3v-44M32-13v-44') + P('M-12-47l44-10v10l-44 10z', PINK, PINK, 2);

/* phone with a big heart: followers */
const phone = () => R(-44, -160, 88, 160, '#fff', INK, 3, 14) + R(-36, -148, 72, 128, '#f6f6f6', INK, 2, 4) +
  P('M-10-9h20') + heart(0, -96, 1.3) + P('M-20-56h40M-14-46h28', 'none', LINE, 3) +
  heart(62, -146, .8) + heart(74, -104, .6) + heart(-64, -128, .7);

/* a newspaper */
function newspaper() {
  let s = P('M58-128h16v114q0 12-12 12', '#fff') + R(-70, -150, 128, 148, '#fff', INK, 3, 4) +
    P('M-56-132h100', 'none', INK, 7) + P('M-56-118h100', 'none', INK, 2) + R(-56, -108, 46, 40, SH, INK, 2) + P('M-2-104h46', 'none', PINK, 4);
  for (let i = 1; i < 5; i++) s += P(`M-2 ${-104 + i * 9}h46`, 'none', LINE, 2.4);
  for (let i = 0; i < 4; i++) s += P(`M-56 ${-54 + i * 11}h100`, 'none', LINE, 2.4);
  return s;
}

/* a tree with its roots showing */
const rootsTree = () => floorLine(-96, 96, 0) +
  P('M-6 0q-4 20-30 30M6 0q6 22 34 28M0 0q0 24-6 42M-36 30q-14 4-20 14M40 28q12 6 16 16M-4 30q-10 6-12 16', 'none', INK, 2.6) +
  P('M-9 0l3-74h12l3 74z') +
  P('M-50-80q-26-10-14-36-10-30 24-34 8-28 38-18 32-6 32 24 26 10 12 36 8 28-26 28-14 16-34 2-22 10-32-6z') +
  P('M0-74v-30M0-86l-16-14M0-94l16-14', 'none', INK, 2.6) + P('M18-148q20 4 16 28', 'none', SH, 8) + heart(0, -40, .45);

/* horseshoe magnet pulling */
const magnet = () => P('M-56 0V-80A56 56 0 0 1 56-80V0H24V-80A24 24 0 0 0-24-80V0Z') +
  R(-56, -24, 32, 24, ROSE, INK, 3) + R(24, -24, 32, 24, ROSE, INK, 3) + P('M-42-96a42 42 0 0 1 22-30', 'none', SH, 7) +
  P('M-54 16q14 8 28 0M26 16q14 8 28 0M-48 32q8 6 16 0M32 32q8 6 16 0', 'none', PINK, 3);

/* graduation cap on books: credible */
const gradCap = () => R(-66, -28, 132, 28, '#fff', INK, 3, 4) + P('M-56-14h112', 'none', SH, 6) +
  R(-58, -52, 116, 24, '#fff', INK, 3, 4) + P('M44-52v24', 'none', INK, 2) +
  P('M-34-82v20q34 14 68 0v-20') + P('M-74-88L0-114L74-88L0-62Z') + C(0, -88, 4, INK, INK, 1) +
  P('M0-88q40 4 48 20v26', 'none', PINK, 3) + R(44, -44, 8, 14, ROSE, PINK, 2, 3);

/* clipboard with checks: seamless execution */
function clipboard() {
  let s = R(-56, -156, 112, 156, '#fff', INK, 3, 10) + R(-24, -166, 48, 22, SH, INK, 3, 6);
  for (const y of [-116, -80, -44]) s += R(-38, y - 9, 18, 18, '#fff', INK, 2.5, 3) + P(`M-34 ${y}l5 5 10-12`, 'none', PINK, 3.5) + P(`M-8 ${y - 4}h46M-8 ${y + 5}h30`, 'none', LINE, 2.5);
  return s;
}

/* lectern with a microphone: keynote */
const podium = () => P('M-46 0L-36-104H36L46 0Z') + P('M-30-90h60', 'none', SH, 6) + C(0, -56, 13, ROSE, PINK, 2.5) +
  R(-56, -116, 112, 14, '#fff', INK, 3, 4) + P('M18-116q0-22 18-36', 'none', INK, 3) +
  T(40, -158, R(-9, -18, 18, 30, '#fff', INK, 3, 9) + P('M-5-10h10M-5-4h10', 'none', LINE, 2), 38);

/* clock with a circular arrow: back within 24 hours */
const clock = () => C(0, -80, 60) + C(0, -80, 48, 'none', SH, 3) + P('M0-134v10M54-80h-10M0-26v-10M-54-80h10') +
  P('M0-80v-32', 'none', INK, 4) + P('M0-80l24 14', 'none', PINK, 4) + C(0, -80, 5, INK, INK, 1) +
  P('M-74.5-123A86 86 0 0 1 65.9-135.3', 'none', PINK, 3) + P('M65.9-135.3l-2.1-11.8M65.9-135.3l-11.3-4.1', 'none', PINK, 3);

/* anchor: Ribnitz is our anchor */
function anchor() {
  const d = 'M0-124V-16M-30-104H30M-56-52q8 40 56 40 48 0 56-40M-56-52l-12 12M-56-52l16 2M56-52l12 12M56-52l-16 2';
  return P(d, 'none', INK, 15) + P(d, 'none', '#fff', 9) + C(0, -140, 13, 'none', INK, 15) + C(0, -140, 13, 'none', '#fff', 9) +
    P('M13-142q34 0 34 26t-24 34', 'none', PINK, 3) + heart(0, -66, .55);
}

/* clay oil lamp with its flame */
const oilLamp = () => P('M-84-18q0-22 30-22h60q14 0 34-12h16q-4 16-20 26-20 26-46 26h-50q-24 0-24-18z') +
  E(-24, -40, 16, 5, SH) + P('M-84-22q-24-2-20-18 4-12 22-6', 'none', INK, 3) + P('M-70-14q24 8 60 6', 'none', SH, 6) +
  P('M48-56q-12-12 0-34 12 22 0 34z', ROSE, PINK, 2.5) + P('M30-86l-8-6M66-86l8-6M48-104v-8', 'none', PINK, 2.5);
/* jug, base at 0, spout on its right */
const jug = () => P('M-34 0q-14-30-6-56 6-18 22-24v-18h36v18q16 6 22 24 8 26-6 56z') + P('M-36-32q36 8 72 0', 'none', SH, 8) +
  P('M18-96l20-10v10l-20 9', '#fff') + R(-22, -106, 44, 8, '#fff', INK, 3, 3) + P('M-38-40q-28-4-24-30 4-18 24-16', 'none', INK, 3);

/* glass oil cup with a wick and flame */
const oilCup = () => P('M-26 0q0-9 26-9t26 9z') + P('M-5-9v-18h10v18z') + P('M-34-96h68l-8 69h-52z') +
  P('M-31-68h62l-5 41h-52z', ROSE, 'none', 0) + P('M-34-96h68l-8 69h-52z') + P('M-31-68h62', 'none', PINK, 2.5) +
  P('M-24-88l-4 40', 'none', SH, 5) + P('M-12-68h24', 'none', INK, 3) + P('M0-68v-36', 'none', INK, 2.4) +
  P('M0-106q-13-12 0-36 13 24 0 36z', ROSE, PINK, 2.5) + P('M-20-128l-8-6M20-128l8-6M0-150v-8', 'none', PINK, 2.5);

/* a Williamsburg house front with its door open to guests */
const houseFront = () => R(-60, -150, 120, 150) + R(-68, -164, 136, 14) + P('M-52-142h104', 'none', SH, 7) +
  win(-44, -128, 28, 40, true) + win(16, -128, 28, 40, true) +
  P('M-20-30v-44a20 20 0 0 1 40 0v44z') + R(-12, -66, 24, 36, ROSE, PINK, 2.5) + heart(0, -50, .35) +
  P('M-34 0v-10h8v-10h8v-10h36v10h8v10h8v10z') + P('M-60-30H-30M30-30H60', 'none', INK, 2);

/* folded map with a route and pins: across the U.S. */
const pin = (x, y) => T(x, y, P('M0 0q-13-15-13-25a13 13 0 0 1 26 0q0 10-13 25z', ROSE, PINK, 2.5) + C(0, -25, 4.5, '#fff', PINK, 2));
const mapPins = () => P('M-90-30l60-16 60 16 60-16v-100l-60 16-60-16-60 16z') + P('M-30-46l60 16v-100l-60-16z', SH) +
  P('M-90-30l60-16 60 16 60-16v-100l-60 16-60-16-60 16z') + P('M-30-46v-100M30-30v-100', 'none', INK, 2.4) +
  P('M-66-70q30-40 60-10t60-30', 'none', PINK, 3, ' stroke-dasharray="1 9"') + pin(-66, -70) + pin(-6, -80) + pin(54, -110);

/* classical pillar: founding pillar */
const pillar = () => R(-56, -14, 112, 14) + R(-46, -26, 92, 12) + R(-34, -150, 68, 124) +
  P('M-17-144v112M0-144v112M17-144v112', 'none', LINE, 2.4) + R(-44, -162, 88, 12) + R(-54, -176, 108, 14) +
  P('M-30-194l-6-10M0-198v-12M30-194l6-10', 'none', PINK, 3);

/* a place set at the table: a spot */
const placeSetting = () => R(-104, -8, 208, 12, '#fff', INK, 3, 6) + E(0, -16, 58, 9) + E(0, -17, 40, 5, 'none', SH, 3) +
  P('M-80-12v-50M-86-62v14q0 6 6 6t6-6v-14M-80-62v12') + P('M80-12v-54q14 12 0 32') +
  P('M-30-22L-22-66H22L30-22Z') + heart(0, -44, .55);

/* printer printing cards */
const printer = () => P('M-46-150v-30h92v30', '#fff') + P('M-34-170h50M-34-160h36', 'none', LINE, 2.4) +
  R(-70, -152, 140, 62, '#fff', INK, 3, 10) + P('M-58-138h40', 'none', SH, 6) + C(50, -134, 5, ROSE, PINK, 2) +
  R(-26, -104, 52, 74, '#fff', INK, 3, 6) + T(0, 8, S(0, 0, .5, question)) + P('M-56-104h112') +
  R(80, -12, 48, 12, '#fff', INK, 2.6, 3) + R(82, -24, 48, 12, '#fff', INK, 2.6, 3) + R(78, -36, 48, 12, '#fff', INK, 2.6, 3);

/* a bus: bring your group to Brooklyn */
function bus() {
  let s = R(-140, -114, 280, 94, '#fff', INK, 3, 16);
  for (let i = 0; i < 5; i++) s += R(-124 + i * 40, -100, 30, 30, '#f4f4f4', INK, 2.5, 4);
  s += R(84, -100, 26, 74, SH, INK, 2.5, 3) + R(116, -100, 16, 30, '#f4f4f4', INK, 2.5, 4) +
    P('M-136-56h214', 'none', PINK, 5) + C(130, -40, 5, ROSE, PINK, 2);
  for (const x of [-86, 86]) s += C(x, -20, 20) + C(x, -20, 8, SH, INK, 2.4);
  return s;
}

/* Brooklyn brownstone, drawn at absolute coordinates */
const win = (x, y, ww, h, arch) => (arch ? P(`M${x} ${y + h}V${y + ww / 2}a${ww / 2} ${ww / 2} 0 0 1 ${ww} 0v${h - ww / 2}z`, '#fff') : R(x, y, ww, h)) +
  P(`M${x + ww / 2} ${y + (arch ? 3 : 0)}V${y + h}M${x} ${y + h / 2}h${ww}`, 'none', INK, 1.8) + P(`M${x - 4} ${y + h + 4}h${ww + 8}`);
function brownstone(x, base, wd, h, { door = 'left', arch = false, shade = false, pink = false } = {}) {
  let s = R(x, base - h, wd, h, shade ? '#f4f4f4' : '#fff') + R(x - 7, base - h - 14, wd + 14, 14) + P(`M${x + 6} ${base - h + 8}h${wd - 12}`, 'none', SH, 7);
  const cols = wd > 150 ? 3 : 2, gap = (wd - cols * 34) / (cols + 1);
  for (let yy = base - h + 32; yy < base - 140; yy += 68) for (let i = 0; i < cols; i++) s += win(x + gap + i * (34 + gap), yy, 34, 44, arch);
  const dx = door === 'left' ? x + 18 : x + wd - 62;
  s += P(`M${dx - 8} ${base - 36}v-62a30 30 0 0 1 60 0v62z`, '#fff') + R(dx + 6, base - 100, 32, 64, pink ? ROSE : SH) + C(dx + 31, base - 68, 2.4, INK, INK, 1);
  s += P(`M${dx - 14} ${base}v-12h8v-12h8v-12h40v12h8v12h8v12z`, '#fff') + P(`M${dx - 6} ${base - 12}h56m-48-12h40`, 'none', INK, 2);
  return s + win(door === 'left' ? x + wd - 58 : x + 18, base - 100, 40, 54, arch);
}
function far(x, base, wd, h) {
  let s = R(x, base - h, wd, h, PAPER, FAINT, 2);
  for (let yy = base - h + 16; yy < base - 30; yy += 34) for (let xx = x + 12; xx < x + wd - 16; xx += 28) s += R(xx, yy, 13, 18, '#fff', FAINT, 1.6);
  return s;
}
const tree = (x, base, s = 1) => S(x, base, s, () => P('M-5 0l2-52h6l2 52z') +
  P('M-34-58q-20-8-10-28-8-24 20-28 6-24 30-16 26-6 26 20 22 8 10 30 6 24-22 24-12 14-28 2-18 8-26-4z') +
  P('M0-52V-92M0-70l-14-12M0-78l14-12', 'none', INK, 2) + P('M16-108q18 4 14 26', 'none', SH, 7));
const bush = (x, base, s = 1) => S(x, base, s, () => P('M0 0q-4-20 18-20 4-18 26-14 22-4 24 14 20 0 16 20z') + P('M22-18q10-8 20-2', 'none', SH, 5));

/* a university hall */
function campusHall(cx, base) {
  let s = '';
  for (const x of [cx - 230, cx + 90]) {
    s += R(x, base - 170, 140, 170) + R(x - 6, base - 184, 152, 14);
    for (let i = 0; i < 3; i++) s += win(x + 16 + i * 42, base - 150, 26, 42, true) + win(x + 16 + i * 42, base - 78, 26, 42);
  }
  s += R(cx - 90, base - 210, 180, 210) + P(`M${cx - 106} ${base - 210}L${cx} ${base - 290} ${cx + 106} ${base - 210}z`) +
    P(`M${cx - 82} ${base - 218}L${cx} ${base - 280}`, 'none', SH, 7) + C(cx, base - 244, 15) + P(`M${cx} ${base - 253}v9l7 5`, 'none', INK, 2.4);
  for (let x = cx - 72; x <= cx + 56; x += 42) s += R(x, base - 192, 16, 150) + R(x - 4, base - 200, 24, 8);
  s += P(`M${cx - 18} ${base - 30}v-50a18 18 0 0 1 36 0v50z`, SH) + R(cx - 96, base - 30, 192, 10) + R(cx - 106, base - 20, 212, 10) + R(cx - 116, base - 10, 232, 10);
  return s + P(`M${cx} ${base - 290}v-34`) + P(`M${cx} ${base - 324}q16-6 32 2v18q-16-8-32-2z`, ROSE, PINK, 2.4);
}

/* a few things on a table top */
function tablecloth(x1, x2, top, depth = 70) {
  const wd = x2 - x1 + 20, nseg = Math.round(wd / 40), seg = wd / nseg;
  let sc = ''; for (let i = 0; i < nseg; i++) sc += `q${n(-seg / 2)} 12 ${n(-seg)} 0`;
  return P(`M${x1} ${top}H${x2}L${x2 + 10} ${top + depth}${sc}Z`) + P(`M${x1 + 4} ${top + 14}H${x2 - 4}l1 12H${x1 + 3}z`, SH, 'none', 0) +
    R(x1 - 14, top - 10, x2 - x1 + 28, 12, '#fff', INK, 3, 6);
}

/* bookcase drawn at absolute coordinates */
function bookcase(x, base, wd, h) {
  let s = R(x, base - h, wd, h) + R(x - 8, base - h - 12, wd + 16, 12);
  for (let yy = base - 14, k = 0; yy > base - h + 60; yy -= 76, k++) {
    let xx = x + 10;
    for (let i = 0; xx < x + wd - 26; i++) {
      const bw = 13 + ((i * 7 + k) % 3) * 4, bh = 44 + ((i * 5 + k) % 4) * 6;
      s += R(xx, yy - bh, bw, bh, (i + k) % 3 === 0 ? SH : '#fff', INK, 2.2, 2) + P(`M${xx + 3} ${yy - bh + 10}h${bw - 6}`, 'none', INK, 1.6);
      xx += bw + 2;
    }
    s += P(`M${x} ${yy}h${wd}`);
  }
  return s;
}

/* ================= wide scenes ================= */
/* Experiences top: intellectual rigor (books, shtender), spiritual depth (candles), honest conversation (bubbles) */
function topExperiences() {
  let s = cloud(180, 40) + cloud(1340, 26, 1.1) + cloud(640, 10, .8);
  s += bookcase(40, 400, 200, 300) + S(390, 400, 1.15, shtender);
  s += tablecloth(560, 1040, 300, 92);
  s += S(650, 292, 1, () => candles(60)) + S(780, 292, 1, challah) + S(900, 292, 1, cup) + S(980, 292, .7, deck);
  s += S(820, 190, 1.15, bubbles);
  s += bookcase(1360, 400, 200, 300) + S(1210, 400, 1.15, shtender);
  return svg(1600, 410, s + floorLine(0, 1600, 400));
}

/* Organizations top: a keynote stage set for a talk */
function topOrganizations() {
  let s = cloud(120, 30) + cloud(1400, 20);
  s += P('M330 60H1270V316H330Z', PAPER, FAINT, 2);
  s += P('M330 60h150q-40 120 0 256H330z', '#fff') + P('M372 72q-20 110 0 236M420 72q-26 110 0 236', 'none', SH, 4);
  s += P('M1270 60h-150q40 120 0 256h150z', '#fff') + P('M1228 72q20 110 0 236M1180 72q26 110 0 236', 'none', SH, 4);
  let val = 'M330 60h940v24'; for (let i = 0; i < 19; i++) val += 'q-24.7 18-49.5 0'; s += P(val + 'z', '#fff');
  s += R(640, 112, 320, 50, '#fff', INK, 3, 6) +
    `<text x="800" y="147" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="34" fill="${INK}">kiddush<tspan fill="${PINK}">.</tspan></text>`;
  s += R(300, 316, 1000, 30, '#fff') + P('M310 332h980', 'none', SH, 6);
  s += S(800, 316, 1.25, podium);
  const chair = x => R(x - 26, 368, 52, 42, '#fff', INK, 3, 10) + R(x - 28, 408, 56, 10, '#fff', INK, 3, 4) + P(`M${x - 22} 418v20M${x + 22} 418v20`);
  for (let x = 250; x <= 1350; x += 92) s += chair(x);
  return svg(1600, 440, s + floorLine(0, 1600, 438));
}

/* Leadership top: roots in the old world, a tree standing in Brooklyn today */
function topLeadership() {
  const G = 340;
  let s = cloud(200, 40, 1.1) + cloud(1300, 30) + cloud(700, 14, .8);
  s += far(980, G, 110, 210) + far(1100, G, 130, 260) + far(1250, G, 100, 190) + far(1360, G, 140, 240);
  s += P(`M0 ${G}H1600V430H0Z`, '#f7f7f7', 'none', 0);
  const hut = (x, wd, h, shade) => R(x, G - h, wd, h, shade ? '#f4f4f4' : '#fff') + P(`M${x - 14} ${G - h}L${x + wd / 2} ${G - h - wd * .48} ${x + wd + 14} ${G - h}z`) +
    R(x + 14, G - 58, 28, 58, SH) + win(x + wd - 48, G - 64, 32, 32) + R(x + wd * .66, G - h - wd * .44, 16, 30);
  s += hut(80, 120, 100) + hut(230, 96, 80, true) + hut(360, 112, 112);
  s += brownstone(1110, G, 150, 220, { arch: true }) + brownstone(1260, G, 130, 260, { door: 'right', pink: true }) + brownstone(1390, G, 150, 200, { shade: true });
  s += S(800, G, 2.2, () => P('M-6 0q-4 20-30 30M6 0q6 22 34 28M0 0q0 24-6 42M-36 30q-14 4-20 14M40 28q12 6 16 16M-4 30q-10 6-12 16', 'none', INK, 2.6) +
    P('M-9 0l3-74h12l3 74z') + P('M-50-80q-26-10-14-36-10-30 24-34 8-28 38-18 32-6 32 24 26 10 12 36 8 28-26 28-14 16-34 2-22 10-32-6z') +
    P('M0-74v-30M0-86l-16-14M0-94l16-14', 'none', INK, 2.6) + P('M18-148q20 4 16 28', 'none', SH, 8) + heart(0, -40, .45));
  s += bush(560, G, .9) + bush(1010, G, .8) + tree(640, G, .9) + tree(960, G, .85);
  return svg(1600, 430, s + floorLine(0, 1600, G));
}

/* Support top: oil poured into the lamp keeps the flame going */
function topSupport() {
  let s = cloud(150, 40) + cloud(1020, 30, .9) + cloud(560, 8, .7);
  s += `<ellipse cx="650" cy="352" rx="150" ry="10" fill="#f3f3f3"/>`;
  s += S(420, 120, 1.25, jug, 52);
  s += P('M549 82q22 30 50 90', 'none', ROSE, 7) + P('M549 82q22 30 50 90', 'none', PINK, 2);
  s += S(650, 350, 1.9, oilCup);
  s += heart(860, 140, .9) + heart(910, 200, .6) + heart(430, 300, .6);
  return svg(1280, 370, s + floorLine(420, 880, 350));
}

/* Home: to your community, or bring your group to Brooklyn */
function b2b() {
  const G = 370;
  let s = cloud(120, 40) + cloud(760, 20, .9) + cloud(1380, 46);
  s += far(20, G, 100, 180) + far(560, G, 90, 140) + far(1500, G, 100, 200);
  s += campusHall(330, G) + tree(90, G, 1.1) + tree(590, G, 1);
  s += P(`M660 ${G - 14}H1050`, 'none', PINK, 3, ' stroke-dasharray="2 12"') + S(860, G, .95, bus) + P(`M1040 ${G - 24}l12 10-12 10`, 'none', PINK, 3);
  s += brownstone(1080, G, 150, 230, { arch: true }) + brownstone(1230, G, 130, 270, { door: 'right', pink: true }) + brownstone(1360, G, 150, 210, { shade: true });
  s += bush(640, G, .7) + bush(1050, G, .6);
  return svg(1600, 380, s + floorLine(0, 1600, G));
}

/* ================= labeled scenes (inline, with handwritten labels) ================= */
/* Home: ancient Kabbalistic truth meets modern human psychology */
function worlds() {
  let s = `<circle cx="410" cy="250" r="170" fill="${PAPER}"/>` + cloud(30, 30, .8) + cloud(690, 20, .8);
  s += S(250, 320, .78, sefer) + S(92, 320, .9, () => candle(60));
  s += S(590, 320, 1.25, laptop);
  s += P('M330 196Q410 120 486 196', 'none', PINK, 3, ' stroke-dasharray="1 9"') + P('M410 140v-14M398 146l-8-8M422 146l8-8', 'none', PINK, 3);
  s += floorLine(40, 780, 322);
  s += label(40, 62, 'ancient Kabbalistic truth') + arrow(170, 82, 200, 120, 220, 170);
  s += label(780, 62, 'modern human psychology', 'end') + arrow(660, 82, 640, 116, 610, 150);
  s += label(250, 372, 'Rabbi Sholom Landau', 'middle', 32) + label(590, 372, 'Mordechai Wachtfogel', 'middle', 32);
  return svg(820, 400, s);
}

/* Home, for organizations: we come to your campus, or your group comes to Brooklyn for Shabbat */
function partner() {
  let s = `<circle cx="240" cy="235" r="150" fill="${PAPER}"/><circle cx="740" cy="235" r="170" fill="${PAPER}"/>`;
  s += floorLine(60, 430, 340);
  s += S(170, 340, 1, podium);
  s += P('M290 340L312 244M370 340L348 244M330 340V244') + R(266, 124, 128, 124, '#fff', INK, 3, 6) + card(330, 232, 0, question(), 64, 96);
  s += tablecloth(530, 950, 300, 64);
  s += S(572, 292, .85, () => candles(52)) + S(664, 292, .8, challah);
  for (const x of [750, 850]) s += E(x, 295, 30, 6) + E(x, 294, 19, 3, 'none', SH, 3);
  s += S(800, 292, .75, cup) + S(902, 292, .75, cup) + S(930, 292, .5, deck);
  s += label(210, 56, 'talks & workshops\non your campus', 'middle') + arrow(200, 110, 180, 140, 178, 176);
  s += label(745, 56, 'a Shabbaton in Brooklyn\nfor your group', 'middle') + arrow(760, 110, 780, 170, 752, 248);
  s += label(482, 250, 'or', 'middle', 46);
  return svg(1000, 370, s);
}

/* Leadership: grounded in heritage, built for today */
const seforimStack = () => R(-74, -26, 148, 26, '#fff', INK, 3, 3) + P('M-62-13h70', 'none', LINE, 3) +
  R(-64, -52, 128, 26, SH, INK, 3, 3) + P('M-52-39h60', 'none', '#bdbdbd', 3) +
  R(-70, -78, 140, 26, '#fff', INK, 3, 3) + P('M-58-65h60', 'none', LINE, 3) + P('M30-78v22l6-6 6 6v-22', ROSE, PINK, 2.2);
function heritage() {
  let s = `<circle cx="500" cy="230" r="190" fill="${PAPER}"/>` + cloud(60, 40, .8) + cloud(860, 30, .8);
  s += R(150, 300, 700, 14, '#fff', INK, 3, 5) + P('M180 314v76M820 314v76M190 340h620', 'none', INK, 3) + floorLine(60, 940, 390);
  s += S(300, 300, 1, seforimStack) + S(410, 300, .9, () => candle(56));
  s += S(620, 300, 1.05, laptop) + S(770, 300, .62, phone);
  s += label(270, 64, 'grounded in heritage', 'middle') + arrow(270, 84, 250, 140, 284, 206);
  s += label(730, 64, 'built for today', 'middle') + arrow(720, 84, 700, 110, 660, 160);
  return svg(1000, 400, s);
}

/* Shabbaton: Niggunim, world-class hospitality, facilitated conversations */
function shabbat() {
  let s = `<circle cx="430" cy="270" r="190" fill="${PAPER}"/>`;
  s += tablecloth(170, 690, 330, 70);
  s += S(250, 322, 1, () => candles(56)) + S(390, 322, 1, challah) + S(500, 322, 1, cup) + S(610, 322, .75, deck);
  s += S(260, 160, 1.1, notes) + S(640, 205, 1, bubbles);
  s += label(30, 70, 'Niggunim') + arrow(110, 88, 160, 110, 205, 125);
  s += label(430, 58, 'world-class\nhospitality', 'middle') + arrow(420, 130, 406, 200, 392, 270);
  s += label(830, 64, 'facilitated\nconversations', 'end') + arrow(790, 140, 760, 160, 720, 160);
  return svg(860, 420, s);
}

/* The Kiddush Deck: purpose, values, emotional blocks, spiritual identity */
function deckScene() {
  const icons = {
    compass: C(0, -80, 24) + P('M0-100l7 20-7 20-7-20z', ROSE, PINK, 2.4) + C(0, -80, 3, INK, INK, 1),
    gem: P('M-24-86l10-14h28l10 14-24 30z') + P('M-24-86h48M-8-100l-4 14 12 30 12-30-4-14', 'none', INK, 2) + P('M-14-94l4-4', 'none', PINK, 3),
    wall: [0, 1, 2].map(r => R(-26 + (r % 2) * 8, -104 + r * 16, 22, 14, r === 1 ? SH : '#fff', INK, 2.4, 2) + R(-2 + (r % 2) * 8, -104 + r * 16, 22, 14, '#fff', INK, 2.4, 2)).join(''),
    flame: P('M0-58q-24-10-14-34 6-14 14-22 2 14 10 20 12 12 4 26-4 8-14 10z', ROSE, PINK, 3),
  };
  const cards = [[150, 330, -8, 'compass'], [320, 316, -3, 'gem'], [500, 316, 3, 'wall'], [670, 330, 8, 'flame']];
  let s = `<circle cx="410" cy="250" r="190" fill="${PAPER}"/>`;
  s += cards.map(([x, y, rot, ic]) => T(x, y, R(-56, -156, 112, 156, '#fff', INK, 3, 10) + R(-48, -148, 96, 140, 'none', '#dedede', 2, 6) + icons[ic], rot)).join('');
  s += floorLine(60, 760, 342);
  s += label(150, 60, 'purpose', 'middle') + arrow(150, 76, 140, 110, 148, 160);
  s += label(320, 400, 'values', 'middle') + arrow(320, 368, 330, 356, 322, 330);
  s += label(500, 60, 'emotional blocks', 'middle') + arrow(500, 76, 510, 116, 500, 150);
  s += label(670, 400, 'spiritual identity', 'middle') + arrow(670, 368, 660, 356, 670, 344);
  return svg(820, 420, s);
}

/* ================= small card scenes (320 x 300) ================= */
const backWindow = () => P('M110 220V92q0-50 50-50t50 50v128', PAPER, FAINT, 2) + P('M160 46v174M110 140h100', 'none', FAINT, 2) + cloud(20, 40, .6) + cloud(240, 26, .5);
const cardShabbat = () => svg(320, 300, backWindow() + tablecloth(34, 286, 222, 56) + S(84, 214, .9, () => candles(52)) + S(178, 214, .78, challah) + S(262, 214, .8, cup));
const cardLandau = () => svg(320, 300, cloud(20, 40, .6) + bookcase(196, 276, 110, 110) + S(232, 150, .62, calendar) + S(104, 276, .95, shtender) + floorLine(10, 310, 276));
const cardAI = () => svg(320, 300, backWindow() + R(20, 220, 280, 10, '#fff', INK, 3, 5) + P('M40 230v50M280 230v50') + S(212, 220, .95, laptop) + S(66, 220, .3, sefer) + floorLine(10, 310, 280));

/* ================= circle icons (200 x 200) ================= */
const icon = (s, fn, y = 178, x = 100) => svg(200, 200, S(x, y, s, fn));
const art = {
  'top-experiences': topExperiences(), 'top-organizations': topOrganizations(), 'top-support': topSupport(),
  'scene-worlds': worlds(), 'scene-heritage': heritage(), 'scene-partner': partner(), 'scene-shabbat': shabbat(), 'scene-deck': deckScene(),
  'card-shabbat': cardShabbat(), 'card-landau': cardLandau(), 'card-ai': cardAI(),
  'ic-meal': svg(200, 200, S(84, 160, .78, challah) + S(152, 160, .78, cup)),
  'ic-deck': icon(.98, deck, 160),
  'ic-brownstone': icon(1, houseFront, 178),
  'ic-phone': icon(.9, phone, 184),
  'ic-paper': icon(1, newspaper, 178, 96),
  'ic-roots': icon(.78, rootsTree, 136),
  'ic-magnet': icon(1, magnet, 160, 100),
  'ic-cap': icon(1.05, gradCap, 164),
  'ic-check': icon(.9, clipboard, 180),
  'ic-mic': icon(.88, podium, 184, 92),
  'ic-candles': icon(1.1, () => candles(56), 182),
  'ic-laptop': icon(.95, laptop, 160),
  'ic-clock': icon(.9, clock, 176),
  'ic-anchor': icon(.9, anchor, 182),
  'ic-seat': icon(.78, placeSetting, 160),
  'ic-shtender': icon(.82, shtender, 184),
  'ic-map': icon(.9, mapPins, 162),
  'ic-printer': icon(.8, printer, 176, 88),
  'ic-calendar': icon(1, calendar, 180),
  'ic-pillar': icon(.82, pillar, 188),
  'ic-lamp': icon(1.05, oilCup, 178),
};

const out = '/* generated by tools/drawings.js, do not edit by hand */\nexport const art = ' + JSON.stringify(art, null, 1) + ' as const;\nexport type ArtName = keyof typeof art;\n';
fs.writeFileSync(path.join(__dirname, '..', 'src', 'drawings.ts'), out);
if (process.argv[2]) for (const [k, v] of Object.entries(art)) fs.writeFileSync(path.join(process.argv[2], k + '.svg'), v);
console.log(Object.keys(art).length, 'drawings');

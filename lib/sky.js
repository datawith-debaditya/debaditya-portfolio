import { seeded } from './random';

// Palettes for day, sunset and night.
export const times = [
  {
    sky: ['#0a43b4', '#1467d6', '#3f9bef', '#b5ebff'],
    hi: '255,255,255',
    mid: '196,226,252',
    lo: '112,168,232',
    sea: ['#2f93e6', '#0d4fb5'],
    isle: '#4a8fd6',
    haze: '190,236,255',
    glow: [0.16, 0.1, '255,255,240', 1],
    win: '#eaf7ff',
    train: '#e8523f',
  },
  {
    sky: ['#123a86', '#2f6fae', '#f2a27a', '#ffd489'],
    hi: '255,226,178',
    mid: '247,150,118',
    lo: '122,98,146',
    sea: ['#f0a070', '#27528f'],
    isle: '#8a5f80',
    haze: '255,206,140',
    glow: [0.3, 0.8, '255,236,170', 1],
    win: '#fff1a8',
    train: '#7c2f45',
  },
  {
    sky: ['#050c2c', '#0b1f55', '#173d80', '#3f78ab'],
    hi: '122,160,214',
    mid: '58,96,160',
    lo: '22,44,98',
    sea: ['#1f4d88', '#071233'],
    isle: '#0c2150',
    haze: '84,140,190',
    glow: [0.2, 0.14, '220,236,255', 0.3],
    win: '#ffe79a',
    train: '#13265c',
    night: 1,
  },
];
function cloud(c, x, base, W, H, seed, p) {
  const R = seeded(seed),
    a = R() * 9,
    puffs = [];
  const env = (t) =>
    Math.pow(Math.max(0, 1 - t * t), 0.75) * (0.62 + 0.24 * Math.sin(t * 5 + a) + 0.14 * Math.sin(t * 11 + a * 2));
  for (let i = 0; i < 170; i++) {
    const t = R() * 2 - 1,
      k = env(t) * Math.pow(R(), 0.55),
      r = Math.min(W, H * 1.3) * (0.05 + 0.085 * R()) * (1.1 - 0.5 * Math.abs(t));
    puffs.push([x + (t * W) / 2, base - k * H, r, k]);
    for (let j = 0; j < 3; j++) {
      const q = -Math.PI * R();
      puffs.push([
        x + (t * W) / 2 + Math.cos(q) * r * 0.85,
        base - k * H + Math.sin(q) * r * 0.85,
        r * (0.25 + 0.25 * R()),
        k,
      ]);
    }
  }
  puffs.sort((m, n) => m[1] + m[2] - n[1] - n[2]);
  const blob = (x, y, r, col, a, from) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${col},${a})`);
    g.addColorStop(from, `rgba(${col},${a})`);
    g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  };
  // crisp silhouette first, then each puff lays a soft shadow below itself and a lit crown on top
  for (const [px, py, r] of puffs) blob(px, py, r, p.mid, 1, 0.95);
  for (const [px, py, r, k] of puffs) {
    const lit = k > 0.14 + 0.14 * R();
    blob(px + r * 0.22, py + r * 0.3, r * 0.95, lit ? p.mid : p.lo, lit ? 0.5 : 0.34, 0.2);
    blob(px - r * 0.1, py - r * 0.12, r * 0.86, lit ? p.hi : p.mid, lit ? 0.95 : 0.6, 0.5);
  }
}
export function paint(cv, p, w, h, d) {
  cv.width = w * d;
  cv.height = h * d;
  const c = cv.getContext('2d');
  c.scale(d, d);
  const R = seeded(7),
    hz = h * 0.85;
  let g = c.createLinearGradient(0, 0, 0, hz);
  p.sky.forEach((s, i) => g.addColorStop([0, 0.42, 0.8, 1][i], s));
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  if (p.night) {
    for (let i = 0; i < 420; i++) {
      const y = Math.pow(R(), 1.4) * hz,
        s = R();
      c.globalAlpha = (0.3 + 0.7 * R()) * (1 - (y / hz) * 0.7);
      c.fillStyle = s > 0.85 ? '#ffe9b8' : '#fff';
      c.beginPath();
      c.arc(R() * w, y, s * s * 1.6 + 0.35, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
    const x = w * 0.7,
      y = h * 0.3,
      L = Math.max(w, h) * 0.6;
    c.save();
    c.translate(x, y);
    c.rotate(-0.62);
    for (const [k, t, col] of [
      [34, 1, '90,190,255'],
      [16, 0.82, '150,226,255'],
      [5, 0.6, '255,255,255'],
    ]) {
      g = c.createLinearGradient(0, 0, L * t, 0);
      g.addColorStop(0, `rgba(${col},.75)`);
      g.addColorStop(1, `rgba(${col},0)`);
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(0, -2.5);
      c.quadraticCurveTo(L * t * 0.5, -k * 0.7, L * t, -k);
      c.lineTo(L * t, k * 0.5);
      c.quadraticCurveTo(L * t * 0.4, k * 0.2, 0, 2.5);
      c.fill();
    }
    c.shadowColor = '#bff';
    c.shadowBlur = 24;
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(0, 0, 4.5, 0, 7);
    c.fill();
    c.restore();
  }
  const [gx, gy, gc, ga] = p.glow,
    gr = Math.max(w, h) * 0.55;
  g = c.createRadialGradient(gx * w, gy * h, 0, gx * w, gy * h, gr);
  g.addColorStop(0, `rgba(${gc},${ga})`);
  g.addColorStop(0.035, `rgba(${gc},${ga})`);
  g.addColorStop(0.05, `rgba(${gc},${ga * 0.5})`);
  g.addColorStop(0.3, `rgba(${gc},${ga * 0.16})`);
  g.addColorStop(1, `rgba(${gc},0)`);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.strokeStyle = `rgb(${p.hi})`;
  c.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = R() * w,
      y = h * (0.08 + 0.34 * R());
    c.globalAlpha = (p.night ? 0.05 : 0.14) * R() + 0.03;
    c.lineWidth = 2 + 9 * R();
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w * 0.1, y - 16, x + w * (0.12 + 0.14 * R()), y - 26);
    c.stroke();
  }
  c.globalAlpha = 1;
  cloud(c, w * 0.08, hz + 6, Math.max(w * 0.5, 300), h * 0.2, 21, p);
  cloud(c, w * 0.8, hz + 6, Math.max(w * 0.66, 460), h * (p.night ? 0.4 : w < 640 ? 0.4 : 0.74), 5, p);
  cloud(c, w * 0.42, hz + 8, Math.max(w * 0.42, 260), h * 0.12, 33, p);
  g = c.createLinearGradient(0, hz - h * 0.3, 0, hz);
  g.addColorStop(0, `rgba(${p.haze},0)`);
  g.addColorStop(1, `rgba(${p.haze},.85)`);
  c.fillStyle = g;
  c.fillRect(0, hz - h * 0.3, w, h * 0.3);
  // islands
  c.fillStyle = p.isle;
  c.beginPath();
  c.moveTo(0, hz);
  for (let x = 0; x <= w * 0.36; x += 5)
    c.lineTo(
      x,
      hz -
        h *
          0.045 *
          Math.pow(Math.max(0, 1 - x / (w * 0.36)), 0.7) *
          (1 + 0.35 * Math.sin(x * 0.03) + 0.2 * Math.sin(x * 0.09)),
    );
  c.lineTo(w * 0.36, hz);
  c.fill();
  // sea and light on the water
  g = c.createLinearGradient(0, hz, 0, h);
  g.addColorStop(0, p.sea[0]);
  g.addColorStop(1, p.sea[1]);
  c.fillStyle = g;
  c.fillRect(0, hz, w, h - hz);
  for (let i = 0; i < 210; i++) {
    const k = Math.pow(R(), 1.6),
      y = hz + 3 + k * (h - hz),
      l = 6 + 60 * k * R();
    c.globalAlpha = 0.16 + 0.5 * R();
    c.fillStyle = `rgb(${R() > 0.4 ? p.hi : p.mid})`;
    c.fillRect((i % 2 ? gx * w + (R() - 0.5) * w * 0.36 : R() * w) - l / 2, y, l, 1 + 2 * k);
  }
  c.globalAlpha = 1;
  // little train crossing the water
  const s = Math.max(0.75, Math.min(1.3, w / 1200)),
    ty = hz + h * 0.022,
    x0 = w * 0.4,
    cw = 58 * s,
    ch = 17 * s;
  c.fillStyle = p.isle;
  c.fillRect(0, ty + 2 * s, w, 2.5 * s);
  for (let x = 20; x < w; x += 118 * s) {
    c.fillRect(x, ty - 40 * s, 2 * s, 50 * s);
    c.fillRect(x - 7 * s, ty - 36 * s, 16 * s, 2 * s);
  }
  c.fillRect(0, ty - 35 * s, w, 1);
  for (let i = 0; i < 3; i++) {
    const x = x0 + i * (cw + 3 * s);
    c.fillStyle = p.train;
    c.beginPath();
    c.roundRect(x, ty - ch, cw, ch, 3 * s);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,.85)';
    c.fillRect(x, ty - 5 * s, cw, 2 * s);
    c.fillStyle = p.win;
    for (let j = 0; j < 5; j++) c.fillRect(x + (5 + j * 10.4) * s, ty - 13 * s, 7 * s, 5.5 * s);
    c.globalAlpha = 0.4;
    c.fillRect(x + 4 * s, ty + 9 * s, cw - 8 * s, 1.6 * s);
    c.fillRect(x + 10 * s, ty + 14 * s, cw - 22 * s, 1.4 * s);
    c.globalAlpha = 1;
  }
}

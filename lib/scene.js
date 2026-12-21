import { seeded } from './random';
import { times, paint } from './sky';

// Runs the fixed background: cross-fades the skies on scroll and animates petals and fireflies.
// Returns a function that stops everything.
export function startScene(root, pc) {
  const cans = [...root.querySelectorAll('canvas')];
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const off = new AbortController();
  let raf = 0;
  let sw = 0,
    sh = 0;
  function sky() {
    const b = root,
      w = b.clientWidth,
      h = b.clientHeight;
    if (!w || !h || (w === sw && Math.abs(h - sh) < 130)) return;
    sw = w;
    sh = h;
    const d = Math.min(devicePixelRatio || 1, 1.5);
    cans.forEach((c, i) => paint(c, times[i], w, h, d));
  }
  sky();

  const ease = (a, b, x) => {
    x = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
  let night = 0,
    queued = 0;
  function scrolled() {
    queued = 0;
    const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    cans[1].style.opacity = ease(0.14, 0.42, p);
    night = ease(0.62, 0.88, p);
    cans[2].style.opacity = night;
    if (still) drift(0);
  }
  addEventListener(
    'scroll',
    () => {
      if (!queued) queued = requestAnimationFrame(scrolled);
    },
    { passive: true, signal: off.signal },
  );

  /* ---------- Petals by day, fireflies by night ---------- */
  const px = pc.getContext('2d');
  let pw,
    ph,
    bits = [];
  function seedPetals() {
    pw = pc.clientWidth;
    ph = pc.clientHeight;
    pc.width = pw;
    pc.height = ph;
    const R = seeded(3);
    bits = Array.from({ length: pw < 640 ? 16 : 38 }, () => ({
      x: R() * pw,
      y: R() * ph,
      s: 5 + 9 * R(),
      v: 0.5 + R(),
      a: R() * 7,
      r: 0.4 + R(),
    }));
  }
  function drift(t) {
    px.clearRect(0, 0, pw, ph);
    for (const b of bits) {
      if (t) {
        b.x -= b.v * 0.9;
        b.y += b.v * (0.75 - night * 1.1) + Math.sin(t / 900 + b.a) * 0.4;
        b.a += 0.012 * b.r;
        if (b.x < -20) b.x = pw + 20;
        if (b.y > ph + 20) b.y = -20;
        if (b.y < -21) b.y = ph + 20;
      }
      if (night < 1) {
        px.save();
        px.globalAlpha = 1 - night;
        px.translate(b.x, b.y);
        px.rotate(b.a);
        px.scale(1, 0.45 + 0.5 * Math.abs(Math.cos(b.a * 1.7)));
        px.fillStyle = b.r > 0.9 ? '#ffdbe4' : '#ffb3c7';
        px.beginPath();
        px.moveTo(0, -b.s);
        px.bezierCurveTo(b.s, -b.s * 0.7, b.s * 0.8, b.s * 0.6, 0, b.s);
        px.bezierCurveTo(-b.s * 0.8, b.s * 0.6, -b.s, -b.s * 0.7, 0, -b.s);
        px.fill();
        px.restore();
      }
      if (night > 0) {
        const f = night * (0.45 + 0.55 * Math.abs(Math.sin(b.a * 2)));
        px.fillStyle = '#ffe99c';
        px.globalAlpha = f * 0.22;
        px.beginPath();
        px.arc(b.x, b.y, b.s * 0.9, 0, 7);
        px.fill();
        px.globalAlpha = f;
        px.beginPath();
        px.arc(b.x, b.y, b.s * 0.2, 0, 7);
        px.fill();
      }
    }
    px.globalAlpha = 1;
  }
  seedPetals();
  if (still) drift(0);
  else
    raf = requestAnimationFrame(function loop(t) {
      drift(t);
      raf = requestAnimationFrame(loop);
    });

  let rt;
  addEventListener(
    'resize',
    () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        sky();
        seedPetals();
        scrolled();
      }, 150);
    },
    { signal: off.signal },
  );
  scrolled();
  return () => {
    off.abort();
    cancelAnimationFrame(raf);
    cancelAnimationFrame(queued);
    clearTimeout(rt);
  };
}

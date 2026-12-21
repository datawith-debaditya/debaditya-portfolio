// Liquid glass. Builds a map whose red and green channels say how far the rim bends the
// background, then applies it through backdrop-filter. Only Chromium supports this;
// other browsers keep the frosted CSS.
let uid = 0;
function lens(el) {
  const w = Math.round(el.offsetWidth),
    h = Math.round(el.offsetHeight);
  if (!w || !h || el._s === w + 'x' + h) return;
  el._s = w + 'x' + h;
  const orb = el.dataset.lens === 'orb',
    q = orb ? 1 : 0.5,
    W = Math.ceil(w * q),
    H = Math.ceil(h * q);
  const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2),
    rad = orb ? w / 2 : r;
  const rim = orb ? w / 2 : Math.min(34, h / 2),
    pull = orb ? w * 0.75 : Math.min(90, h * 0.9);
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const c = cv.getContext('2d'),
    im = c.createImageData(W, H),
    D = im.data;
  for (let y = 0, i = 0; y < H; y++)
    for (let x = 0; x < W; x++, i += 4) {
      const X = (x + 0.5) / q - w / 2,
        Y = (y + 0.5) / q - h / 2,
        ax = Math.abs(X) - (w / 2 - rad),
        ay = Math.abs(Y) - (h / 2 - rad);
      let nx, ny, dist;
      if (ax > 0 && ay > 0) {
        const l = Math.hypot(ax, ay) || 1;
        nx = ax / l;
        ny = ay / l;
        dist = rad - l;
      } else if (ax > ay) {
        nx = 1;
        ny = 0;
        dist = rad - ax;
      } else {
        nx = 0;
        ny = 1;
        dist = rad - ay;
      }
      const k = Math.min(1, Math.max(0, 1 - dist / rim)),
        m = orb ? k * k * k : 1 - Math.sqrt(1 - k * k);
      D[i] = 128 - 127 * nx * m * Math.sign(X);
      D[i + 1] = 128 - 127 * ny * m * Math.sign(Y);
      D[i + 2] = 128;
      D[i + 3] = 255;
    }
  c.putImageData(im, 0, 0);
  const id = el._f || (el._f = 'lens' + uid++);
  let f = document.getElementById(id);
  if (!f) {
    f = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    f.id = id;
    document.getElementById('lenses').append(f);
  }
  f.setAttribute('filterUnits', 'userSpaceOnUse');
  f.setAttribute('color-interpolation-filters', 'sRGB');
  for (const [k, v] of Object.entries({ x: 0, y: 0, width: w, height: h })) f.setAttribute(k, v);
  f.innerHTML = `<feImage href="${cv.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${pull}" xChannelSelector="R" yChannelSelector="G"/>`;
  el.style.setProperty('--lens', `url(#${id})`);
  el.classList.add('lens');
}

export function attachLens(el) {
  if (!/Chrome\//.test(navigator.userAgent) || !CSS.supports('backdrop-filter', 'url(#x)')) return () => {};
  const ro = new ResizeObserver(() => lens(el));
  ro.observe(el);
  return () => {
    ro.disconnect();
    document.getElementById(el._f)?.remove();
    el._f = el._s = undefined;
  };
}

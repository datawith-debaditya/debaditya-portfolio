import { seeded } from './random';

// Manga panel illustrations, as SVG markup.
const ink = 'stroke="#0b1638" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
export function rays(cx, cy, n, r0, col, o = 1, seed = 4) {
  const R = seeded(seed);
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + R() * 0.05,
      w = 0.008 + 0.026 * R(),
      r = r0 * (1 + 0.5 * R());
    s += `M${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}L${cx + Math.cos(a - w) * 900} ${cy + Math.sin(a - w) * 900}L${cx + Math.cos(a + w) * 900} ${cy + Math.sin(a + w) * 900}Z`;
  }
  return `<path d="${s}" fill="${col}" opacity="${o}"/>`;
}
export const bg = (c) => `<rect width="600" height="400" fill="${c}"/>`,
  tone = (d, o = 0.25, p = 'hd') => `<path d="${d}" fill="url(#${p})" opacity="${o}"/>`;
const barrels = (x, y, k) =>
  `<g ${ink} transform="translate(${x} ${y}) scale(${k})"><path d="M-70 112H0M120 112H190M310 112H380M500 112H590" stroke-width="30" fill="none"/><path d="M-70 112H0M120 112H190M310 112H380M500 112H590" stroke="#fff" stroke-width="18" fill="none"/>` +
  [
    ['Bronze', '#d98243', '#a9572a'],
    ['Silver', '#dfe8f8', '#a9bbdc'],
    ['Gold', '#ffd34f', '#f0a02c'],
  ]
    .map(
      ([n, a, b], i) =>
        `<g transform="translate(${i * 190} 0)"><path d="M0 22V178a60 20 0 0 0 120 0V22Z" fill="${a}"/><path d="M82 22H120V178a60 20 0 0 1-38 18Z" fill="${b}" stroke="none"/><path d="M0 22V178a60 20 0 0 0 120 0V22M0 70a60 20 0 0 0 120 0M0 136a60 20 0 0 0 120 0" fill="none"/><ellipse cx="60" cy="22" rx="60" ry="20" fill="#fff"/><text x="60" y="126" text-anchor="middle" font-family="Zen Maru Gothic,sans-serif" font-weight="700" font-size="25" fill="#0b1638" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></g>`,
    )
    .join('') +
  `<g transform="translate(60 -72)"><path d="M-128 62V4L-88-6V50M-128 18-88 8" fill="none"/><ellipse cx="-139" cy="64" rx="13" ry="10" fill="#ff5a45"/><ellipse cx="-99" cy="52" rx="13" ry="10" fill="#ff5a45"/></g></g>`;
export const art = {
  pipeWide: () =>
    `<rect width="1200" height="400" fill="#12a36b"/>` +
    rays(860, 190, 90, 180, '#7fe6b4', 0.6, 15) +
    tone('M1200 0V400L760 0Z', 0.16) +
    barrels(640, 86, 0.92),
  pipe: () =>
    bg('#12a36b') +
    rays(300, 120, 60, 140, '#7fe6b4', 0.6, 15) +
    tone('M600 0V260L240 0Z', 0.16) +
    barrels(121, 70, 0.85),
  ai: () =>
    bg('#ffd34f') +
    rays(300, 120, 70, 135, '#fff') +
    tone('M0 0H600V130L0 330Z', 0.16) +
    `<g ${ink}><path d="M300 40V16" fill="none"/><circle cx="300" cy="14" r="10" fill="#ff5a45"/><rect x="196" y="78" width="30" height="62" rx="13" fill="#ff5a45"/><rect x="374" y="78" width="30" height="62" rx="13" fill="#c9311f"/><rect x="214" y="38" width="172" height="146" rx="46" fill="#fff"/><path d="M342 38C396 44 390 100 384 140 380 172 356 184 320 184 366 150 366 90 342 38Z" fill="#b9cdf0" stroke="none"/><rect x="214" y="38" width="172" height="146" rx="46" fill="none"/><rect x="236" y="70" width="128" height="78" rx="30" fill="#0b1638"/></g><path d="M262 112q12-22 24 0M314 112q12-22 24 0" fill="none" stroke="#7fe3ff" stroke-width="8" stroke-linecap="round"/><path d="M288 128q12 10 24 0" fill="none" stroke="#7fe3ff" stroke-width="6" stroke-linecap="round"/><g ${ink} fill="#fff"><path d="M470 46 480 76 510 86 480 96 470 126 460 96 430 86 460 76Z"/><path d="M118 92 126 114 148 122 126 130 118 152 110 130 88 122 110 114Z"/></g>`,
  nft: () =>
    bg('#18b6c9') +
    rays(300, 125, 60, 130, '#c8fbff', 0.75, 9) +
    tone('M600 0V300L200 0Z', 0.18) +
    `<g ${ink}><path d="M300 10 386 128 300 236 214 128Z" fill="#fff"/><path d="M300 10 386 128 300 164Z" fill="#8fdcff"/><path d="M300 10 214 128 300 164Z" fill="#fff"/><path d="M214 128 300 164V236Z" fill="#c9d9ff"/><path d="M386 128 300 164V236Z" fill="#4b7be0"/></g><path d="M240 112 284 48" stroke="#b9cdf0" stroke-width="9" stroke-linecap="round"/>`,
  cyber: () => {
    let s = '';
    for (let i = 9; i > 0; i--)
      s += `<ellipse cx="${300 + i * 5}" cy="${130 + i * 2}" rx="${i * 44}" ry="${i * 31}" transform="rotate(${i * 17} 300 130)" fill="${i % 2 ? '#e83f6f' : '#10194a'}" stroke="#0b1638" stroke-width="3"/>`;
    return (
      bg('#10194a') +
      s +
      tone('M0 0H600V400H0Z', 0.1, 'ht') +
      `<g ${ink}><path d="M300 62C316 92 330 110 332 136 332 160 318 174 300 174 282 174 268 160 268 136 270 110 284 92 300 62Z" fill="#fff"/><path d="M300 62C316 92 330 110 332 136 332 160 318 174 300 174 318 150 314 100 300 62Z" fill="#8fdcff" stroke="none"/></g>`
    );
  },
  sky: () =>
    bg('#2b8df0') +
    rays(390, 110, 46, 110, '#7cc4ff', 0.8, 2) +
    `<g ${ink}><circle cx="390" cy="104" r="66" fill="#ffd34f"/><path d="M404 40C454 52 470 120 428 158 452 120 440 70 404 40Z" fill="#ff9d3c" stroke="none"/><path d="M196 196a42 42 0 0 1 4-84 62 62 0 0 1 116-14 50 50 0 0 1 24 98Z" fill="#fff"/><path d="M196 193a40 40 0 0 1-32-22c60 14 130 10 190-30 12 22 2 50-18 52Z" fill="#b5d6f8" stroke="none"/><path d="M196 196a42 42 0 0 1 4-84 62 62 0 0 1 116-14 50 50 0 0 1 24 98Z" fill="none"/></g>` +
    tone('M0 0H220L0 260Z', 0.35, 'ht'),
  tiles: () => {
    const t = [
      [2, '#fff'],
      [4, '#ffe08a'],
      [8, '#ffb25e'],
      [16, '#ff8a5c'],
      [512, '#ff6a52'],
      [1024, '#f0492f'],
      [256, '#ffd34f'],
      [2048, '#ffd34f'],
    ];
    return (
      bg('#ff8a5c') +
      rays(300, 120, 60, 90, '#ffd9c2', 0.7, 6) +
      tone('M0 0H600V180L0 60Z', 0.16) +
      `<g ${ink} transform="rotate(-7 300 130)">` +
      t
        .map(([n, c], i) => {
          const x = 86 + (i % 4) * 110,
            y = 24 + (i > 3) * 110,
            b = n === 2048;
          return `<g transform="translate(${x - (b ? 10 : 0)} ${y - (b ? 10 : 0)})"><rect width="${b ? 122 : 98}" height="${b ? 122 : 98}" rx="16" fill="${c}"/><text x="${b ? 61 : 49}" y="${b ? 74 : 62}" text-anchor="middle" font-family="Dela Gothic One,sans-serif" font-size="${b ? 31 : n > 999 ? 24 : n > 99 ? 30 : 38}" fill="#0b1638" stroke="none">${n}</text></g>`;
        })
        .join('') +
      '</g>'
    );
  },
  drop: () =>
    bg('#e83f6f') +
    rays(300, 140, 54, 150, '#ffb9cc', 0.7, 12) +
    tone('M600 0V260L240 0Z', 0.2) +
    `<g ${ink}><path d="M120 176C96 110 168 120 190 78 214 26 262 60 300 44 350 22 396 30 408 80 418 118 500 108 478 172 462 220 392 196 352 222 310 248 270 214 226 222 176 230 134 218 120 176Z" fill="#fff"/><path d="M408 80C418 118 500 108 478 172 462 220 392 196 352 222 310 248 270 214 226 222 300 200 420 190 408 80Z" fill="#ffc4d3" stroke="none"/><path d="M120 176C96 110 168 120 190 78 214 26 262 60 300 44 350 22 396 30 408 80 418 118 500 108 478 172 462 220 392 196 352 222 310 248 270 214 226 222 176 230 134 218 120 176Z" fill="none"/><circle cx="92" cy="92" r="20" fill="#fff"/><circle cx="510" cy="70" r="26" fill="#fff"/><path d="M290 92 290 172 312 152 328 184 344 176 328 146 356 142Z" fill="#0b1638" stroke="#fff"/></g>`,
};

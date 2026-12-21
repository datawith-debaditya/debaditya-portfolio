'use client';
import { useEffect, useRef } from 'react';
import { startScene } from '../lib/scene';

// Fixed background: three painted skies, a halftone layer, and petals.
export default function Scene() {
  const sky = useRef(null);
  const petals = useRef(null);
  useEffect(() => startScene(sky.current, petals.current), []);

  return (
    <>
      <div id="sky" ref={sky} aria-hidden="true">
        <canvas />
        <canvas />
        <canvas />
        <div id="tone" />
      </div>
      <canvas id="petals" ref={petals} aria-hidden="true" />
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs id="lenses" />
        <defs>
          {[
            ['ht', 2.4, '#fff'],
            ['hd', 2.6, '#0b1638'],
          ].map(([id, r, fill]) => (
            <pattern
              key={id}
              id={id}
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <circle cx="5" cy="5" r={r} fill={fill} />
            </pattern>
          ))}
        </defs>
      </svg>
    </>
  );
}

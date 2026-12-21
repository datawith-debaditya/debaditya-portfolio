'use client';
import { useEffect, useRef } from 'react';
import { attachLens } from '../lib/lens';

// A liquid glass panel. Pass lens={false} for plain frosted glass.
export default function Glass({ as: Tag = 'div', lens = true, className = '', onPointerMove, ...props }) {
  const ref = useRef(null);
  useEffect(() => (lens ? attachLens(ref.current) : undefined), [lens]);

  function glare(e) {
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - box.left}px`);
    el.style.setProperty('--my', `${e.clientY - box.top}px`);
    onPointerMove?.(e);
  }

  return <Tag ref={ref} className={`glass ${className}`} onPointerMove={glare} {...props} />;
}

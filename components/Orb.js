'use client';
import { useEffect, useRef } from 'react';
import Glass from './Glass';

// The glass ball in the hero. Drag it to bend whatever is behind it.
export default function Orb() {
  const grab = useRef(null);

  useEffect(() => {
    const reset = () => {
      const el = document.getElementById('orb');
      for (const side of ['left', 'top', 'right']) el.style[side] = '';
    };
    addEventListener('resize', reset);
    return () => removeEventListener('resize', reset);
  }, []);

  function start(e) {
    const el = e.currentTarget;
    grab.current = [e.clientX - el.offsetLeft, e.clientY - el.offsetTop];
    el.setPointerCapture(e.pointerId);
  }

  function move(e) {
    if (!grab.current) return;
    const el = e.currentTarget;
    const area = el.offsetParent;
    const x = e.clientX - grab.current[0];
    const y = e.clientY - grab.current[1];
    el.style.left = `${Math.min(area.clientWidth - el.offsetWidth, Math.max(0, x))}px`;
    el.style.top = `${Math.min(area.clientHeight - el.offsetHeight / 2, Math.max(64, y))}px`;
    el.style.right = 'auto';
  }

  const stop = () => (grab.current = null);

  return (
    <Glass
      id="orb"
      data-lens="orb"
      aria-hidden="true"
      title="Drag me"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={stop}
      onPointerCancel={stop}
    />
  );
}

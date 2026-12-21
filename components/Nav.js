'use client';
import { useEffect, useState } from 'react';
import Glass from './Glass';

const links = [
  ['skills', 'Skills'],
  ['experience', 'Work'],
  ['projects', 'Projects'],
  ['education', 'Study'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('section').forEach((s) => watcher.observe(s));
    return () => watcher.disconnect();
  }, []);

  return (
    <Glass as="nav" aria-label="Main">
      <b>
        <a href="#home">Debaditya</a>
      </b>
      <ul>
        {links.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </Glass>
  );
}

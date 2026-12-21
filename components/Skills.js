import { fullStack, skills } from '../data/profile';
import Glass from './Glass';
import { Dots, Heading, Tools } from './ui';

const icons = {
  pipeline: (
    <>
      <path d="M22 24H46V68H70" fill="none" strokeWidth="18" />
      <path d="M22 24H46V68H70" fill="none" stroke="#8fdcff" strokeWidth="10" />
      <circle cx="18" cy="24" r="13" fill="#ff5a45" />
      <circle cx="46" cy="46" r="11" fill="#fff" />
      <circle cx="74" cy="68" r="13" fill="#ffe08a" />
    </>
  ),
  warehouse: (
    <>
      <path d="M14 22V70a32 12 0 0 0 64 0V22Z" fill="#fff" />
      <path d="M60 22H78V70a32 12 0 0 1-18 10Z" fill="#8fdcff" stroke="none" />
      <path d="M14 22V70a32 12 0 0 0 64 0V22M14 38a32 12 0 0 0 64 0M14 54a32 12 0 0 0 64 0" fill="none" />
      <ellipse cx="46" cy="22" rx="32" ry="12" fill="#ff5a45" />
    </>
  ),
  dashboard: (
    <>
      <rect x="6" y="12" width="80" height="64" rx="9" fill="#fff" />
      <rect x="18" y="46" width="13" height="20" fill="#ffe08a" />
      <rect x="39" y="34" width="13" height="32" fill="#ff5a45" />
      <rect x="60" y="24" width="13" height="42" fill="#8fdcff" />
      <path d="M32 86H60" fill="none" />
    </>
  ),
};

export default function Skills() {
  return (
    <section id="skills">
      <Heading kanji="技術">What I do</Heading>
      <Glass className="trio">
        {skills.map((s) => (
          <div key={s.title}>
            <svg viewBox="0 0 92 92" aria-hidden="true">
              <g stroke="#0b1638" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
                {icons[s.icon]}
              </g>
            </svg>
            <h3>{s.title}</h3>
            <Dots items={s.points} />
            <Tools items={s.tools} />
          </div>
        ))}
      </Glass>
      <Glass className="before">
        <div>
          <h3>{fullStack.title}</h3>
          <p>{fullStack.text}</p>
        </div>
        <Tools items={fullStack.tools} />
      </Glass>
    </section>
  );
}

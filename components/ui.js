import Glass from './Glass';

export const Heading = ({ kanji, children }) => (
  <div className="head">
    <span lang="ja">{kanji}</span>
    <h2>{children}</h2>
  </div>
);

export const Dots = ({ items }) => (
  <ul className="dots">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

export const Tools = ({ items }) => (
  <ul className="tools">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

export const Links = ({ items }) => (
  <div className="links">
    {items.map(([label, url]) => (
      <a key={label} href={url}>
        {label}
      </a>
    ))}
  </div>
);

export const Button = ({ hot, ...props }) => (
  <Glass as="a" lens={!hot} className={hot ? 'btn hot' : 'btn'} {...props} />
);

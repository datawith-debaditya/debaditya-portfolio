import { github, projects } from '../data/profile';
import { art } from '../lib/art';
import Glass from './Glass';
import { Button, Heading, Tools } from './ui';

const Art = ({ name, width = 600, className }) => (
  <svg
    className={className}
    viewBox={`0 0 ${width} 400`}
    preserveAspectRatio="xMidYMin slice"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: art[name]() }}
  />
);

export default function Projects() {
  return (
    <section id="projects">
      <Heading kanji="作品">Projects</Heading>
      <div className="manga">
        {projects.map((p) => (
          <a key={p.title} className="koma" href={p.url}>
            <Art name={p.art} className={p.wideArt && 'narrow'} />
            {p.wideArt && <Art name={p.wideArt} width={1200} className="broad" />}
            <Glass lens={false}>
              <small>{p.date}</small>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <Tools items={p.tools} />
            </Glass>
          </a>
        ))}
      </div>
      <div className="row">
        <Button href={github}>More projects on GitHub</Button>
      </div>
    </section>
  );
}

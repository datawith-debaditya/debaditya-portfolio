import { currentJob, intro, resumeUrl, socials } from '../data/profile';
import Character from './Character';
import Glass from './Glass';
import Orb from './Orb';
import { Button, Links } from './ui';

export default function Hero() {
  return (
    <section id="home">
      <div className="stage">
        <div className="hello">
          <span className="kana" lang="ja">
            {intro.kana}
          </span>
          <h1>{intro.name}</h1>
          <p className="role">{intro.role}</p>
          <p>{intro.text}</p>
          <div className="row">
            <Button hot href="#projects">
              See my projects
            </Button>
            {resumeUrl && <Button href={resumeUrl}>Resume</Button>}
          </div>
        </div>
        <div className="hero-art">
          <Character />
        </div>
      </div>
      <Glass className="ledge">
        <p>
          {currentJob.title}
          <strong>Accenture, since April 2024</strong>
        </p>
        <Links items={socials} />
      </Glass>
      <Orb />
    </section>
  );
}

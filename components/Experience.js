import { currentJob, earlier } from '../data/profile';
import { rays, tone } from '../lib/art';
import Glass from './Glass';
import { Dots, Heading } from './ui';

const burst = rays(330, 60, 64, 70, '#ff8a6e', 0.6, 8) + tone('M0 0H400V90L0 240Z', 0.14);

export default function Experience() {
  return (
    <section id="experience">
      <Heading kanji="経歴">Experience</Heading>
      <Glass as="article" className="now">
        <div className="when">
          <svg
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: burst }}
          />
          <p>Current role</p>
          <strong>{currentJob.dates}</strong>
        </div>
        <div className="what">
          <h3>{currentJob.title}</h3>
          <p className="at">{currentJob.company}</p>
          <p>{currentJob.promotion}</p>
          <Dots items={currentJob.points} />
        </div>
        <ul className="stats">
          {currentJob.stats.map(([figure, label]) => (
            <li key={label}>
              <strong>{figure}</strong>
              {label}
            </li>
          ))}
        </ul>
      </Glass>
      <div className="duo">
        {earlier.map((group) => (
          <Glass key={group.title} className="card">
            <h3>{group.title}</h3>
            {group.jobs.map((job) => (
              <div key={job.title} className="job">
                <h4>{job.title}</h4>
                <p className="at">{job.at}</p>
                <p>{job.text}</p>
              </div>
            ))}
          </Glass>
        ))}
      </div>
    </section>
  );
}

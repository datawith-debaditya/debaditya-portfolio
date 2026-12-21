import { certificates, codingProfiles, degree, school } from '../data/profile';
import Glass from './Glass';
import { Dots, Heading, Links } from './ui';

export default function Education() {
  return (
    <section id="education">
      <Heading kanji="学歴">Education</Heading>
      <div className="duo">
        <Glass className="card">
          <h3>Degrees</h3>
          <div className="job">
            <h4>{degree.title}</h4>
            <p className="at">
              <a href={degree.url}>{degree.school}</a>, {degree.dates}
            </p>
            <p className="cgpa">
              <strong>{degree.cgpa}</strong> CGPA
            </p>
            <Dots items={degree.points} />
          </div>
          <div className="job">
            <h4>{school.title}</h4>
            <p className="at">
              <a href={school.url}>{school.school}</a>, {school.dates}
            </p>
            <p>{school.text}</p>
          </div>
        </Glass>
        <Glass className="card">
          <h3>Certificates</h3>
          <ul className="certs">
            {certificates.map(([title, by, url]) => (
              <li key={title}>
                <a href={url}>
                  {title}
                  <span>{by}</span>
                </a>
              </li>
            ))}
          </ul>
        </Glass>
      </div>
      <Glass lens={false} className="wide">
        <h3>Coding profiles</h3>
        <Links items={codingProfiles} />
      </Glass>
    </section>
  );
}

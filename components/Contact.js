'use client';
import { useState } from 'react';
import { contact, email, linkedin, resumeUrl, socials } from '../data/profile';
import Glass from './Glass';
import { Button, Heading, Links } from './ui';

export default function Contact() {
  const [copyLabel, setCopyLabel] = useState('Copy email');

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyLabel('Copied');
    } catch {
      setCopyLabel('Select the address above');
    }
    setTimeout(() => setCopyLabel('Copy email'), 2200);
  }

  return (
    <section id="contact">
      <Glass className="talk">
        <div>
          <Heading kanji="連絡">Contact me</Heading>
          <p>{contact.text}</p>
          {email && (
            <a className="mail" href={`mailto:${email}`}>
              {email}
            </a>
          )}
          <div className="row">
            {email ? (
              <Glass as="button" type="button" lens={false} className="btn hot" onClick={copy}>
                {copyLabel}
              </Glass>
            ) : (
              <Button hot href={linkedin}>
                Message me on LinkedIn
              </Button>
            )}
            {resumeUrl && <Button href={resumeUrl}>See my resume</Button>}
          </div>
        </div>
        <div>
          <h3>Find me on</h3>
          <Links items={socials} />
          <h3 className="place">Based in</h3>
          <p>{contact.place}</p>
        </div>
      </Glass>
    </section>
  );
}

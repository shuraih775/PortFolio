import React from 'react';
import PageIntro from '../components/PageIntro';
import { education, experience } from '../data/experience';

export default function CareerPage() {
  return <div className="page-container section-wrap career-page">
    <PageIntro number="06" label="CAREER" title={<>Career<br /><em>progression.</em></>} description="Education and professional experience, arranged from most recent to earliest." />
    <section className="career-layout">
      <div className="career-heading">
        <div className="section-kicker">PROFESSIONAL JOURNEY</div>
        <h2>Where I’ve<br /><em>worked.</em></h2>
      </div>
      <div className="career-content">
        <div className="career-entries">
          {experience.map((entry) => <article className="career-entry" key={entry.company}>
            <div className="career-date">{entry.dateLabel}</div>
            <div className="career-detail">
              <h3>{entry.role}</h3>
              <div className="career-company">{entry.company}</div>
              <p>{entry.description}</p>
            </div>
          </article>)}
        </div>
        <section className="career-education">
          <div className="career-entry education-entry">
            <div className="career-date">EDUCATION</div>
            <div className="career-detail">
              {education.map((item) => <div className="education-item" key={item.institution}>
                <h3>{item.qualification}</h3>
                <div className="career-company">{item.institution}</div>
                <p>{item.dateLabel}</p>
              </div>)}
            </div>
          </div>
        </section>
      </div>
    </section>
  </div>;
}

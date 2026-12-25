import React from 'react';

export default function PageIntro({ number, label, title, description, aside }) {
  return <section className="page-intro">
    <div className="section-kicker">{number ? `${number} — ` : ''}{label}</div>
    <div className="page-intro-grid">
      <h1>{title}</h1>
      <div className="page-intro-copy">
        {description && <p>{description}</p>}
        {aside && <span className="page-intro-aside">{aside}</span>}
      </div>
    </div>
  </section>;
}

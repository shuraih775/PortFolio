import React from 'react';
import PageIntro from '../components/PageIntro';

export default function AboutPage() {
  return <div className="page-container section-wrap">
    <PageIntro number="05" label="ABOUT" title={<>About this<br /><em>site.</em></>} description="This portfolio is a place to collect engineering work, technical investigations, notes, and references. The longer personal introduction will be added as it takes shape." />
    <section className="about-placeholder">
      <div className="section-kicker">PROFILE</div>
      <p>The aim is to keep a useful record of what I build and what I learn, with enough technical detail to make the work understandable and revisitable.</p>
      <p className="muted-copy">A fuller introduction is intentionally left for a later update.</p>
    </section>
  </div>;
}

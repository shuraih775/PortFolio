import React from 'react';
import { Link, useParams } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import { getProjectBySlug } from '../data/projects';
import NotFoundPage from './NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  if (!project) return <NotFoundPage />;

  return <div className="page-container section-wrap detail-page">
    <Link className="back-link" to="/projects">← Back to projects</Link>
    <PageIntro label="PROJECT" title={project.title} description={project.summary}
      aside={[project.month, project.year].filter(Boolean).join(' ')} />
    <div className="detail-meta-grid">
      <div><div className="section-kicker">TECHNOLOGIES</div><div className="tags detail-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>
      <div><div className="section-kicker">SOURCE</div>{project.repository ? <a className="inline-link" href={project.repository} target="_blank" rel="noreferrer">View repository ↗</a> : <p className="muted-copy">No public repository link is listed.</p>}</div>
    </div>
    <section className="writeup-placeholder">
      <div className="section-kicker">ENGINEERING NOTES</div>
      <h2>Detailed write-up to follow.</h2>
      <p>This page is ready for the problem context, design decisions, implementation details, trade-offs, and results. No unverified claims have been filled in.</p>
    </section>
  </div>;
}

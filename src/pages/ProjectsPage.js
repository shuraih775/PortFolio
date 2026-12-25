import React from 'react';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import { getProjectYears, projects } from '../data/projects';

export default function ProjectsPage() {
  const years = getProjectYears();
  const byYear = (year) => projects
    .filter((project) => project.year === year)
    .sort((a, b) => (b.repositoryCreatedAt || '').localeCompare(a.repositoryCreatedAt || ''));

  const undated = projects.filter((project) => !project.year);

  return <div className="page-container section-wrap">
    <PageIntro number="01" label="PROJECT ARCHIVE"
      title={<>Projects &<br /><em>experiments.</em></>}
      description="A collection of projects and experiments, arranged by year. The work spans applications, backend systems, and lower-level software."
      aside="Newest first · Month/year labels use repository creation dates where available" />
    <div className="year-timeline">
      {years.map((year) => <section className="year-group" key={year}>
        <div className="year-label"><span>{year}</span><i /></div>
        <div className="year-projects">
          {byYear(year).map((project) => <article className="year-project" key={project.slug}>
            <div className="year-project-date">{project.month || '—'}</div>
            <div className="year-project-main">
              <h2><Link to={`/projects/${project.slug}`}>{project.title}</Link></h2>
              <p>{project.summary}</p>
              <div className="tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
            </div>
            <div className="year-project-links">
              <Link to={`/projects/${project.slug}`}>DETAILS ↗</Link>
              {project.repository && <a href={project.repository} target="_blank" rel="noreferrer">REPOSITORY ↗</a>}
            </div>
          </article>)}
        </div>
      </section>)}
      {undated.length > 0 && <section className="year-group undated-group">
        <div className="year-label"><span>UNDATED</span><i /></div>
        <div className="year-projects">
          {undated.map((project) => <article className="year-project" key={project.slug}>
            <div className="year-project-date">—</div>
            <div className="year-project-main">
              <h2><Link to={`/projects/${project.slug}`}>{project.title}</Link></h2>
              <p>{project.summary}</p>
              <div className="tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
            </div>
            <div className="year-project-links">
              <Link to={`/projects/${project.slug}`}>DETAILS ↗</Link>
              {project.repository && <a href={project.repository} target="_blank" rel="noreferrer">REPOSITORY ↗</a>}
            </div>
          </article>)}
        </div>
      </section>}
    </div>
  </div>;
}

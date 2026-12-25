import React from 'react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../data/projects';

export default function HomePage() {
  return <>
    <section className="hero section-wrap" id="home">
      <div className="eyebrow">
        <span className="status-dot" />
        <Link className="hero-role-link" to="/career">SYSTEMS SOFTWARE ENGINEER ↗</Link>
        <span className="eyebrow-rule" /> BENGALURU, INDIA
      </div>
      <h1 className="hero-name">Mohammed Shuraih<br /><em>Shaikh.</em></h1>
      <div className="hero-bottom">
        <p className="hero-copy">
          A place to document the software I build, the topics I study, and the questions I work through along the way.
        </p>
        <div className="hero-links">
          <Link to="/projects">Explore projects <span>↘</span></Link>
          <a href="https://github.com/shuraih775" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/mohammed-shuraih-shaikh/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>
      <div className="hero-diagram" aria-label="A schematic showing application, service, operating-system and hardware layers">
        <div className="diagram-label">A SYSTEMS VIEW</div>
        <div className="layer layer-app">APPLICATIONS <small>interfaces · workflows</small></div>
        <div className="layer layer-services">SERVICES <small>distributed systems · APIs</small></div>
        <div className="layer layer-os">OPERATING SYSTEM <small>processes · memory · networking</small></div>
        <div className="layer layer-hardware">HARDWARE <small>CPU · memory · devices</small></div>
        <div className="diagram-side">01 / 04</div>
      </div>
    </section>

    <section className="intro section-wrap">
      <div className="section-kicker">01 — ABOUT THIS SITE</div>
      <div>
        <h2>A place to keep track<br />of the work and learning.</h2>
        <p className="body-copy">
          Projects, technical notes, longer writing, and useful references will live here. Each has its own space, so the homepage can stay focused as the archive grows.
        </p>
        <Link className="inline-link" to="/about">A little more about me <span>↗</span></Link>
      </div>
    </section>

    <section className="work-section" id="work">
      <div className="section-wrap">
        <div className="section-heading">
          <div><div className="section-kicker">02 — SELECTED WORK</div><h2>Projects & experiments</h2></div>
          <Link className="view-all" to="/projects">VIEW ALL PROJECTS ↗</Link>
        </div>
        <div className="project-timeline">
          {featuredProjects.map((project, index) => <article className="project-row" key={project.slug}>
            <div className="project-index"><span>{String(index + 1).padStart(2, '0')}</span><i /></div>
            <div className="project-content">
              <div className="project-meta">{project.technologies.slice(0, 3).join(' · ')}</div>
              <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
              <p>{project.summary}</p>
              <div className="tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
            </div>
            <div className="project-action">
              {project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">REPOSITORY ↗</a> : <Link to={`/projects/${project.slug}`}>DETAILS ↗</Link>}
            </div>
          </article>)}
        </div>
        <div className="mobile-view-all"><Link className="view-all" to="/projects">VIEW ALL PROJECTS ↗</Link></div>
      </div>
    </section>

    <section className="content-previews section-wrap">
      <article className="content-preview">
        <div className="section-kicker">03 — NOTES</div>
        <h2>Working notes<br />and notebooks.</h2>
        <p>Technical material that can evolve as understanding improves.</p>
        <Link className="view-all" to="/notes">VIEW ALL NOTES ↗</Link>
      </article>
      <article className="content-preview">
        <div className="section-kicker">04 — BLOG</div>
        <h2>Longer explanations<br />and reflections.</h2>
        <p>Writing will be added when there is something useful to explain.</p>
        <Link className="view-all" to="/blog">VIEW ALL WRITING ↗</Link>
      </article>
    </section>

    <section className="library-preview section-wrap">
      <div><div className="section-kicker">05 — LIBRARY</div><h2>Books and references<br />worth keeping close.</h2></div>
      <Link className="view-all" to="/library">VIEW LIBRARY ↗</Link>
    </section>

    <section className="contact-section section-wrap" id="contact">
      <div className="section-kicker">06 — GET IN TOUCH</div>
      <h2>Have a good<br /><em>systems problem?</em></h2>
      <div className="contact-bottom">
        <p>For engineering conversations, collaboration, or opportunities.</p>
        <a className="email-link" href="mailto:shuraih15@gmail.com">shuraih15@gmail.com ↗</a>
      </div>
    </section>
  </>;
}

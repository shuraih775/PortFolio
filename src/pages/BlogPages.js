import React from 'react';
import { Link, useParams } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import ContentBlocks from '../components/ContentBlocks';
import { posts } from '../data/blog';
import NotFoundPage from './NotFoundPage';

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  return (
    <div className="page-container">
      {sorted.length ? (
        <div className="section-wrap">
          <PageIntro number="05" label="WRITING" title={<>Longer thoughts,<br /><em>when they're ready.</em></>} description="Explanations, engineering notes, and reflections on problems that deserve more than a short note." />
          <div className="post-list">
            {sorted.map((post) => (
              <article className="post-row" key={post.slug}>
                <div className="post-date">{post.date || 'DATE NOT SET'}</div>
                <div>
                  <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
                  <p>{post.summary}</p>
                  <div className="tags">{(post.tags || []).map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <Link className="row-arrow" to={`/blog/${post.slug}`}>↗</Link>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <section className="archive-empty-page section-wrap">
          <div className="section-kicker">05 — WRITING</div>
          <div className="archive-empty-grid">
            <h1>Longer thoughts,<br />when they're ready.</h1>
            <div className="archive-empty-panel">
              <span>WRITING IN PROGRESS</span>
              <p>No filler posts. Articles will be added when there is a useful problem, explanation, or lesson to share.</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export function BlogPostPage() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);
  if (!post) return <NotFoundPage />;
  return <article className="page-container section-wrap article-page">
    <Link className="back-link" to="/blog">← All writing</Link>
    <PageIntro label="ARTICLE" title={post.title} description={post.summary} aside={[post.date, post.readingTime].filter(Boolean).join(' · ')} />
    <div className="tags article-tags">{(post.tags || []).map((tag) => <span key={tag}>{tag}</span>)}</div>
    <ContentBlocks blocks={post.blocks || []} />
  </article>;
}

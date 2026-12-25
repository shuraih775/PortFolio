import React from 'react';
import { Link, useParams } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import ContentBlocks from '../components/ContentBlocks';
import { notebooks } from '../data/notes';
import NotFoundPage from './NotFoundPage';

export default function NotesPage() {
  return (
    <div className="page-container">
      {notebooks.length ? (
        <div className="section-wrap">
          <PageIntro number="04" label="FIELD NOTES" title={<>Notes from<br /><em>the learning process.</em></>} description="Technical notes, investigations, and reference material organised into notebooks." />
          <div className="collection-grid">
            {notebooks.map((book) => (
              <Link className="collection-card" to={`/notes/${book.slug}`} key={book.slug}>
                <span className="section-kicker">{book.category || 'NOTEBOOK'} · {(book.chapters || []).length} CHAPTERS</span>
                <h2>{book.title}</h2>
                <p>{book.description}</p>
                <span className="inline-link">Open notebook ↗</span>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <section className="archive-empty-page section-wrap">
          <div className="section-kicker">04 — FIELD NOTES</div>
          <div className="archive-empty-grid">
            <h1>Notes from<br />the learning process.</h1>
            <div className="archive-empty-panel">
              <span>NO ENTRIES YET</span>
              <p>Technical notes will live here as investigations turn into something worth documenting.</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export function NotebookPage() {
  const { notebookSlug } = useParams();
  const notebook = notebooks.find((item) => item.slug === notebookSlug);
  if (!notebook) return <NotFoundPage />;
  return <div className="page-container section-wrap">
    <Link className="back-link" to="/notes">← All notebooks</Link>
    <PageIntro label="NOTEBOOK" title={notebook.title} description={notebook.description} />
    <div className="chapter-list">{(notebook.chapters || []).map((chapter, index) => <Link to={`/notes/${notebook.slug}/${chapter.slug}`} className="chapter-row" key={chapter.slug}>
      <span>{String(index + 1).padStart(2, '0')}</span><strong>{chapter.title}</strong><span>↗</span>
    </Link>)}</div>
  </div>;
}

export function NoteChapterPage() {
  const { notebookSlug, chapterSlug } = useParams();
  const notebook = notebooks.find((item) => item.slug === notebookSlug);
  const chapter = notebook?.chapters?.find((item) => item.slug === chapterSlug);
  if (!notebook || !chapter) return <NotFoundPage />;
  return <article className="page-container section-wrap article-page">
    <Link className="back-link" to={`/notes/${notebook.slug}`}>← {notebook.title}</Link>
    <PageIntro label="NOTE" title={chapter.title} description={chapter.summary || notebook.description} />
    <ContentBlocks blocks={chapter.blocks || []} />
  </article>;
}

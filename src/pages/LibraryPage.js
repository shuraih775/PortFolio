import React from 'react';
import PageIntro from '../components/PageIntro';
import EmptyState from '../components/EmptyState';
import { books } from '../data/library';

export default function LibraryPage() {
  const categories = [...new Set(books.map((book) => book.category || 'Uncategorised'))];
  return <div className="page-container section-wrap">
    <PageIntro number="04" label="READING SHELF" title={<>The <em>library.</em></>} description="Books and references I return to, keep nearby, or want to work through." />
    {books.length ? <div className="library-sections">{categories.map((category) => <section className="library-category" key={category}>
      <div className="section-kicker">{category.toUpperCase()}</div>
      <div>{books.filter((book) => (book.category || 'Uncategorised') === category).map((book) => <article className="book-row" key={`${book.title}-${book.author}`}>
        <div><h2>{book.title}</h2><p>{book.author}</p></div><span>{book.status || 'ON THE SHELF'}</span>
      </article>)}</div>
    </section>)}</div> : <EmptyState label="READING LIST NOT ADDED" title="A library, without a made-up reading list.">
      <p>This page is ready for books, papers, and other references. Entries will be added as I decide what belongs here.</p>
    </EmptyState>}
  </div>;
}

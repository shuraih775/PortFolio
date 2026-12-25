import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <div className="not-found section-wrap">
    <div className="section-kicker">404 / NOT FOUND</div>
    <h1>This page isn’t here.</h1>
    <p>The address may have changed, or the content has not been published yet.</p>
    <Link className="inline-link" to="/">Return home ↗</Link>
  </div>;
}

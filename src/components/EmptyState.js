import React from 'react';

export default function EmptyState({ label = 'NOTHING HERE YET', title, children }) {
  return <div className="empty-state">
    <div className="section-kicker">{label}</div>
    {title && <h2>{title}</h2>}
    <div className="empty-state-body">{children}</div>
  </div>;
}

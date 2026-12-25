import React from 'react';

export default function ContentBlocks({ blocks = [] }) {
  return <div className="article-prose">
    {blocks.map((block, index) => {
      const key = `${block.type || 'paragraph'}-${index}`;
      if (block.type === 'heading') return <h2 key={key}>{block.text}</h2>;
      if (block.type === 'subheading') return <h3 key={key}>{block.text}</h3>;
      if (block.type === 'code') return <pre key={key}><code>{block.code}</code></pre>;
      if (block.type === 'quote') return <blockquote key={key}>{block.text}</blockquote>;
      if (block.type === 'list') {
        const Tag = block.ordered ? 'ol' : 'ul';
        return <Tag key={key}>{(block.items || []).map((item, i) => <li key={i}>{item}</li>)}</Tag>;
      }
      if (block.type === 'callout') return <aside className="article-callout" key={key}>{block.text}</aside>;
      if (block.type === 'image') return <figure key={key}><img src={block.src} alt={block.alt || ''} /><figcaption>{block.caption}</figcaption></figure>;
      return <p key={key}>{block.text}</p>;
    })}
  </div>;
}

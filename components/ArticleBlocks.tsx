import type { ArticleBlock, InlinePart } from '@/lib/types';
import { headingId } from '@/components/ArticleToc';

function Parts({ parts }: { parts: InlinePart[] }) {
  return <>{parts.map((part, index) => part.href
    ? <a key={index} href={part.href}>{part.text}</a>
    : <span key={index}>{part.text}</span>)}</>;
}

export default function ArticleBlocks({ blocks }: { blocks: ArticleBlock[] }) {
  return <>{blocks.map((block, index) => {
    if (block.type === 'h2') return <h2 key={index} id={headingId(block.text)}>{block.text}</h2>;
    if (block.type === 'h3') return <h3 key={index} id={headingId(block.text)}>{block.text}</h3>;
    if (block.type === 'p') return <p key={index}><Parts parts={block.parts} /></p>;
    if (block.type === 'ul') return <ul key={index}>{block.items.map((item, i) => <li key={i}><Parts parts={item} /></li>)}</ul>;
    if (block.type === 'table') return (
      <div className="article-table-wrap" key={index}>
        <table>
          <thead><tr>{block.headers.map((header, i) => <th key={i}>{header}</th>)}</tr></thead>
          <tbody>{block.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}><Parts parts={cell} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    );
    return (
      <div className="owner-sheet-banner article-banner-shell" data-article-banner key={index}>
        <div className="article-banner-panel">
          <span className="banner-eyebrow">{block.eyebrow}</span>
          <h3>{block.heading}</h3>
          <a id={block.id} className="owner-sheet-banner-button article-banner-cta article-cta-button" data-banner-cta href={block.href}>{block.cta}</a>
        </div>
      </div>
    );
  })}</>;
}

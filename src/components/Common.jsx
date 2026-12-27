import { Fragment } from 'react';
import { KalkaFlourish } from './art/Art';

/** Eyebrow + big title + gold flourish, used at the top of every section. */
export function SectionHead({ eyebrow, title, className = '' }) {
  return (
    <header className={`sec-head ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="sec-title">{title}</h2>
      <KalkaFlourish className="sec-flourish" />
    </header>
  );
}

/**
 * Splits text into word spans so it can be revealed word by word.
 * Words only: splitting Bengali by characters would break the conjuncts.
 */
export function SplitText({ as: Tag = 'p', text, className = '' }) {
  const words = text.trim().split(/\s+/);
  return (
    <Tag className={`split ${className}`}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w">
            <span>{w}</span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  );
}

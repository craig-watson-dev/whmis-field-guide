import React, {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {strategies, tags, type Tag} from '@site/src/data/guide';
import styles from './styles.module.css';

export default function StrategyLibrary(): ReactNode {
  const [active, setActive] = useState<Tag | null>(null);
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const shown = strategies.filter(
    (s) =>
      (active === null || s.tags.includes(active)) &&
      (q === '' || `${s.title} ${s.what} ${s.why}`.toLowerCase().includes(q)),
  );

  return (
    <section aria-label="Strategy library">
      <label className={styles.search}>
        <span>Search strategies</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a word, for example: safety"
        />
      </label>

      <div className={styles.filters} role="group" aria-label="Filter by topic">
        <button
          type="button"
          className={active === null ? 'button button--sm button--primary' : 'button button--sm button--outline button--primary'}
          aria-pressed={active === null}
          onClick={() => setActive(null)}>
          All
        </button>
        {(Object.keys(tags) as Tag[]).map((t) => (
          <button
            key={t}
            type="button"
            className={active === t ? 'button button--sm button--primary' : 'button button--sm button--outline button--primary'}
            aria-pressed={active === t}
            onClick={() => setActive(t)}>
            {tags[t]}
          </button>
        ))}
      </div>

      <p aria-live="polite" className={styles.count}>
        Showing {shown.length} of {strategies.length} strategies
      </p>

      <div className={styles.grid}>
        {shown.map((s) => (
          <article key={s.id} className={`card ${styles.card}`}>
            <div className="card__header">
              <h3>{s.title}</h3>
            </div>
            <div className="card__body">
              <p><strong>What to do:</strong> {s.what}</p>
              <p><strong>Why it works:</strong> {s.why}</p>
              <p className={styles.source}>Source: {s.source}</p>
              <div className={styles.tagRow}>
                {s.tags.map((t) => (
                  <span key={t} className="badge badge--secondary">{tags[t]}</span>
                ))}
              </div>
            </div>
            {s.to && (
              <div className="card__footer">
                <Link className="button button--sm button--secondary button--block" to={s.to}>
                  Read more
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

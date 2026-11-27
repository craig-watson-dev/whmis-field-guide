import React, {useLayoutEffect, useRef, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import {aiReview, type Decision} from '@site/src/data/guide';
import styles from './styles.module.css';

const badge: Record<Decision, string> = {
  Adopted: 'badge badge--success',
  Adapted: 'badge badge--warning',
  Rejected: 'badge badge--danger',
};

// The words shown on screen. The data keeps the English keys.
const label: Record<Decision | 'All', string> = {
  All: translate({id: 'aiReview.filter.all', message: 'All'}),
  Adopted: translate({id: 'aiReview.decision.adopted', message: 'Adopted'}),
  Adapted: translate({id: 'aiReview.decision.adapted', message: 'Adapted'}),
  Rejected: translate({id: 'aiReview.decision.rejected', message: 'Rejected'}),
};
const all: (Decision | 'All')[] = ['All', 'Adopted', 'Adapted', 'Rejected'];

/** How long the table takes to grow or shrink when the filter changes, in milliseconds. */
const SLIDE_MS = 500;

export default function AiReviewTable(): ReactNode {
  const [filter, setFilter] = useState<Decision | 'All'>('All');
  const slide = useRef<HTMLDivElement>(null);
  // The table's height just before the filter changed.
  const before = useRef<number | null>(null);

  function choose(d: Decision | 'All') {
    if (d === filter) {
      return;
    }
    before.current = slide.current?.offsetHeight ?? null;
    setFilter(d);
  }

  // After the rows change, glide from the old height to the new one.
  // People who have asked their device to reduce motion get the change at once.
  useLayoutEffect(() => {
    const box = slide.current;
    const from = before.current;
    before.current = null;
    if (!box || from === null) {
      return undefined;
    }
    const to = box.offsetHeight;
    if (from === to || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    box.style.overflow = 'hidden';
    box.style.height = `${from}px`;
    box.getBoundingClientRect(); // make the browser take in the starting height
    box.style.transition = `height ${SLIDE_MS}ms ease-in-out`;
    box.style.height = `${to}px`;
    const done = window.setTimeout(() => {
      box.style.transition = '';
      box.style.height = '';
      box.style.overflow = '';
    }, SLIDE_MS + 50);
    return () => {
      window.clearTimeout(done);
      box.style.transition = '';
      box.style.height = '';
      box.style.overflow = '';
    };
  }, [filter]);

  const rows = aiReview.filter((r) => filter === 'All' || r.decision === filter);
  const total = (d: Decision) => aiReview.filter((r) => r.decision === d).length;

  return (
    <div>
      <p className={styles.summary}>
        {translate(
          {
            id: 'aiReview.summary',
            message:
              '{count} recommendations: {adopted} adopted, {adapted} adapted, {rejected} rejected.',
          },
          {
            count: aiReview.length,
            adopted: total('Adopted'),
            adapted: total('Adapted'),
            rejected: total('Rejected'),
          },
        )}
      </p>
      <div
        className={styles.filters}
        role="group"
        aria-label={translate({id: 'aiReview.filter.label', message: 'Filter by decision'})}>
        {all.map((d) => (
          <button
            key={d}
            type="button"
            className={
              filter === d
                ? 'button button--sm button--primary'
                : 'button button--sm button--outline button--primary'
            }
            aria-pressed={filter === d}
            onClick={() => choose(d)}>
            {label[d]}
          </button>
        ))}
      </div>
      <div className={styles.slide} ref={slide}>
        <div
          className={styles.scroll}
          tabIndex={0}
          role="region"
          aria-label={translate({
            id: 'aiReview.table.label',
            message: 'AI recommendations and team decisions',
          })}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">
                  {translate({id: 'aiReview.col.recommendation', message: 'AI recommendation'})}
                </th>
                <th scope="col">
                  {translate({id: 'aiReview.col.decision', message: 'Our decision'})}
                </th>
                <th scope="col">{translate({id: 'aiReview.col.why', message: 'Why'})}</th>
                <th scope="col">{translate({id: 'aiReview.col.evidence', message: 'Evidence'})}</th>
              </tr>
            </thead>
            <tbody key={filter} className={styles.rows}>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.recommendation}</td>
                  <td>
                    <span className={badge[r.decision]}>{label[r.decision]}</span>
                  </td>
                  <td>{r.reason}</td>
                  <td>{r.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import React, {useState, type ReactNode} from 'react';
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

export default function AiReviewTable(): ReactNode {
  const [filter, setFilter] = useState<Decision | 'All'>('All');
  const rows = aiReview.filter((r) => filter === 'All' || r.decision === filter);
  const total = (d: Decision) => aiReview.filter((r) => r.decision === d).length;

  return (
    <section
      aria-label={translate({
        id: 'aiReview.table.label',
        message: 'AI recommendations and team decisions',
      })}>
      <p className={styles.summary}>
        {translate(
          {
            id: 'aiReview.summary',
            message: '{count} recommendations: {adopted} adopted, {adapted} adapted, {rejected} rejected.',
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
            className={filter === d ? 'button button--sm button--primary' : 'button button--sm button--outline button--primary'}
            aria-pressed={filter === d}
            onClick={() => setFilter(d)}>
            {label[d]}
          </button>
        ))}
      </div>
      <table tabIndex={0}>
        <thead>
          <tr>
            <th scope="col">{translate({id: 'aiReview.col.recommendation', message: 'AI recommendation'})}</th>
            <th scope="col">{translate({id: 'aiReview.col.decision', message: 'Our decision'})}</th>
            <th scope="col">{translate({id: 'aiReview.col.why', message: 'Why'})}</th>
            <th scope="col">{translate({id: 'aiReview.col.evidence', message: 'Evidence'})}</th>
          </tr>
        </thead>
        <tbody>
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
    </section>
  );
}

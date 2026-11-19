import React, {useState, type ReactNode} from 'react';
import {aiReview, type Decision} from '@site/src/data/guide';
import styles from './styles.module.css';

const badge: Record<Decision, string> = {
  Adopted: 'badge badge--success',
  Adapted: 'badge badge--warning',
  Rejected: 'badge badge--danger',
};
const all: (Decision | 'All')[] = ['All', 'Adopted', 'Adapted', 'Rejected'];

export default function AiReviewTable(): ReactNode {
  const [filter, setFilter] = useState<Decision | 'All'>('All');
  const rows = aiReview.filter((r) => filter === 'All' || r.decision === filter);
  const total = (d: Decision) => aiReview.filter((r) => r.decision === d).length;

  return (
    <section aria-label="AI recommendations and team decisions">
      <p className={styles.summary}>
        {aiReview.length} recommendations: {total('Adopted')} adopted, {total('Adapted')} adapted,{' '}
        {total('Rejected')} rejected.
      </p>
      <div className={styles.filters} role="group" aria-label="Filter by decision">
        {all.map((d) => (
          <button
            key={d}
            type="button"
            className={filter === d ? 'button button--sm button--primary' : 'button button--sm button--outline button--primary'}
            aria-pressed={filter === d}
            onClick={() => setFilter(d)}>
            {d}
          </button>
        ))}
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">AI recommendation</th>
            <th scope="col">Our decision</th>
            <th scope="col">Why</th>
            <th scope="col">Evidence</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.recommendation}</td>
              <td><span className={badge[r.decision]}>{r.decision}</span></td>
              <td>{r.reason}</td>
              <td>{r.evidence}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

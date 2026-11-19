import React, {useState, type ReactNode} from 'react';
import {checklists} from '@site/src/data/guide';
import styles from './styles.module.css';

/** Usage in a page: <Checklist id="before" /> */
export default function Checklist({id}: {id: string}): ReactNode {
  const data = checklists.find((c) => c.id === id);
  const [checked, setChecked] = useState<boolean[]>(
    () => (data ? data.items.map(() => false) : []),
  );
  if (!data) return <p>No checklist found with id "{id}".</p>;

  const count = checked.filter(Boolean).length;

  return (
    <section className={styles.checklist} aria-label={data.title}>
      <div className={styles.head}>
        <h3>{data.title}</h3>
        <span className={styles.progress} aria-live="polite">
          {count} of {data.items.length} done
        </span>
      </div>
      <p>{data.intro}</p>
      <ul className={styles.items}>
        {data.items.map((item, i) => (
          <li key={i}>
            <label>
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() =>
                  setChecked((prev) => prev.map((c, j) => (j === i ? !c : c)))
                }
              />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <button type="button" className="button button--sm button--primary" onClick={() => window.print()}>
          Print this page
        </button>
        <button type="button" className="button button--sm button--link" onClick={() => setChecked(data.items.map(() => false))}>
          Clear ticks
        </button>
      </div>
    </section>
  );
}

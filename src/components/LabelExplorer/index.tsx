import React, {useState, type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {translate} from '@docusaurus/Translate';
import {labelParts, sampleLabel} from '@site/src/data/labelParts';
import styles from './styles.module.css';

/**
 * A sample supplier label beside a list of its parts. Selecting a part on the
 * label marks the matching entry in the list. Everything stays visible, so
 * the page reads and prints the same with or without selecting anything.
 *
 * The wording comes from src/data/labelParts.ts.
 * Usage in a page: <LabelExplorer />
 */
export default function LabelExplorer(): ReactNode {
  const [selected, setSelected] = useState<string | null>(null);
  const flame = useBaseUrl('/img/pictograms/flame.png');

  const t = {
    sampleTitle: translate({id: 'labels.sample.title', message: 'Sample supplier label'}),
    partsTitle: translate({id: 'labels.parts.title', message: 'The parts of the label'}),
    hint: translate({
      id: 'labels.hint',
      message: 'Select a part of the label to find it in the list.',
    }),
    notOnSample: translate({id: 'labels.notOnSample', message: 'Not shown on this sample'}),
  };

  const numberOf = (id: string) => labelParts.findIndex((p) => p.id === id) + 1;
  const nameOf = (id: string) => labelParts.find((p) => p.id === id)?.name ?? '';
  const current = selected ? nameOf(selected) : '';

  /** One selectable part of the sample label. "pdf-keep" stops the whole-guide PDF tool from removing it. */
  const part = (id: string, content: ReactNode, extraClass = '') => (
    <button
      type="button"
      className={`${styles.part} pdf-keep ${extraClass} ${selected === id ? styles.partOn : ''}`}
      aria-pressed={selected === id}
      aria-label={`${numberOf(id)}. ${nameOf(id)}`}
      onClick={() => setSelected(selected === id ? null : id)}>
      <span className={styles.badge} aria-hidden="true">
        {numberOf(id)}
      </span>
      {content}
    </button>
  );

  return (
    <div className={`${styles.wrap} handout`}>
      <section className={styles.sampleCol} aria-label={t.sampleTitle}>
        <p className={`${styles.hint} print-hide`}>{t.hint}</p>
        <div className={styles.label}>
          <p className={styles.notReal}>{sampleLabel.notReal}</p>
          {part('product', <span className={styles.product}>{sampleLabel.product}</span>)}
          <div className={styles.row}>
            {part(
              'pictogram',
              <img src={flame} alt={sampleLabel.pictogramAlt} width="84" height="84" />,
              styles.pictogram,
            )}
            <div className={styles.stack}>
              {part('signal', <span className={styles.signal}>{sampleLabel.signal}</span>)}
              {part('hazard', <span>{sampleLabel.hazard}</span>)}
            </div>
          </div>
          {part('precaution', <span>{sampleLabel.precaution}</span>)}
          {part('supplier', <span className={styles.small}>{sampleLabel.supplier}</span>)}
        </div>
      </section>

      <section className={styles.listCol} aria-label={t.partsTitle}>
        <p className={styles.listTitle}>{t.partsTitle}</p>
        <ol className={styles.list}>
          {labelParts.map((p) => (
            <li key={p.id} className={selected === p.id ? styles.itemOn : undefined}>
              <strong>{p.name}</strong>
              {!p.onSample && <span className={styles.note}> ({t.notOnSample})</span>}
              <br />
              {p.about}
            </li>
          ))}
        </ol>
        <p className={styles.srOnly} role="status">
          {current &&
            translate({id: 'labels.selected', message: 'Selected: {name}'}, {name: current})}
        </p>
      </section>
    </div>
  );
}

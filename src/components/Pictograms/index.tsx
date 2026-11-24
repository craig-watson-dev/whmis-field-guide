import React, {type ReactNode} from 'react';
import Translate from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {pictograms} from '@site/src/data/pictograms';
import styles from './styles.module.css';

/** Usage in a page: <Pictograms /> */
export default function Pictograms(): ReactNode {
  const base = useBaseUrl('/img/pictograms/');
  return (
    <div className={styles.grid} role="list">
      {pictograms.map((p) => (
        <div key={p.id} className={styles.card} role="listitem">
          <img src={`${base}${p.id}.png`} alt="" width="96" height="96" className={styles.image} />
          <div>
            <h3 className={styles.name}>{p.name}</h3>
            <p className={styles.meaning}>{p.meaning}</p>
            <p className={styles.classes}>
              <strong>
                <Translate id="pictograms.usedFor">Used for:</Translate>
              </strong>{' '}
              {p.classes}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

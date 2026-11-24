import React, {useRef, useState, type ReactNode} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {pictograms, type Pictogram} from '@site/src/data/pictograms';
import styles from './styles.module.css';

function Details({p, src}: {p: Pictogram; src: string}): ReactNode {
  return (
    <>
      <img src={src} alt="" width="120" height="120" className={styles.bigImage} />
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
    </>
  );
}

/**
 * All pictograms as a compact grid. Selecting one slides open a panel with
 * its meaning. Printing shows every pictogram with its details.
 * Usage in a page: <Pictograms />
 */
export default function Pictograms(): ReactNode {
  const base = useBaseUrl('/img/pictograms/');
  const [openId, setOpenId] = useState<string | null>(null);
  // The last one shown stays in the panel while it slides shut.
  const [shown, setShown] = useState<Pictogram | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  function toggle(p: Pictogram) {
    if (openId === p.id) {
      setOpenId(null);
      return;
    }
    setShown(p);
    setOpenId(p.id);
    // On a small screen the panel can open below the visible area.
    window.setTimeout(() => {
      const box = panel.current?.getBoundingClientRect();
      if (box && box.bottom > window.innerHeight) {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        panel.current?.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'nearest'});
      }
    }, 320);
  }

  return (
    <div className={styles.wrap}>
      <p className={styles.hint}>
        <Translate id="pictograms.hint">Select a pictogram to see what it means.</Translate>
      </p>

      <div className={styles.grid} role="list">
        {pictograms.map((p) => (
          <div key={p.id} role="listitem">
            <button
              type="button"
              className={`${styles.tile} ${openId === p.id ? styles.tileActive : ''}`}
              aria-expanded={openId === p.id}
              aria-controls="pictogram-details"
              onClick={() => toggle(p)}>
              <img src={`${base}${p.id}.png`} alt="" width="72" height="72" className={styles.image} />
              <span className={styles.tileName}>{p.name}</span>
            </button>
          </div>
        ))}
      </div>

      <div
        id="pictogram-details"
        ref={panel}
        className={`${styles.panel} ${openId ? styles.panelOpen : ''}`}
        aria-live="polite">
        <div className={styles.panelInner}>
          {shown && (
            <div className={styles.detail}>
              <Details p={shown} src={`${base}${shown.id}.png`} />
              <button
                type="button"
                className={styles.close}
                aria-label={translate({id: 'pictograms.close', message: 'Close'})}
                onClick={() => setOpenId(null)}>
                ×
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Printed pages list every pictogram with its details. */}
      <div className={styles.printList}>
        {pictograms.map((p) => (
          <div key={p.id} className={styles.printCard}>
            <Details p={p} src={`${base}${p.id}.png`} />
          </div>
        ))}
      </div>
    </div>
  );
}

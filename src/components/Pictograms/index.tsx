import React, {useRef, useState, type CSSProperties, type ReactNode} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {pictograms, type Pictogram} from '@site/src/data/pictograms';
import styles from './styles.module.css';

// Only the printed list uses real h3 headings. On screen the name is marked as a
// heading for screen readers, so the whole-guide PDF lists each pictogram once.
function Details({p, src, printed}: {p: Pictogram; src: string; printed?: boolean}): ReactNode {
  return (
    <>
      <img src={src} alt="" width="120" height="120" className={styles.bigImage} />
      <div>
        {printed ? (
          <h3 className={styles.name}>{p.name}</h3>
        ) : (
          <p className={styles.name} role="heading" aria-level={3}>
            {p.name}
          </p>
        )}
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
 * All pictograms as a compact grid. Selecting one opens a panel directly
 * under that tile's row, with a pointer up to the tile.
 * Printing shows every pictogram with its details.
 * Usage in a page: <Pictograms />
 */
export default function Pictograms(): ReactNode {
  const base = useBaseUrl('/img/pictograms/');
  const grid = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  // The last one shown stays in the panel while it slides shut.
  const [shown, setShown] = useState<Pictogram | null>(null);
  // Where the panel sits: after which tile, and where its pointer goes.
  const [place, setPlace] = useState({after: pictograms.length - 1, pointer: 50});

  function toggle(p: Pictogram, index: number, tile: HTMLElement) {
    if (openId === p.id) {
      setOpenId(null);
      return;
    }
    const box = grid.current;
    if (box) {
      const columns = getComputedStyle(box).gridTemplateColumns.split(' ').length;
      const lastInRow = Math.min(pictograms.length - 1, (Math.floor(index / columns) + 1) * columns - 1);
      const g = box.getBoundingClientRect();
      const t = tile.getBoundingClientRect();
      setPlace({after: lastInRow, pointer: ((t.left + t.width / 2 - g.left) / g.width) * 100});
    }
    setShown(p);
    setOpenId(p.id);
    // If the panel opens below the visible area, bring it into view.
    window.setTimeout(() => {
      const r = panel.current?.getBoundingClientRect();
      if (r && r.bottom > window.innerHeight) {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        panel.current?.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'nearest'});
      }
    }, 360);
  }

  return (
    <div className={styles.wrap}>
      <p className={styles.hint}>
        <Translate id="pictograms.hint">Select a pictogram to see what it means.</Translate>
      </p>

      <div className={styles.grid} ref={grid}>
        {pictograms.map((p, i) => (
          <button
            key={p.id}
            type="button"
            style={{order: i * 2}}
            className={`${styles.tile} ${openId === p.id ? styles.tileActive : ''}`}
            aria-expanded={openId === p.id}
            aria-controls="pictogram-details"
            onClick={(e) => toggle(p, i, e.currentTarget)}>
            <img src={`${base}${p.id}.png`} alt="" width="88" height="88" className={styles.image} />
            <span className={styles.tileName}>{p.name}</span>
          </button>
        ))}

        <div
          id="pictogram-details"
          ref={panel}
          style={{order: place.after * 2 + 1, '--pointer': `${place.pointer}%`} as CSSProperties}
          className={`${styles.panel} ${openId ? styles.panelOpen : ''}`}
          aria-live="polite">
          <div className={styles.panelInner}>
            {/* Every pictogram's details share one space, so the panel is always
                as tall as the longest one and the page does not jump. */}
            <div className={styles.frame}>
              <div className={styles.stack}>
                {pictograms.map((p) => (
                  <div
                    key={p.id}
                    className={`${styles.detail} ${shown?.id === p.id ? styles.detailOn : ''}`}
                    aria-hidden={shown?.id !== p.id}>
                    <Details p={p} src={`${base}${p.id}.png`} />
                  </div>
                ))}
              </div>
              <button
                type="button"
                className={styles.close}
                aria-label={translate({id: 'pictograms.close', message: 'Close'})}
                onClick={() => setOpenId(null)}>
                ×
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Printed pages list every pictogram with its details. */}
      <div className={styles.printList}>
        {pictograms.map((p) => (
          <div key={p.id} className={styles.printCard}>
            <Details p={p} src={`${base}${p.id}.png`} printed />
          </div>
        ))}
      </div>
    </div>
  );
}

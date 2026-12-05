import React, {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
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

/** Keep in step with --pg-speed in styles.module.css (0.8s), plus a small margin. */
const OPEN_MS = 550;

type Place = {
  /** The panel sits after this tile in the grid. */
  after: number;
  /** Where the pointer sits across the panel, as a percentage. */
  pointer: number;
  /** true = the pointer is on the bottom border, aimed at a tile below the panel. */
  down: boolean;
};

/**
 * All pictograms as a compact grid. Selecting one opens a details panel.
 *
 * Two rows of tiles (wide screens): the panel always sits between the rows, so
 * choosing another pictogram only changes what is inside it. Its pointer aims
 * up at a top-row tile or down at a bottom-row tile.
 * More rows (narrow screens): the panel opens under the chosen tile's row.
 *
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
  const [place, setPlace] = useState<Place>({
    after: pictograms.length - 1,
    pointer: 50,
    down: false,
  });

  /** Works out where the panel and its pointer go for the tile at this position. */
  function placeFor(index: number): Place | null {
    const box = grid.current;
    const tile = box?.querySelectorAll<HTMLElement>('button[data-tile]')[index];
    if (!box || !tile) {
      return null;
    }
    const last = pictograms.length - 1;
    const columns = getComputedStyle(box).gridTemplateColumns.split(' ').length;
    const row = Math.floor(index / columns);
    const twoRows = Math.ceil(pictograms.length / columns) === 2;
    const g = box.getBoundingClientRect();
    const t = tile.getBoundingClientRect();
    return {
      after: twoRows ? columns - 1 : Math.min(last, (row + 1) * columns - 1),
      pointer: ((t.left + t.width / 2 - g.left) / g.width) * 100,
      down: twoRows && row === 1,
    };
  }

  function toggle(p: Pictogram, index: number) {
    if (openId === p.id) {
      setOpenId(null);
      return;
    }
    const wasClosed = openId === null;
    const next = placeFor(index);
    if (next) {
      setPlace(next);
    }
    setShown(p);
    setOpenId(p.id);
    if (!wasClosed) {
      return;
    }
    // If the panel opened below the visible area, bring it into view.
    window.setTimeout(() => {
      const r = panel.current?.getBoundingClientRect();
      if (r && r.bottom > window.innerHeight) {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        panel.current?.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'nearest'});
      }
    }, OPEN_MS);
  }

  // The number of columns can change when the window is resized.
  useEffect(() => {
    if (openId === null) {
      return undefined;
    }
    const onResize = () => {
      const next = placeFor(pictograms.findIndex((p) => p.id === openId));
      if (next) {
        setPlace(next);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [openId]);

  return (
    <div className={`${styles.wrap} handout`}>
      <p className={styles.hint}>
        <Translate id="pictograms.hint">Select a pictogram to see what it means.</Translate>
      </p>

      <div className={styles.grid} ref={grid}>
        {pictograms.map((p, i) => (
          <button
            key={p.id}
            type="button"
            data-tile
            style={{order: i * 2}}
            className={`${styles.tile} ${openId === p.id ? styles.tileActive : ''}`}
            aria-expanded={openId === p.id}
            aria-controls="pictogram-details"
            onClick={() => toggle(p, i)}>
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
            <div className={`${styles.frame} ${place.down ? styles.frameDown : ''}`}>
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

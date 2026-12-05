import React, {useLayoutEffect, useRef, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import {sdsSections} from '@site/src/data/sdsSections';
import styles from './styles.module.css';

/**
 * The 16 sections of a safety data sheet as a table. The sections a worker
 * turns to in an emergency are tagged, and a filter can show only those.
 * Printed pages always show all 16. Changing the filter glides the table to its new height.
 *
 * The wording comes from src/data/sdsSections.ts.
 * Usage in a page: <SdsSections />
 */
/** How long the table takes to grow or shrink when the filter changes, in milliseconds. */
const SLIDE_MS = 500;

export default function SdsSections(): ReactNode {
  const [onlyEmergency, setOnlyEmergency] = useState(false);
  const slide = useRef<HTMLDivElement>(null);
  // The table's height just before the filter changed.
  const before = useRef<number | null>(null);

  function choose(only: boolean) {
    if (only === onlyEmergency) {
      return;
    }
    before.current = slide.current?.offsetHeight ?? null;
    setOnlyEmergency(only);
  }

  // The rows change at once. The space they took then glides to its new height,
  // so the page below slides up or down instead of jumping.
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
    const reset = () => {
      box.style.transition = '';
      box.style.height = '';
      box.style.overflow = '';
    };
    const done = window.setTimeout(reset, SLIDE_MS + 50);
    return () => {
      window.clearTimeout(done);
      reset();
    };
  }, [onlyEmergency]);

  const t = {
    caption: translate({id: 'sds.caption', message: 'The 16 sections of a safety data sheet'}),
    number: translate({id: 'sds.col.number', message: 'Section'}),
    heading: translate({id: 'sds.col.heading', message: 'Heading'}),
    about: translate({id: 'sds.col.about', message: 'What it tells you'}),
    emergency: translate({id: 'sds.emergency', message: 'For emergencies'}),
    show: translate({id: 'sds.show.label', message: 'Show'}),
    all: translate({id: 'sds.show.all', message: 'All 16 sections'}),
    only: translate({id: 'sds.show.emergency', message: 'Emergency sections only'}),
  };

  return (
    <div className={`${styles.wrap} handout`}>
      <div className={`${styles.filters} print-hide`} role="group" aria-label={t.show}>
        <button
          type="button"
          className={`${styles.filter} ${onlyEmergency ? '' : styles.filterOn}`}
          aria-pressed={!onlyEmergency}
          onClick={() => choose(false)}>
          {t.all}
        </button>
        <button
          type="button"
          className={`${styles.filter} ${onlyEmergency ? styles.filterOn : ''}`}
          aria-pressed={onlyEmergency}
          onClick={() => choose(true)}>
          {t.only}
        </button>
      </div>

      <div ref={slide}>
        <div className={styles.scroll} tabIndex={0} role="region" aria-label={t.caption}>
          <table className={styles.table}>
            <caption className={styles.srOnly}>{t.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{t.number}</th>
                <th scope="col">{t.heading}</th>
                <th scope="col">{t.about}</th>
              </tr>
            </thead>
            <tbody>
              {sdsSections.map((s) => (
                <tr
                  key={s.number}
                  className={`${s.emergency ? styles.emergencyRow : ''} ${
                    onlyEmergency && !s.emergency ? styles.hiddenRow : ''
                  }`}>
                  <td className={styles.num}>{s.number}</td>
                  <th scope="row">
                    {s.heading}
                    {s.emergency && <span className={styles.tag}>{t.emergency}</span>}
                  </th>
                  <td>{s.about}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

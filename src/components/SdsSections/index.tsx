import React, {useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import {sdsSections} from '@site/src/data/sdsSections';
import styles from './styles.module.css';

/**
 * The 16 sections of a safety data sheet as a table. The sections a worker
 * turns to in an emergency are tagged, and a filter can show only those.
 * Printed pages always show all 16.
 *
 * The wording comes from src/data/sdsSections.ts.
 * Usage in a page: <SdsSections />
 */
export default function SdsSections(): ReactNode {
  const [onlyEmergency, setOnlyEmergency] = useState(false);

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
    <div className={styles.wrap}>
      <div className={`${styles.filters} print-hide`} role="group" aria-label={t.show}>
        <button
          type="button"
          className={`${styles.filter} ${onlyEmergency ? '' : styles.filterOn}`}
          aria-pressed={!onlyEmergency}
          onClick={() => setOnlyEmergency(false)}>
          {t.all}
        </button>
        <button
          type="button"
          className={`${styles.filter} ${onlyEmergency ? styles.filterOn : ''}`}
          aria-pressed={onlyEmergency}
          onClick={() => setOnlyEmergency(true)}>
          {t.only}
        </button>
      </div>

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
  );
}

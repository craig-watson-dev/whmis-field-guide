import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/**
 * A blank certificate the safety officer fills in on screen and prints.
 * Nothing typed here is saved or sent anywhere.
 * Usage in a page: <Certificate />
 */
export default function Certificate(): ReactNode {
  const t = {
    title: translate({id: 'certificate.title', message: 'Certificate of Training'}),
    awarded: translate({id: 'certificate.awarded', message: 'This certificate is awarded to'}),
    worker: translate({id: 'certificate.worker', message: 'Worker name'}),
    reason: translate({
      id: 'certificate.reason',
      message: 'for showing on site that they can apply the',
    }),
    course: translate({
      id: 'certificate.course',
      message: 'Workplace Hazardous Materials Information System (WHMIS)',
    }),
    tasks: translate({id: 'certificate.tasks', message: 'Tasks observed'}),
    tasksHint: translate({
      id: 'certificate.tasksHint',
      message: 'For example: read a supplier label, found first aid steps on the safety data sheet, chose the right PPE.',
    }),
    date: translate({id: 'certificate.date', message: 'Date'}),
    company: translate({id: 'certificate.company', message: 'Company and site'}),
    assessor: translate({id: 'certificate.assessor', message: 'Assessed by'}),
    signature: translate({id: 'certificate.signature', message: 'Signature'}),
    note: translate({
      id: 'certificate.note',
      message:
        'Issued by the employer named above as a record of workplace training. It is not issued or endorsed by a government body.',
    }),
  };

  return (
    <section className={`${styles.sheet} certificate-sheet`} aria-label={t.title}>
      <div className={styles.inner}>
        <p className={styles.title}>{t.title}</p>
        <p className={styles.small}>{t.awarded}</p>
        <input className={styles.name} type="text" aria-label={t.worker} placeholder={t.worker} />
        <p className={styles.small}>{t.reason}</p>
        <p className={styles.course}>{t.course}</p>

        <label className={styles.tasks}>
          <span className={styles.label}>{t.tasks}</span>
          <textarea rows={3} placeholder={t.tasksHint} />
        </label>

        <div className={styles.row}>
          <label>
            <input type="text" />
            <span className={styles.label}>{t.date}</span>
          </label>
          <label>
            <input type="text" />
            <span className={styles.label}>{t.company}</span>
          </label>
          <label>
            <input type="text" />
            <span className={styles.label}>{t.assessor}</span>
          </label>
          <div>
            <span className={styles.line} />
            <span className={styles.label}>{t.signature}</span>
          </div>
        </div>

        <p className={styles.note}>{t.note}</p>
      </div>
    </section>
  );
}

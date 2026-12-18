import React, {useId, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {memoryWord, observationSteps} from '@site/src/data/observation';
import styles from './styles.module.css';

/**
 * A record the safety officer fills in while watching one worker handle a
 * real product. One row per step, with three scores and a note, and a line
 * for the corrective action at the end.
 * Nothing entered here is saved or sent anywhere. It is made to be printed.
 *
 * The steps come from src/data/observation.ts.
 * Usage in a page: <ObservationRecord />
 */

// The same three levels as "Plan the learning" and the Pick your proof toolbox.
type Outcome = 'meets' | 'coach' | 'retrain';
const OUTCOMES: Outcome[] = ['meets', 'coach', 'retrain'];

export default function ObservationRecord(): ReactNode {
  const formId = useId();
  const base = useBaseUrl('/');
  const [marks, setMarks] = useState<Record<string, Outcome>>({});
  const [date, setDate] = useState('');
  const [recheck, setRecheck] = useState('');

  const t = {
    title: translate({
      id: 'observation.title',
      message: 'WHMIS observation record',
    }),
    worker: translate({id: 'observation.worker', message: 'Worker'}),
    date: translate({id: 'observation.date', message: 'Date'}),
    product: translate({
      id: 'observation.product',
      message: 'Product or task observed',
    }),
    observer: translate({id: 'observation.observer', message: 'Observed by'}),
    step: translate({id: 'observation.step', message: 'Step'}),
    look: translate({id: 'observation.look', message: 'Look for:'}),
    notes: translate({id: 'observation.notes', message: 'Notes'}),
    outcome: {
      meets: translate({id: 'observation.outcome.meets', message: 'Meets'}),
      coach: translate({id: 'observation.outcome.coach', message: 'Coach'}),
      retrain: translate({id: 'observation.outcome.retrain', message: 'Retrain'}),
    } satisfies Record<Outcome, string>,
    notMarked: translate({
      id: 'observation.notMarked',
      message: 'Steps left to mark',
    }),
    legend: translate({
      id: 'observation.legend',
      message: 'Score each step: Meets, Coach (fix it on the spot) or Retrain (re-check by a set date).',
    }),
    stop: translate({
      id: 'observation.stop',
      message: 'If the work is unsafe, stop it first and score after.',
    }),    
    action: translate({id: 'observation.action', message: 'Corrective action'}),
    recheck: translate({id: 'observation.recheck', message: 'Re-check by'}),
    tally: translate({id: 'observation.tally', message: 'Tally'}),
    clear: translate({id: 'observation.clear', message: 'Clear the form'}),
    observerSign: translate({
      id: 'observation.observerSign',
      message: 'Observer signature',
    }),
    workerSign: translate({
      id: 'observation.workerSign',
      message: 'Worker signature',
    }),
    note: translate({
      id: 'observation.note',
      message:
        'A record of one observation on site, kept by the employer. It is not issued or endorsed by a government body.',
    }),
    privacy: translate({
      id: 'observation.privacy',
      message: 'This site does not keep or send anything you enter.',
    }),
  };

  /* "Label: value". French puts a space before the colon, so the pattern is translated too. */
  const pair = (label: string, value: number | string) =>
    translate({id: 'observation.pair', message: '{label}: {value}'}, {label, value}).trim();

  const count = (o: Outcome) => observationSteps.filter((s) => marks[s.id] === o).length;
  const unmarked = observationSteps.filter((s) => !marks[s.id]).length;

  return (
    <form
      className={`${styles.sheet} observation-sheet`}
      aria-label={t.title}
      onSubmit={(e) => e.preventDefault()}
      onReset={() => {
        setMarks({});
        setDate('');
        setRecheck('');
      }}>
      <h2 className={styles.title}>
        {t.title}
        {memoryWord && <span className={styles.word}>{memoryWord}</span>}
      </h2>

      <div className={styles.fields}>
        <label>
          <span className={styles.label}>{t.worker}</span>
          <input type="text" />
        </label>
        <label>
          <span className={styles.label}>{t.date}</span>
          {/* The browser's own date picker. An empty date prints as a blank line. */}
          <input
            type="date"
            className={date ? undefined : styles.dateEmpty}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label>
          <span className={styles.label}>{t.product}</span>
          <input type="text" />
        </label>
        <label>
          <span className={styles.label}>{t.observer}</span>
          <input type="text" />
        </label>
      </div>

      <p className={styles.legend}>{t.legend}</p>

      <p className={styles.legend}>
        <strong>{t.stop}</strong>
      </p>

      <ol className={styles.steps}>
        {observationSteps.map((s, i) => (
          <li key={s.id}>
            <div className={`${styles.stepBox} ${s.image ? styles.withImage : ''}`}>
              <p className={styles.stepName} id={`${formId}-${s.id}-name`}>
                {s.letter && !s.image && (
                  <span className={styles.letter} aria-hidden="true">
                    {s.letter}
                  </span>
                )}
                <span className={styles.number}>
                  {t.step} {i + 1}
                </span>{' '}
                <strong>{s.name}</strong>
              </p>
              <p className={styles.look}>
                <strong>{t.look}</strong> {s.look}
              </p>
              <div className={styles.answer}>
                {/* A real fieldset groups the three choices. Its legend is hidden from view,
                    because the step's name is already shown above. */}
                <fieldset className={styles.outcomes}>
                  <legend className={styles.hidden}>
                    {t.step} {i + 1}: {s.name}
                  </legend>
                  {OUTCOMES.map((o) => (
                    <label key={o} className={styles.choice}>
                      <input
                        type="radio"
                        name={`${formId}-${s.id}`}
                        value={o}
                        checked={marks[s.id] === o}
                        onChange={() => setMarks((m) => ({...m, [s.id]: o}))}
                      />
                      <span>{t.outcome[o]}</span>
                    </label>
                  ))}
                </fieldset>
                <label className={styles.notes}>
                  <span className={styles.label}>{t.notes}</span>
                  <input type="text" aria-label={`${t.notes}: ${t.step} ${i + 1}`} />
                </label>
              </div>
              {/* Decoration only: the step's name beside it says what it is.
                  The step's letter sits on the corner of its drawing. */}
              {s.image && (
                <span className={styles.figure} aria-hidden="true">
                  <img className={styles.stepImage} src={base + s.image.replace(/^\//, '')} alt="" width="104" height="104" />
                  {s.letter && <span className={`${styles.letter} ${styles.onImage}`}>{s.letter}</span>}
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>

      <p className={styles.tally} role="status">
        <span>
          <strong>{pair(t.tally, '')}</strong>{' '}
          {OUTCOMES.map((o) => pair(t.outcome[o], count(o))).join(' · ')}
        </span>
        <span className={styles.left}>{pair(t.notMarked, unmarked)}</span>
      </p>

      <div className={styles.action}>
        <label>
          <span className={styles.label}>{t.action}</span>
          <input type="text" />
        </label>
        <label>
          <span className={styles.label}>{t.recheck}</span>
          <input
            type="date"
            className={recheck ? undefined : styles.dateEmpty}
            value={recheck}
            onChange={(e) => setRecheck(e.target.value)}
          />
        </label>
      </div>

      <div className={styles.signatures}>
        <div>
          <span className={styles.line} />
          <span className={styles.label}>{t.observerSign}</span>
        </div>
        <div>
          <span className={styles.line} />
          <span className={styles.label}>{t.workerSign}</span>
        </div>
      </div>

      <p className={styles.note}>{t.note}</p>
      <p className={`${styles.note} print-hide`}>{t.privacy}</p>

      <button type="reset" className={`${styles.clear} print-hide`}>
        {t.clear}
      </button>
    </form>
  );
}

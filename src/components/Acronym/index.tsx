import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/**
 * Spells out the acronym, one word per line, with each key letter highlighted.
 * Usage in a page: <Acronym />
 *
 * The words come from one string with "|" between lines, so each language
 * can have a different number of lines (WHMIS in English, SIMDUT in French).
 * The first capital letter on each line is the highlighted one.
 */
export default function Acronym(): ReactNode {
  const full = translate({
    id: 'acronym.full',
    message: 'Workplace Hazardous Materials Information System',
  });
  const lines = translate({
    id: 'acronym.lines',
    message: 'Workplace|Hazardous|Materials|Information|System',
  }).split('|');

  return (
    <p className={styles.box} role="img" aria-label={full}>
      {lines.map((line) => {
        const i = line.search(/[A-ZÀ-Ý]/);
        return (
          <span key={line} className={styles.line} aria-hidden="true">
            {line.slice(0, i)}
            <span className={styles.letter}>{line[i]}</span>
            {line.slice(i + 1)}
          </span>
        );
      })}
    </p>
  );
}

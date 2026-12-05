import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/**
 * A round printer button in the page banner, on the right. It is used on Toolkit
 * pages, where it prints the handout only (see "handout" in src/css/custom.css).
 * The label is a tooltip and is read by screen readers.
 * Usage in a page: <PrintButton />
 */
export default function PrintButton(): ReactNode {
  const label = translate({id: 'printButton.handout', message: 'Print this handout'});
  return (
    <button type="button" className={styles.button} title={label} onClick={() => window.print()}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M19 8H5a3 3 0 0 0-3 3v6h4v4h12v-4h4v-6a3 3 0 0 0-3-3zm-3 11H8v-5h8v5zm3-7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zM18 3H6v4h12V3z"
        />
      </svg>
      <span className={styles.label}>{label}</span>
    </button>
  );
}

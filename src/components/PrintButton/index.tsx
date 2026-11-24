import React, {type ReactNode} from 'react';
import styles from './styles.module.css';
import Translate from '@docusaurus/Translate';

/** Usage in a page: <PrintButton /> */
export default function PrintButton(): ReactNode {
  return (
    <p className={styles.wrap}>
      <button
        type="button"
        className="button button--sm button--outline button--primary"
        onClick={() => window.print()}>
        <Translate id="printButton.label">Print or save as PDF</Translate>
      </button>
    </p>
  );
}
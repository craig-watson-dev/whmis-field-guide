import React, {useEffect, useId, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import Sources from '@site/src/components/Sources';
import styles from './styles.module.css';

/**
 * Keeps the research out of the way until the reader asks for it.
 *
 *   <Research sources={['breslin2019', 'ho2024']}>
 *
 *   What the studies found, with the citations.
 *
 *   </Research>
 *
 * The button opens a panel with that text and the page's reference list.
 * While the panel is open, every <Cite> on the page shows too.
 * Closed is the starting state, so printed pages and the PDF leave the research out.
 */
export default function Research({sources, children}: {sources: string[]; children?: ReactNode}): ReactNode {
  const [open, setOpen] = useState(false);
  const id = useId();

  // <Cite> reads this from the page, so it works anywhere in the text.
  useEffect(() => {
    const root = document.documentElement;
    if (open) root.dataset.research = 'open';
    else delete root.dataset.research;
    return () => {
      delete root.dataset.research;
    };
  }, [open]);

  return (
    <div className={styles.wrap}>
      <button
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}>
        {translate({id: 'research.button', message: 'The research'})}
        <span className={styles.arrow} aria-hidden="true" />
      </button>
      <div id={id} className={`${styles.panel} ${open ? styles.panelOpen : ''}`}>
        <div className={styles.inner}>
          <div className={styles.box}>
            {children}
            <p className={styles.sourcesTitle}>{translate({id: 'research.sources', message: 'Sources'})}</p>
            <Sources ids={sources} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** A citation in the text, such as (Yanar et al., 2022). It shows only while the research is open. */
export function Cite({children}: {children: ReactNode}): ReactNode {
  return <span className="research-cite"> {children}</span>;
}

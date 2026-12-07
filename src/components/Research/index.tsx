import React, {useEffect, useId, useRef, useState, type ReactNode} from 'react';
import {useLocation} from '@docusaurus/router';
import useIsomorphicLayoutEffect from '@docusaurus/useIsomorphicLayoutEffect';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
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
 * A link that ends in #research opens the panel and scrolls to it. The References page uses this.
 * Closed is the starting state, so printed pages and the PDF leave the research out.
 */
export default function Research({sources, children}: {sources: string[]; children?: ReactNode}): ReactNode {
  const [open, setOpen] = useState(false);
  // True when the panel was opened by a link. It then opens at once, without sliding.
  const [instant, setInstant] = useState(false);
  // False until the page's script has started. Until then the style sheet alone opens the
  // panel for a #research link (see ".wrap:target"), so a page loaded from its address
  // is drawn open the first time.
  const [ready, setReady] = useState(false);
  const id = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const {hash} = useLocation();
  // Tells the build that links to #research are real, so it does not report them as broken.
  useBrokenLinks().collectAnchor('research');

  // Arriving from a link that ends in #research: the panel is already open when the page
  // is first drawn, with no slide, and the page goes straight to it. Nothing moves afterwards.
  // The later calls land on the same spot. They are there in case the site scrolls after us.
  useIsomorphicLayoutEffect(() => {
    setReady(true);
    if (hash !== '#research') return undefined;
    setInstant(true);
    setOpen(true);
    const show = () => wrap.current?.scrollIntoView({block: 'start'});
    show();
    const frame = window.requestAnimationFrame(show);
    const later = window.setTimeout(show, 150);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(later);
    };
  }, [hash]);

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
    <div
      id="research"
      ref={wrap}
      data-ready={ready ? '' : undefined}
      className={`${styles.wrap} ${instant ? styles.instant : ''}`}>
      <button
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setInstant(false);
          setOpen((v) => !v);
        }}>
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

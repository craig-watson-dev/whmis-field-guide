import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import {references} from '@site/src/data/references';
import {referencePages} from '@site/src/data/referencePages';
import {sections} from '@site/src/data/guide';
import styles from './styles.module.css';

/** The title of a training page, without its step number: "1. Know your learners" becomes "Know your learners". */
function pageTitle(path: string): string {
  const section = sections.find((s) => s.to === `/docs/${path}`);
  return section ? section.title.replace(/^\d+\.\s*/, '') : '';
}

/**
 * <Sources ids={['example2001', 'mock2015']} />  the sources for one page
 * <Sources />                                    every reference
 * <Sources links />                              every reference, each with a small book
 *                                                that opens the page where it is used,
 *                                                with "The research" already open
 */
export default function Sources({ids, links}: {ids?: string[]; links?: boolean}): ReactNode {
  const list = ids ? references.filter((r) => ids.includes(r.id)) : references;
  const missing = ids ? ids.filter((id) => !references.some((r) => r.id === id)) : [];
  return (
    <ul className={`${styles.list} ${links ? styles.linked : ''}`}>
      {list.map((r) => {
        const path = links ? referencePages[r.id] : undefined;
        const label = path
          ? translate(
              {
                id: 'references.usedOn',
                message: 'Used on "{page}". Open the research on that page.',
              },
              {page: pageTitle(path)},
            )
          : '';
        return (
          <li key={r.id}>
            {links &&
              (path ? (
                <Link to={`/docs/${path}#research`} className={styles.book} title={label} aria-label={label} />
              ) : (
                <span className={styles.noBook} />
              ))}
            <span className={styles.text}>{r.text}</span>
          </li>
        );
      })}
      {missing.map((id) => (
        <li key={id} className={styles.missing}>
          Missing reference: {id}
        </li>
      ))}
    </ul>
  );
}

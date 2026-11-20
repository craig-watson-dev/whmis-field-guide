import React, {type ReactNode} from 'react';
import {references} from '@site/src/data/references';
import styles from './styles.module.css';

/**
 * <Sources ids={['example2001', 'mock2015']} />  the sources for one page
 * <Sources />                                    every reference
 */
export default function Sources({ids}: {ids?: string[]}): ReactNode {
  const list = ids ? references.filter((r) => ids.includes(r.id)) : references;
  const missing = ids ? ids.filter((id) => !references.some((r) => r.id === id)) : [];
  return (
    <ul className={styles.list}>
      {list.map((r) => (
        <li key={r.id}>{r.text}</li>
      ))}
      {missing.map((id) => (
        <li key={id} className={styles.missing}>
          Missing reference: {id}
        </li>
      ))}
    </ul>
  );
}
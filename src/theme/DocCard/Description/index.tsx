import React, {type ReactNode} from 'react';
import styles from './styles.module.css';

/**
 * The short description on a tile.
 *
 * This replaces the theme's version, which also puts the description in a "title"
 * tooltip. The tooltip repeats the words already on the tile. Our descriptions wrap
 * onto more lines and are never cut short, so the tooltip is not needed.
 */
export default function DocCardDescription({description}: {item?: unknown; description: ReactNode}): ReactNode {
  return <p className={`text--truncate theme-doc-card-description ${styles.cardDescription}`}>{description}</p>;
}

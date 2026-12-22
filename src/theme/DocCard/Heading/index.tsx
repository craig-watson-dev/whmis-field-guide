import React, {type ReactNode} from 'react';
import Heading from '@theme/Heading';
import Icon from '@theme/DocCard/Heading/Icon';
import Text from '@theme/DocCard/Heading/Text';
import styles from './styles.module.css';
import type {Props} from '@theme/DocCard/Heading';

/**
 * The title of a tile.
 *
 * This replaces the theme's version, which also puts the title in a "title" tooltip.
 * The tooltip repeats the words already on the tile, so screen readers can say them
 * twice. Our titles are never cut short, so the tooltip is not needed.
 */
export default function DocCardHeading({item, title, icon}: Props): ReactNode {
  return (
    <Heading as="h2" className={`theme-doc-card-heading ${styles.cardTitle}`}>
      {icon && <Icon item={item} icon={icon} />}
      <Text item={item} title={title} />
    </Heading>
  );
}

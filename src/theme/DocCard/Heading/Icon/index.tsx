import React, {type ReactNode} from 'react';

/**
 * The picture on a tile.
 *
 * This replaces the theme's version, which puts an emoji here as text. Our tiles show
 * their own drawing, set in src/css/custom.css, so the emoji was hidden by shrinking it.
 * A screen reader still read it out, and accessibility checkers reported it as very
 * small text. Now the box is empty and marked as decoration.
 */
export default function DocCardHeadingIcon(): ReactNode {
  return <span className="theme-doc-card-icon" aria-hidden="true" />;
}

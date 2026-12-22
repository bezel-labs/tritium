'use client';

import { cx } from '../_shared/cx';
import styles from './progress.module.css';

export type ProgressSize = 'sm' | 'default' | 'lg';

const SIZE_CLASS = { sm: 'sizeSm', lg: 'sizeLg' } as const;

/** Root classes for a bar of the given size. Meter shares them. Not public API. */
export function progressRootClass(size: ProgressSize) {
  return cx(styles.root, size !== 'default' && styles[SIZE_CLASS[size]]);
}

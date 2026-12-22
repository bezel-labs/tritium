'use client';

import type { ComponentProps } from 'react';
import { cx } from '../_shared/cx';
import styles from './spinner.module.css';

export type SpinnerProps = Omit<ComponentProps<'span'>, 'children'> & {
  /** Accessible label announced to screen readers. Pass `null` when the spinner is decorative, for example inside a pending button. */
  label?: string | null;
};

export function Spinner({ className, label = 'Loading', ...props }: SpinnerProps) {
  const base = cx(styles.root, className);
  if (label === null) {
    return <span data-slot="spinner" {...props} className={base} aria-hidden="true" />;
  }
  return <span data-slot="spinner" {...props} className={base} role="status" aria-label={label} />;
}

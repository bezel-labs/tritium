'use client';

import type { ComponentProps } from 'react';
import { cx } from '../_shared/cx';
import styles from './badge.module.css';

export type BadgeVariant = 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'outline';

export type BadgeProps = ComponentProps<'span'> & {
  variant?: BadgeVariant;
};

export function Badge({ className, variant = 'primary', ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      {...props}
      className={cx(styles.root, styles[variant], className)}
    />
  );
}

'use client';

import type { ComponentProps } from 'react';
import { cx } from '../_shared/cx';
import styles from './aspect-ratio.module.css';

export type AspectRatioProps = ComponentProps<'div'> & {
  /** Width divided by height, for example `16 / 9`. Defaults to 1 (square). */
  ratio?: number;
};

export function AspectRatio({ className, style, ratio = 1, ...props }: AspectRatioProps) {
  return (
    <div
      data-slot="aspect-ratio"
      {...props}
      className={cx(styles.root, className)}
      style={{ aspectRatio: ratio, ...style }}
    />
  );
}

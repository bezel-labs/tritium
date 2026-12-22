'use client';

import type { ComponentProps } from 'react';
import { cx } from '../_shared/cx';
import styles from './skeleton.module.css';

export type SkeletonShape = 'rectangle' | 'circle';

export type SkeletonProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** `circle` makes the placeholder round, for avatars. Set a width and height with `style` or `className`. */
  shape?: SkeletonShape;
};

export function Skeleton({ className, shape = 'rectangle', ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      data-shape={shape}
      {...props}
      className={cx(styles.root, styles[shape], className)}
      aria-hidden="true"
    />
  );
}

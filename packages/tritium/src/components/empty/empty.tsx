'use client';

import type { ComponentProps } from 'react';
import { cx } from '../_shared/cx';
import styles from './empty.module.css';

/** A placeholder for a view that has no content yet. */
export function Empty({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="empty" {...props} className={cx(styles.root, className)} />;
}

export function EmptyHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="empty-header" {...props} className={cx(styles.header, className)} />;
}

export type EmptyMediaProps = ComponentProps<'div'> & {
  /** `icon` frames an icon in a tile. */
  variant?: 'default' | 'icon';
};

export function EmptyMedia({ className, variant = 'default', ...props }: EmptyMediaProps) {
  return (
    <div
      data-slot="empty-media"
      data-variant={variant}
      {...props}
      className={cx(styles.media, variant === 'icon' && styles.mediaIcon, className)}
    />
  );
}

export function EmptyTitle({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="empty-title" {...props} className={cx(styles.title, className)} />;
}

export function EmptyDescription({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="empty-description" {...props} className={cx(styles.description, className)} />;
}

/** Actions, such as a Button, shown below the text. */
export function EmptyContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="empty-content" {...props} className={cx(styles.content, className)} />;
}

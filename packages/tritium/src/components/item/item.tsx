'use client';

import type { ComponentProps } from 'react';
import { cx } from '../_shared/cx';
import styles from './item.module.css';

export type ItemVariant = 'default' | 'outline' | 'muted';
export type ItemSize = 'default' | 'sm';

export type ItemProps = ComponentProps<'div'> & {
  variant?: ItemVariant;
  size?: ItemSize;
};

/** A flexible row for a piece of content with optional media and actions, such as a list entry. */
export function Item({ className, variant = 'default', size = 'default', ...props }: ItemProps) {
  return (
    <div
      data-slot="item"
      data-variant={variant}
      data-size={size}
      {...props}
      className={cx(
        styles.root,
        variant !== 'default' && styles[variant],
        size === 'sm' && styles.sizeSm,
        className,
      )}
    />
  );
}

/** Stacks several items. */
export function ItemGroup({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="item-group" role="list" {...props} className={cx(styles.group, className)} />;
}

export type ItemMediaProps = ComponentProps<'div'> & {
  /** `icon` frames an icon in a tile; `image` crops an image to a rounded square. */
  variant?: 'default' | 'icon' | 'image';
};

const MEDIA_CLASS = { icon: 'mediaIcon', image: 'mediaImage' } as const;

export function ItemMedia({ className, variant = 'default', ...props }: ItemMediaProps) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      {...props}
      className={cx(styles.media, variant !== 'default' && styles[MEDIA_CLASS[variant]], className)}
    />
  );
}

export function ItemContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="item-content" {...props} className={cx(styles.content, className)} />;
}

export function ItemTitle({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="item-title" {...props} className={cx(styles.title, className)} />;
}

export function ItemDescription({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="item-description" {...props} className={cx(styles.description, className)} />;
}

export function ItemActions({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="item-actions" {...props} className={cx(styles.actions, className)} />;
}

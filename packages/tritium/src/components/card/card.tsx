'use client';

import type { ComponentProps } from 'react';
import { cx } from '../_shared/cx';
import styles from './card.module.css';

export type CardProps = ComponentProps<'div'>;

export function Card({ className, ...props }: CardProps) {
  return <div data-slot="card" {...props} className={cx(styles.root, className)} />;
}

export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-header" {...props} className={cx(styles.header, className)} />;
}

/** The card heading. It renders a `div`; pass `role="heading"` and `aria-level`, or put a heading element inside, to match the page outline. */
export function CardTitle({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-title" {...props} className={cx(styles.title, className)} />;
}

export function CardDescription({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-description" {...props} className={cx(styles.description, className)} />;
}

/** An element in the top right of the header, such as a button. */
export function CardAction({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-action" {...props} className={cx(styles.action, className)} />;
}

export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-content" {...props} className={cx(styles.content, className)} />;
}

export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-footer" {...props} className={cx(styles.footer, className)} />;
}

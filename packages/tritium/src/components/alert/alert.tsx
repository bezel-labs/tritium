'use client';

import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../_shared/cx';
import styles from './alert.module.css';

export type AlertVariant = 'default' | 'destructive' | 'info' | 'success' | 'warning';

export type AlertProps = ComponentProps<'div'> & {
  variant?: AlertVariant;
  /** An icon shown before the text. It is decorative and hidden from screen readers. */
  icon?: ReactNode;
};

export function Alert({
  className,
  variant = 'default',
  icon,
  children,
  role = 'alert',
  ...props
}: AlertProps) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      {...props}
      role={role}
      className={cx(styles.root, variant !== 'default' && styles[variant], className)}
    >
      {icon != null && (
        <span data-slot="alert-icon" className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <div data-slot="alert-body" className={styles.body}>
        {children}
      </div>
    </div>
  );
}

export function AlertTitle({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="alert-title" {...props} className={cx(styles.title, className)} />;
}

export function AlertDescription({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="alert-description" {...props} className={cx(styles.description, className)} />;
}

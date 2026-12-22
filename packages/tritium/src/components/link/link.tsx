'use client';

import type { ComponentProps } from 'react';
import { Link as AriaLink, composeRenderProps } from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './link.module.css';

export type LinkVariant = 'default' | 'muted';

export type LinkProps = ComponentProps<typeof AriaLink> & {
  /** `muted` is quieter, with no underline, for secondary navigation; hover changes its color. */
  variant?: LinkVariant;
};

export function Link({ className, variant = 'default', ...props }: LinkProps) {
  const base = cx(styles.root, styles[variant]);
  return (
    <AriaLink
      data-slot="link"
      data-variant={variant}
      {...props}
      className={composeRenderProps(className, (className) => cx(base, className))}
    />
  );
}

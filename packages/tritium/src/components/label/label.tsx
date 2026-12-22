'use client';

import type { ComponentProps } from 'react';
import { Label as AriaLabel } from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './label.module.css';

export type LabelProps = ComponentProps<typeof AriaLabel> & {
  /** Appends a required marker (*). Fields that set `isRequired` get the marker automatically, so this is for standalone labels. */
  isRequired?: boolean;
};

export function Label({ className, isRequired = false, ...props }: LabelProps) {
  return (
    <AriaLabel
      data-slot="label"
      {...props}
      className={cx(styles.root, isRequired && styles.required, className)}
    />
  );
}

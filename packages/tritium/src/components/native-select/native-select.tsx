'use client';

import type { ComponentPropsWithRef } from 'react';
import { cx } from '../_shared/cx';
import type { InputSize } from '../input/input';
import styles from './native-select.module.css';

export type NativeSelectProps = Omit<ComponentPropsWithRef<'select'>, 'size'> & {
  size?: InputSize;
  /** Disables the select. Same as the native `disabled` attribute. */
  isDisabled?: boolean;
  /** Marks the select as invalid. Same as `aria-invalid`. */
  isInvalid?: boolean;
};

const SIZE_CLASS = { sm: 'sizeSm', lg: 'sizeLg' } as const;

// className and style go on the wrapper, which sets the width; every other prop goes on the <select>.
export function NativeSelect({
  className,
  style,
  size = 'default',
  isDisabled,
  isInvalid,
  ...props
}: NativeSelectProps) {
  return (
    <span
      data-slot="native-select"
      data-size={size}
      className={cx(styles.root, size !== 'default' && styles[SIZE_CLASS[size]], className)}
      style={style}
    >
      <select
        data-slot="native-select-control"
        {...props}
        disabled={props.disabled || isDisabled}
        aria-invalid={props['aria-invalid'] || (isInvalid ? true : undefined)}
        className={styles.control}
      />
      <svg
        data-slot="native-select-icon"
        className={styles.chevron}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

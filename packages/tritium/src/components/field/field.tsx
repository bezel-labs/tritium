'use client';

import type { ComponentProps } from 'react';
import {
  FieldError as AriaFieldError,
  Text,
  composeRenderProps,
  type FieldErrorProps as AriaFieldErrorProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './field.module.css';

export type FieldProps = ComponentProps<'div'> & {
  /** `horizontal` puts the control and its text side by side, for example a Checkbox or Switch. */
  orientation?: 'vertical' | 'horizontal';
};

/** Lays out a control with its label, description and error. Pair it with `Label`, `FieldDescription` and `FieldError`. */
export function Field({ className, orientation = 'vertical', ...props }: FieldProps) {
  return (
    <div
      data-slot="field"
      data-orientation={orientation}
      {...props}
      className={cx(styles.root, orientation === 'horizontal' && styles.horizontal, className)}
    />
  );
}

/** Stacks several fields with consistent spacing. */
export function FieldGroup({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="field-group" {...props} className={cx(styles.group, className)} />;
}

/** A semantic group of related fields. Name it with a `FieldLegend`. */
export function FieldSet({ className, ...props }: ComponentProps<'fieldset'>) {
  return <fieldset data-slot="field-set" {...props} className={cx(styles.set, className)} />;
}

export function FieldLegend({ className, ...props }: ComponentProps<'legend'>) {
  return <legend data-slot="field-legend" {...props} className={cx(styles.legend, className)} />;
}

export function FieldDescription({ className, ...props }: ComponentProps<typeof Text>) {
  return (
    <Text
      slot="description"
      data-slot="field-description"
      {...props}
      className={cx(styles.description, className)}
    />
  );
}

export function FieldError({ className, ...props }: AriaFieldErrorProps) {
  return (
    <AriaFieldError
      data-slot="field-error"
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.error, className))}
    />
  );
}

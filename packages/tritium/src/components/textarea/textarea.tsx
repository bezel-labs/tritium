'use client';

import type { ComponentPropsWithRef } from 'react';
import { TextArea as AriaTextArea, composeRenderProps } from 'react-aria-components';
import { cx } from '../_shared/cx';
import type { InputSize } from '../input/input';
import styles from './textarea.module.css';

// Textarea has the Input look (colors, borders, states, sizes). textarea.module.css holds its
// own copy of those rules plus what a multi-line field needs.
export type TextareaProps = ComponentPropsWithRef<typeof AriaTextArea> & {
  size?: InputSize;
  /** Disables the textarea. Same as the native `disabled` attribute. */
  isDisabled?: boolean;
  /** Makes the textarea read-only. Same as the native `readOnly` attribute. */
  isReadOnly?: boolean;
  /** Marks the textarea as invalid. Same as `aria-invalid`. Inside a `TextareaField`, set it on the field. */
  isInvalid?: boolean;
};

const SIZE_CLASS = { sm: 'sizeSm', lg: 'sizeLg' } as const;

export function Textarea({
  className,
  size = 'default',
  isDisabled,
  isReadOnly,
  isInvalid,
  ...props
}: TextareaProps) {
  const base = cx(styles.root, size !== 'default' && styles[SIZE_CLASS[size]]);
  return (
    <AriaTextArea
      data-slot="textarea"
      data-size={size}
      {...props}
      disabled={props.disabled || isDisabled}
      readOnly={props.readOnly || isReadOnly}
      aria-invalid={props['aria-invalid'] || (isInvalid ? true : undefined)}
      className={composeRenderProps(className, (className) => cx(base, className))}
    />
  );
}

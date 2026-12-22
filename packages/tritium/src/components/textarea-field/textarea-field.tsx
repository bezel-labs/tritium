'use client';

import type { ReactNode } from 'react';
import {
  FieldError,
  Label,
  Text,
  TextField as AriaTextField,
  composeRenderProps,
  type TextFieldProps as AriaTextFieldProps,
  type ValidationResult,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import type { InputSize } from '../input/input';
import { Textarea } from '../textarea/textarea';
import field from '../_shared/field.module.css';

export type TextareaFieldProps = Omit<AriaTextFieldProps, 'children'> & {
  /** The visible label. Without one, pass an `aria-label`. */
  label?: ReactNode;
  /** Help text shown below the textarea. */
  description?: ReactNode;
  /** Shown below the textarea when it is invalid. A function receives the validation result. */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
  placeholder?: string;
  /** Number of visible text lines. */
  rows?: number;
  size?: InputSize;
};

export function TextareaField({
  className,
  label,
  description,
  errorMessage,
  placeholder,
  rows,
  size,
  ...props
}: TextareaFieldProps) {
  return (
    <AriaTextField
      data-slot="textarea-field"
      data-size={size ?? 'default'}
      {...props}
      className={composeRenderProps(className, (className) => cx(field.root, className))}
    >
      {label != null && (
        <Label data-slot="textarea-field-label" className={field.label}>
          {label}
        </Label>
      )}
      <Textarea placeholder={placeholder} rows={rows} size={size} />
      {description != null && (
        <Text slot="description" data-slot="textarea-field-description" className={field.description}>
          {description}
        </Text>
      )}
      <FieldError data-slot="textarea-field-error" className={field.error}>
        {errorMessage}
      </FieldError>
    </AriaTextField>
  );
}

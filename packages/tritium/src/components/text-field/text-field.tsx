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
import { Input, type InputSize } from '../input/input';
import field from '../_shared/field.module.css';

export type TextFieldProps = Omit<AriaTextFieldProps, 'children'> & {
  /** The visible label. Without one, pass an `aria-label`. */
  label?: ReactNode;
  /** Help text shown below the input. */
  description?: ReactNode;
  /** Shown below the input when it is invalid. A function receives the validation result. */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
  placeholder?: string;
  size?: InputSize;
  startContent?: ReactNode;
  endContent?: ReactNode;
};

export function TextField({
  className,
  label,
  description,
  errorMessage,
  placeholder,
  size,
  startContent,
  endContent,
  ...props
}: TextFieldProps) {
  return (
    <AriaTextField
      data-slot="text-field"
      data-size={size ?? 'default'}
      {...props}
      className={composeRenderProps(className, (className) => cx(field.root, className))}
    >
      {label != null && (
        <Label data-slot="text-field-label" className={field.label}>
          {label}
        </Label>
      )}
      <Input
        placeholder={placeholder}
        size={size}
        startContent={startContent}
        endContent={endContent}
      />
      {description != null && (
        <Text slot="description" data-slot="text-field-description" className={field.description}>
          {description}
        </Text>
      )}
      <FieldError data-slot="text-field-error" className={field.error}>
        {errorMessage}
      </FieldError>
    </AriaTextField>
  );
}

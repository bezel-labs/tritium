'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  FieldError,
  Label,
  Radio as AriaRadio,
  RadioGroup as AriaRadioGroup,
  Text,
  composeRenderProps,
  type RadioGroupProps as AriaRadioGroupProps,
  type ValidationResult,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import field from '../_shared/field.module.css';
import styles from './radio-group.module.css';

export type RadioGroupProps = AriaRadioGroupProps & {
  /** The visible label. Without one, pass an `aria-label`. */
  label?: ReactNode;
  /** Help text shown below the options. */
  description?: ReactNode;
  /** Shown below the options when the group is invalid. A function receives the validation result. */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
};

export function RadioGroup({
  className,
  children,
  label,
  description,
  errorMessage,
  ...props
}: RadioGroupProps) {
  return (
    <AriaRadioGroup
      data-slot="radio-group"
      {...props}
      className={composeRenderProps(className, (className) => cx(field.root, styles.root, className))}
    >
      {composeRenderProps(children, (children) => (
        <>
          {label != null && (
            <Label data-slot="radio-group-label" className={field.label}>
              {label}
            </Label>
          )}
          <div data-slot="radio-group-items" className={styles.items}>
            {children}
          </div>
          {description != null && (
            <Text slot="description" data-slot="radio-group-description" className={field.description}>
              {description}
            </Text>
          )}
          <FieldError data-slot="radio-group-error" className={field.error}>
            {errorMessage}
          </FieldError>
        </>
      ))}
    </AriaRadioGroup>
  );
}

export type RadioProps = ComponentProps<typeof AriaRadio>;

export function Radio({ className, children, ...props }: RadioProps) {
  return (
    <AriaRadio
      data-slot="radio"
      {...props}
      children={composeRenderProps(children, (children) => (
        <>
          <span data-slot="radio-control" className={styles.control} aria-hidden="true" />
          {children != null && <span data-slot="radio-label">{children}</span>}
        </>
      ))}
      className={composeRenderProps(className, (className) => cx(styles.radio, className))}
    />
  );
}

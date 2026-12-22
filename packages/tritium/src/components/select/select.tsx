'use client';

import type { ReactNode } from 'react';
import {
  Button as AriaButton,
  FieldError,
  Label,
  ListBox,
  Popover,
  Select as AriaSelect,
  SelectValue,
  Text,
  composeRenderProps,
  type SelectProps as AriaSelectProps,
  type ValidationResult,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import field from '../_shared/field.module.css';
import listBox from '../_shared/list-box.module.css';
import { Option, type OptionProps } from '../_shared/option';
import popover from '../_shared/popover.module.css';
import type { InputSize } from '../input/input';
import styles from './select.module.css';

export type SelectProps<T extends object> = Omit<AriaSelectProps<T>, 'children'> & {
  /** The visible label. Without one, pass an `aria-label`. */
  label?: ReactNode;
  /** Help text shown below the trigger. */
  description?: ReactNode;
  /** Shown below the trigger when it is invalid. A function receives the validation result. */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
  /** Height and text size of the trigger, matching Input. */
  size?: InputSize;
  /** Data to build the options from. Pass a render function as `children` to use it. */
  items?: Iterable<T>;
  /** `SelectItem`s, or a function that renders one for each of `items`. */
  children?: ReactNode | ((item: T) => ReactNode);
};

const SIZE_CLASS = { sm: 'sizeSm', lg: 'sizeLg' } as const;

export function Select<T extends object>({
  className,
  label,
  description,
  errorMessage,
  size = 'default',
  items,
  children,
  ...props
}: SelectProps<T>) {
  const base = cx(field.root, styles.root, size !== 'default' && styles[SIZE_CLASS[size]]);
  return (
    <AriaSelect
      data-slot="select"
      data-size={size}
      {...props}
      className={composeRenderProps(className, (className) => cx(base, className))}
    >
      {label != null && (
        <Label data-slot="select-label" className={field.label}>
          {label}
        </Label>
      )}
      <AriaButton data-slot="select-trigger" className={styles.trigger}>
        <SelectValue data-slot="select-value" className={styles.value} />
        <svg
          data-slot="select-icon"
          className={styles.chevron}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </AriaButton>
      {description != null && (
        <Text slot="description" data-slot="select-description" className={field.description}>
          {description}
        </Text>
      )}
      <FieldError data-slot="select-error" className={field.error}>
        {errorMessage}
      </FieldError>
      {/* Portalled, so the popover classes go on the popover itself. */}
      <Popover data-slot="select-popover" className={popover.root}>
        <ListBox data-slot="select-list-box" items={items} className={listBox.root}>
          {children}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}

export type SelectItemProps = OptionProps;

/** An option in a `Select`. Give each an `id`, and a `textValue` if the children are not plain text. */
export function SelectItem(props: SelectItemProps) {
  return <Option {...props} />;
}

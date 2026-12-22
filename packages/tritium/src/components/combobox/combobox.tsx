'use client';

import type { ReactNode } from 'react';
import {
  ComboBox as AriaComboBox,
  FieldError,
  Label,
  ListBox,
  Popover,
  Text,
  composeRenderProps,
  type ComboBoxProps as AriaComboBoxProps,
  type ValidationResult,
} from 'react-aria-components';
import { Button } from '../button/button';
import { Input, type InputSize } from '../input/input';
import { InputGroup, InputGroupAddon } from '../input-group/input-group';
import { cx } from '../_shared/cx';
import field from '../_shared/field.module.css';
import listBox from '../_shared/list-box.module.css';
import { Option, type OptionProps } from '../_shared/option';
import popover from '../_shared/popover.module.css';

export type ComboboxProps<T extends object> = Omit<AriaComboBoxProps<T>, 'children'> & {
  /** The visible label. Without one, pass an `aria-label`. */
  label?: ReactNode;
  /** Help text shown below the input. */
  description?: ReactNode;
  /** Shown below the input when it is invalid. A function receives the validation result. */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
  placeholder?: string;
  /** Height and text size of the input, matching Input. */
  size?: InputSize;
  /** Data to build the options from. Pass a render function as `children` to use it. */
  items?: Iterable<T>;
  /** Shown in the list when nothing matches. */
  emptyState?: ReactNode;
  /** `ComboboxItem`s, or a function that renders one for each of `items`. */
  children?: ReactNode | ((item: T) => ReactNode);
};

export function Combobox<T extends object>({
  className,
  label,
  description,
  errorMessage,
  placeholder,
  size = 'default',
  items,
  emptyState = 'No results.',
  children,
  ...props
}: ComboboxProps<T>) {
  return (
    <AriaComboBox
      data-slot="combobox"
      data-size={size}
      {...props}
      className={composeRenderProps(className, (className) => cx(field.root, className))}
    >
      {label != null && (
        <Label data-slot="combobox-label" className={field.label}>
          {label}
        </Label>
      )}
      <InputGroup size={size}>
        <Input placeholder={placeholder} />
        <InputGroupAddon>
          <Button variant="ghost" size="xs" isIconOnly>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
        </InputGroupAddon>
      </InputGroup>
      {description != null && (
        <Text slot="description" data-slot="combobox-description" className={field.description}>
          {description}
        </Text>
      )}
      <FieldError data-slot="combobox-error" className={field.error}>
        {errorMessage}
      </FieldError>
      {/* Portalled, so the popover classes go on the popover itself. */}
      <Popover data-slot="combobox-popover" className={popover.root}>
        <ListBox
          data-slot="combobox-list-box"
          items={items}
          className={listBox.root}
          renderEmptyState={() => (
            <div data-slot="combobox-empty" className={listBox.empty}>
              {emptyState}
            </div>
          )}
        >
          {children}
        </ListBox>
      </Popover>
    </AriaComboBox>
  );
}

export type ComboboxItemProps = OptionProps;

/** An option in a `Combobox`. Give each an `id`, and a `textValue` if the children are not plain text. */
export function ComboboxItem(props: ComboboxItemProps) {
  return <Option {...props} />;
}

'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Button as AriaButton,
  DateInput as AriaDateInput,
  DatePicker as AriaDatePicker,
  DateRangePicker as AriaDateRangePicker,
  DateSegment as AriaDateSegment,
  Dialog as AriaDialog,
  Group as AriaGroup,
  Popover as AriaPopover,
  composeRenderProps,
  type DateValue,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import popover from '../_shared/popover.module.css';
import { Calendar, RangeCalendar } from '../calendar/calendar';
import type { InputSize } from '../input/input';
import styles from './date-picker.module.css';

const SIZE_CLASS = { sm: styles.sizeSm, default: undefined, lg: styles.sizeLg } as const;

function CalendarIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" rx="2" />
      <path d="M2 7h12M5 1.5v3M11 1.5v3" strokeLinecap="round" />
    </svg>
  );
}

function Segments({ slot }: { slot?: 'start' | 'end' }) {
  return (
    <AriaDateInput slot={slot} data-slot="date-picker-input" className={styles.input}>
      {(segment) => <AriaDateSegment segment={segment} data-slot="date-picker-segment" className={styles.segment} />}
    </AriaDateInput>
  );
}

function FieldGroup({ size, children }: { size: InputSize; children: ReactNode }) {
  return (
    <AriaGroup data-slot="date-picker-group" data-size={size} className={cx(styles.group, SIZE_CLASS[size])}>
      {children}
    </AriaGroup>
  );
}

function PickerButton() {
  return (
    <AriaButton data-slot="date-picker-button" className={styles.button}>
      <CalendarIcon />
    </AriaButton>
  );
}

function PickerPopover({ children }: { children: ReactNode }) {
  return (
    <AriaPopover data-slot="date-picker-popover" offset={8} className={cx(popover.root, styles.popover)}>
      <AriaDialog data-slot="popover-dialog" className={cx(popover.dialog, styles.dialog)}>
        {children}
      </AriaDialog>
    </AriaPopover>
  );
}

export type DatePickerProps<T extends DateValue = DateValue> = Omit<
  ComponentProps<typeof AriaDatePicker<T>>,
  'children'
> & {
  /** Height and text size of the field, matching Input. */
  size?: InputSize;
};

/**
 * A date field with segments you can type into, plus a button that opens a calendar. Give it a
 * `Label`-ed field wrapper or an `aria-label`.
 */
export function DatePicker<T extends DateValue>({ className, size = 'default', ...props }: DatePickerProps<T>) {
  return (
    <AriaDatePicker
      data-slot="date-picker"
      data-size={size}
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.root, className))}
    >
      <FieldGroup size={size}>
        <Segments />
        <PickerButton />
      </FieldGroup>
      <PickerPopover>
        <Calendar />
      </PickerPopover>
    </AriaDatePicker>
  );
}

export type DateRangePickerProps<T extends DateValue = DateValue> = Omit<
  ComponentProps<typeof AriaDateRangePicker<T>>,
  'children'
> & {
  /** Height and text size of the field, matching Input. */
  size?: InputSize;
};

/** Two date fields, a start and an end, plus a button that opens a range calendar. */
export function DateRangePicker<T extends DateValue>({
  className,
  size = 'default',
  ...props
}: DateRangePickerProps<T>) {
  return (
    <AriaDateRangePicker
      data-slot="date-range-picker"
      data-size={size}
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.root, className))}
    >
      <FieldGroup size={size}>
        <Segments slot="start" />
        <span aria-hidden="true" data-slot="date-picker-separator" className={styles.separator}>
          –
        </span>
        <Segments slot="end" />
        <PickerButton />
      </FieldGroup>
      <PickerPopover>
        <RangeCalendar visibleDuration={{ months: 2 }} />
      </PickerPopover>
    </AriaDateRangePicker>
  );
}

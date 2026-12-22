'use client';

import type { ComponentProps } from 'react';
import {
  Button as AriaButton,
  Calendar as AriaCalendar,
  CalendarCell as AriaCalendarCell,
  CalendarGrid as AriaCalendarGrid,
  CalendarGridBody as AriaCalendarGridBody,
  CalendarGridHeader as AriaCalendarGridHeader,
  CalendarHeaderCell as AriaCalendarHeaderCell,
  Heading as AriaHeading,
  RangeCalendar as AriaRangeCalendar,
  composeRenderProps,
  type DateValue,
} from 'react-aria-components';
import calendar from '../_shared/calendar.module.css';
import { cx } from '../_shared/cx';

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d={direction === 'left' ? 'M10 3 5 8l5 5' : 'm6 3 5 5-5 5'} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CalendarBody({ visibleDuration }: { visibleDuration?: number }) {
  const months = visibleDuration ?? 1;
  return (
    <>
      <header data-slot="calendar-header" className={calendar.header}>
        <AriaButton slot="previous" data-slot="calendar-previous" className={calendar.nav}>
          <ChevronIcon direction="left" />
        </AriaButton>
        <AriaHeading data-slot="calendar-heading" className={calendar.heading} />
        <AriaButton slot="next" data-slot="calendar-next" className={calendar.nav}>
          <ChevronIcon direction="right" />
        </AriaButton>
      </header>
      <div data-slot="calendar-months" className={calendar.months}>
        {Array.from({ length: months }, (_, offset) => (
          <AriaCalendarGrid
            key={offset}
            offset={{ months: offset }}
            data-slot="calendar-grid"
            className={calendar.grid}
          >
            <AriaCalendarGridHeader>
              {(day) => (
                <AriaCalendarHeaderCell data-slot="calendar-header-cell" className={calendar.headerCell}>
                  {day}
                </AriaCalendarHeaderCell>
              )}
            </AriaCalendarGridHeader>
            <AriaCalendarGridBody>
              {(date) => <AriaCalendarCell date={date} data-slot="calendar-cell" className={calendar.cell} />}
            </AriaCalendarGridBody>
          </AriaCalendarGrid>
        ))}
      </div>
    </>
  );
}

export type CalendarProps<T extends DateValue = DateValue> = Omit<
  ComponentProps<typeof AriaCalendar<T>>,
  'children'
>;

/** A month grid for picking one date. Arrow keys move by day, Page Up/Down by month. */
export function Calendar<T extends DateValue>({ className, visibleDuration, ...props }: CalendarProps<T>) {
  return (
    <AriaCalendar
      data-slot="calendar"
      {...props}
      visibleDuration={visibleDuration}
      className={composeRenderProps(className, (className) => cx(calendar.root, className))}
    >
      <CalendarBody visibleDuration={visibleDuration?.months} />
    </AriaCalendar>
  );
}

export type RangeCalendarProps<T extends DateValue = DateValue> = Omit<
  ComponentProps<typeof AriaRangeCalendar<T>>,
  'children'
>;

/** A month grid for picking a start and an end date. */
export function RangeCalendar<T extends DateValue>({
  className,
  visibleDuration,
  ...props
}: RangeCalendarProps<T>) {
  return (
    <AriaRangeCalendar
      data-slot="range-calendar"
      {...props}
      visibleDuration={visibleDuration}
      className={composeRenderProps(className, (className) => cx(calendar.root, className))}
    >
      <CalendarBody visibleDuration={visibleDuration?.months} />
    </AriaRangeCalendar>
  );
}

'use client';

import type { ReactNode } from 'react';
import {
  Label,
  ProgressBar as AriaProgressBar,
  composeRenderProps,
  type ProgressBarProps as AriaProgressBarProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './progress.module.css';

import { progressRootClass, type ProgressSize } from './progress-class';

export type { ProgressSize };

type ProgressLayoutProps = {
  label?: ReactNode;
  /** The formatted value, or null to hide it. */
  valueText?: ReactNode;
  /** Fill width in percent, or undefined while indeterminate. */
  percentage?: number;
  /** data-slot prefix for the parts, e.g. `progress` or `meter`. */
  slot: string;
};

/** The header and track shared by Progress and Meter. Not public API. */
export function ProgressLayout({ label, valueText, percentage, slot }: ProgressLayoutProps) {
  return (
    <>
      {(label != null || valueText != null) && (
        <div data-slot={`${slot}-header`} className={styles.header}>
          {label != null && (
            <Label data-slot={`${slot}-label`} className={styles.label}>
              {label}
            </Label>
          )}
          {valueText != null && (
            <span data-slot={`${slot}-value`} className={styles.value}>
              {valueText}
            </span>
          )}
        </div>
      )}
      <div data-slot={`${slot}-track`} className={styles.track}>
        <div
          data-slot={`${slot}-fill`}
          className={styles.fill}
          style={percentage == null ? undefined : { width: `${percentage}%` }}
        />
      </div>
    </>
  );
}

export type ProgressProps = Omit<AriaProgressBarProps, 'children'> & {
  /** The visible label. Without one, pass an `aria-label`. */
  label?: ReactNode;
  /** Shows the formatted value next to the label. Hidden while indeterminate. */
  showValue?: boolean;
  /** Height of the bar. */
  size?: ProgressSize;
};

export function Progress({
  className,
  label,
  showValue = false,
  size = 'default',
  ...props
}: ProgressProps) {
  const base = progressRootClass(size);
  return (
    <AriaProgressBar
      data-slot="progress"
      data-size={size}
      {...props}
      className={composeRenderProps(className, (className) => cx(base, className))}
    >
      {({ percentage, valueText, isIndeterminate }) => (
        <ProgressLayout
          slot="progress"
          label={label}
          valueText={showValue && !isIndeterminate ? valueText : null}
          percentage={isIndeterminate ? undefined : percentage}
        />
      )}
    </AriaProgressBar>
  );
}

'use client';

import type { ReactNode } from 'react';
import {
  Meter as AriaMeter,
  composeRenderProps,
  type MeterProps as AriaMeterProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import { ProgressLayout } from '../progress/progress';
import { progressRootClass, type ProgressSize } from '../progress/progress-class';
import styles from './meter.module.css';

export type MeterVariant = 'default' | 'success' | 'warning' | 'destructive';

// Meter shares Progress's track and fill, so it renders through Progress's layout and classes.
export type MeterProps = Omit<AriaMeterProps, 'children'> & {
  /** The visible label. Without one, pass an `aria-label`. */
  label?: ReactNode;
  /** Shows the formatted value next to the label. */
  showValue?: boolean;
  /** Height of the bar. */
  size?: ProgressSize;
  /** The fill color. Meter has no built-in thresholds, so choose the variant from the value yourself. */
  variant?: MeterVariant;
};

export function Meter({
  className,
  label,
  showValue = false,
  size = 'default',
  variant = 'default',
  ...props
}: MeterProps) {
  const base = cx(progressRootClass(size), variant !== 'default' && styles[variant]);
  return (
    <AriaMeter
      data-slot="meter"
      data-variant={variant}
      data-size={size}
      {...props}
      className={composeRenderProps(className, (className) => cx(base, className))}
    >
      {({ percentage, valueText }) => (
        <ProgressLayout
          slot="meter"
          label={label}
          valueText={showValue ? valueText : null}
          percentage={percentage}
        />
      )}
    </AriaMeter>
  );
}

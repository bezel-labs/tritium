'use client';

import type { ComponentProps } from 'react';
import { cx } from '../_shared/cx';
import styles from './scroll-area.module.css';

export type ScrollAreaProps = ComponentProps<'div'> & {
  /** Which directions scroll. */
  orientation?: 'vertical' | 'horizontal' | 'both';
};

/**
 * A region that scrolls its content. It is focusable so keyboard users can scroll it with the
 * arrow keys; give it an `aria-label` (it then gets `role="region"`) and set a height or width.
 */
export function ScrollArea({
  className,
  orientation = 'vertical',
  tabIndex = 0,
  ...props
}: ScrollAreaProps) {
  return (
    <div
      role={props['aria-label'] || props['aria-labelledby'] ? 'region' : undefined}
      data-slot="scroll-area"
      data-orientation={orientation}
      {...props}
      tabIndex={tabIndex}
      className={cx(styles.root, styles[orientation], className)}
    />
  );
}

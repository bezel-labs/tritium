'use client';

import type { ComponentProps } from 'react';
import {
  Tooltip,
  TooltipTrigger,
  composeRenderProps,
  type TooltipTriggerComponentProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import popover from '../_shared/popover.module.css';
import styles from './hover-card.module.css';

/**
 * Wraps the trigger and the `HoverCardContent`. The trigger must be focusable, such as a `Link` or
 * `Button`, so keyboard users can open the card too.
 */
export function HoverCard({ delay = 700, closeDelay = 300, ...props }: TooltipTriggerComponentProps) {
  return <TooltipTrigger delay={delay} closeDelay={closeDelay} {...props} />;
}

export type HoverCardContentProps = ComponentProps<typeof Tooltip>;

export function HoverCardContent({ className, offset = 8, ...props }: HoverCardContentProps) {
  return (
    <Tooltip
      data-slot="hover-card"
      {...props}
      offset={offset}
      className={composeRenderProps(className, (className) => cx(popover.root, styles.root, className))}
    />
  );
}

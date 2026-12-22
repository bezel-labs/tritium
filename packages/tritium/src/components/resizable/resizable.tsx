'use client';

import type { ComponentProps } from 'react';
import { Group, Panel, Separator } from 'react-resizable-panels';
import { cx } from '../_shared/cx';
import styles from './resizable.module.css';

export type ResizablePanelGroupProps = ComponentProps<typeof Group>;

/**
 * A row or column of panels with draggable dividers between them, built on
 * `react-resizable-panels`. Give it a height (or width) from its parent, and set `orientation`
 * to `vertical` to stack the panels.
 */
export function ResizablePanelGroup({
  className,
  orientation = 'horizontal',
  ...props
}: ResizablePanelGroupProps) {
  return (
    <Group
      data-slot="resizable"
      data-orientation={orientation}
      {...props}
      orientation={orientation}
      className={cx(styles.root, className)}
    />
  );
}

export type ResizablePanelProps = ComponentProps<typeof Panel>;

/** One pane. Sizes are percentages unless you pass a number, which is pixels, or a CSS unit string. */
export function ResizablePanel(props: ResizablePanelProps) {
  return <Panel data-slot="resizable-panel" {...props} />;
}

export type ResizableHandleProps = ComponentProps<typeof Separator> & {
  /** Shows a grip on the divider so it reads as draggable. */
  withHandle?: boolean;
};

/** The divider. It is focusable: arrow keys resize, Home and End jump to the limits, Enter collapses a collapsible panel. */
export function ResizableHandle({ className, withHandle, children, ...props }: ResizableHandleProps) {
  return (
    <Separator data-slot="resizable-handle" {...props} className={cx(styles.handle, className)}>
      {withHandle ? (
        <span data-slot="resizable-grip" className={styles.grip} aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="currentColor">
            <circle cx="6" cy="4" r="1" />
            <circle cx="10" cy="4" r="1" />
            <circle cx="6" cy="8" r="1" />
            <circle cx="10" cy="8" r="1" />
            <circle cx="6" cy="12" r="1" />
            <circle cx="10" cy="12" r="1" />
          </svg>
        </span>
      ) : (
        children
      )}
    </Separator>
  );
}

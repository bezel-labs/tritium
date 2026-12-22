'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Dialog,
  DialogTrigger,
  Popover as AriaPopover,
  composeRenderProps,
  type DialogTriggerProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import popover from '../_shared/popover.module.css';

/** Wraps the trigger and the `Popover`. Any pressable element, such as a `Button`, can be the trigger. */
export function PopoverTrigger(props: DialogTriggerProps) {
  return <DialogTrigger {...props} />;
}

export type PopoverProps = Omit<ComponentProps<typeof AriaPopover>, 'children'> & {
  children?: ReactNode;
  /** Names the popover for screen readers. Give it this or `aria-labelledby`. */
  'aria-label'?: string;
  'aria-labelledby'?: string;
};

export function Popover({
  className,
  children,
  offset = 8,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  ...props
}: PopoverProps) {
  return (
    <AriaPopover
      data-slot="popover"
      {...props}
      offset={offset}
      className={composeRenderProps(className, (className) => cx(popover.root, popover.panel, className))}
    >
      <Dialog
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        data-slot="popover-dialog"
        className={popover.dialog}
      >
        {children}
      </Dialog>
    </AriaPopover>
  );
}

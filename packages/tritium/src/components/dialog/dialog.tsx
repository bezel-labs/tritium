'use client';

import type { ComponentProps } from 'react';
import { DialogTrigger as AriaDialogTrigger, Heading, type DialogTriggerProps } from 'react-aria-components';
import { cx } from '../_shared/cx';
import { ModalDialog, type ModalDialogProps, type ModalSize } from '../_shared/modal-dialog';
import styles from './dialog.module.css';

export type { ModalSize as DialogSize };

/**
 * Wraps the trigger and the `Dialog`. Any pressable element, such as a `Button`, can be the
 * trigger. Inside a dialog, a `Button` with `slot="close"` closes it.
 */
export function DialogTrigger(props: DialogTriggerProps) {
  return <AriaDialogTrigger {...props} />;
}

export type DialogProps = Omit<ModalDialogProps, 'placement'>;

/** A modal window over the page. It needs a `DialogTitle` (or an `aria-label`). */
export function Dialog(props: DialogProps) {
  return <ModalDialog {...props} placement="center" />;
}

export function DialogHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="dialog-header" {...props} className={cx(styles.header, className)} />;
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof Heading>) {
  return (
    <Heading data-slot="dialog-title" slot="title" level={2} {...props} className={cx(styles.title, className)} />
  );
}

export function DialogDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p data-slot="dialog-description" {...props} className={cx(styles.description, className)} />;
}

export function DialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="dialog-footer" {...props} className={cx(styles.footer, className)} />;
}

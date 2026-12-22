'use client';

import type { ReactNode } from 'react';
import {
  Dialog as AriaDialog,
  Modal,
  ModalOverlay,
  type DialogRenderProps,
} from 'react-aria-components';
import { cx } from './cx';
import styles from './modal.module.css';

const SIZE_CLASS = { sm: styles.sizeSm, default: undefined, lg: styles.sizeLg } as const;

export type ModalPlacement = 'center' | 'left' | 'right' | 'top' | 'bottom';
export type ModalSize = 'sm' | 'default' | 'lg';

export type ModalDialogProps = {
  /** Where the panel sits: centered for a dialog, or against an edge for a sheet. */
  placement: ModalPlacement;
  size?: ModalSize;
  /** Controlled open state. Not needed inside a `DialogTrigger`. */
  isOpen?: boolean;
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** Whether clicking outside closes it. */
  isDismissable?: boolean;
  /** Stops Escape from closing it. */
  isKeyboardDismissDisabled?: boolean;
  /** `alertdialog` for a dialog that needs an explicit answer. */
  role?: 'dialog' | 'alertdialog';
  className?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  children: ReactNode | ((renderProps: DialogRenderProps) => ReactNode);
};

// The overlay, panel and dialog shared by Dialog, Alert Dialog, Sheet and Drawer.
export function ModalDialog({
  placement,
  size = 'default',
  isOpen,
  defaultOpen,
  onOpenChange,
  isDismissable = true,
  isKeyboardDismissDisabled,
  role,
  className,
  children,
  ...aria
}: ModalDialogProps) {
  return (
    <ModalOverlay
      isOpen={isOpen}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      isDismissable={isDismissable}
      isKeyboardDismissDisabled={isKeyboardDismissDisabled}
      data-slot="modal-overlay"
      className={styles.overlay}
    >
      <Modal
        data-slot="modal"
        data-placement={placement}
        data-size={size}
        className={cx(styles.modal, styles[placement], SIZE_CLASS[size])}
      >
        <AriaDialog
          {...aria}
          role={role}
          data-slot="dialog"
          className={cx(styles.dialog, className)}
        >
          {children}
        </AriaDialog>
      </Modal>
    </ModalOverlay>
  );
}

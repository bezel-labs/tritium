'use client';

import {
  Text,
  UNSTABLE_Toast as Toast,
  UNSTABLE_ToastContent as ToastContent,
  UNSTABLE_ToastRegion as ToastRegion,
} from 'react-aria-components';
import { Button } from '../button/button';
import { toastQueue, type ToastVariant } from './toast-queue';
import { cx } from '../_shared/cx';
import styles from './toast.module.css';

const VARIANT_CLASS: Record<ToastVariant, string | undefined> = {
  default: undefined,
  success: styles.success,
  info: styles.info,
  warning: styles.warning,
  destructive: styles.destructive,
};

export type ToasterProps = {
  /** Names the region for screen reader users. */
  'aria-label'?: string;
};

/**
 * Renders the toasts. Put one near the root of the app, then call `toast()` from anywhere.
 * Toasts pause their timer while hovered or focused, and F6 moves keyboard focus into the region.
 */
export function Toaster({ 'aria-label': ariaLabel = 'Notifications' }: ToasterProps) {
  return (
    <ToastRegion data-slot="toast-region" queue={toastQueue} aria-label={ariaLabel} className={styles.root}>
      {({ toast }) => (
        <Toast
          data-slot="toast"
          data-variant={toast.content.variant ?? 'default'}
          toast={toast}
          className={cx(styles.toast, VARIANT_CLASS[toast.content.variant ?? 'default'])}
        >
          <ToastContent data-slot="toast-content" className={styles.content}>
            <Text slot="title" data-slot="toast-title" className={styles.title}>
              {toast.content.title}
            </Text>
            {toast.content.description != null && (
              <Text slot="description" data-slot="toast-description" className={styles.description}>
                {toast.content.description}
              </Text>
            )}
          </ToastContent>
          <Button data-slot="toast-close" slot="close" variant="ghost" size="xs" isIconOnly aria-label="Dismiss">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
            </svg>
          </Button>
        </Toast>
      )}
    </ToastRegion>
  );
}

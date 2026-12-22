'use client';

import type { ComponentProps } from 'react';
import { Disclosure, DisclosurePanel, composeRenderProps } from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './collapsible.module.css';

export type CollapsibleProps = ComponentProps<typeof Disclosure>;

/**
 * A single section that expands and collapses. Put a `Button` with `slot="trigger"` and a
 * `CollapsiblePanel` inside it.
 */
export function Collapsible({ className, ...props }: CollapsibleProps) {
  return (
    <Disclosure
      data-slot="collapsible"
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.root, className))}
    />
  );
}

export type CollapsiblePanelProps = ComponentProps<typeof DisclosurePanel>;

export function CollapsiblePanel({ className, ...props }: CollapsiblePanelProps) {
  return (
    <DisclosurePanel
      data-slot="collapsible-panel"
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.panel, className))}
    />
  );
}

'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Header,
  MenuItem as AriaMenuItem,
  MenuSection as AriaMenuSection,
  Popover as AriaPopover,
  Separator,
  composeRenderProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import listBox from '../_shared/list-box.module.css';
import popover from '../_shared/popover.module.css';
import styles from './menu.module.css';

export type MenuItemProps = ComponentProps<typeof AriaMenuItem> & {
  /** `destructive` colors the item for actions that delete or can't be undone. */
  variant?: 'default' | 'destructive';
  /** Content before the label, usually an icon. */
  startContent?: ReactNode;
  /** A keyboard shortcut hint shown at the end, for example `⌘K`. It is a label only and does not bind the keys. */
  shortcut?: string;
};

/** An item in a `DropdownMenu` or `ContextMenu`. Give it an `onAction`, or an `href` to make it a link. */
export function MenuItem({
  className,
  children,
  textValue,
  variant = 'default',
  startContent,
  shortcut,
  ...props
}: MenuItemProps) {
  const base = cx(listBox.item, styles.item, variant === 'destructive' && styles.destructive);
  return (
    <AriaMenuItem
      data-slot="menu-item"
      data-variant={variant}
      {...props}
      // React Aria reads typeahead text from plain string children, and ours are wrapped.
      textValue={
        textValue ?? (typeof children === 'string' || typeof children === 'number' ? String(children) : undefined)
      }
      className={composeRenderProps(className, (className) => cx(base, className))}
      children={composeRenderProps(children, (children, { isSelected }) => (
        <>
          {startContent != null && (
            <span data-slot="menu-item-icon" className={styles.icon}>
              {startContent}
            </span>
          )}
          <span data-slot="menu-item-label" className={styles.label}>
            {children}
          </span>
          {shortcut != null && (
            <span data-slot="menu-item-shortcut" className={styles.shortcut}>
              {shortcut}
            </span>
          )}
          {isSelected && (
            <svg
              data-slot="menu-item-check"
              className={listBox.itemCheck}
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </>
      ))}
    />
  );
}

export type MenuSectionProps = Omit<ComponentProps<typeof AriaMenuSection>, 'children'> & {
  children?: ReactNode;
  /** A heading for the group. Without one, pass an `aria-label`. */
  title?: ReactNode;
};

/** A labelled group of items. */
export function MenuSection({ className, title, children, ...props }: MenuSectionProps) {
  return (
    <AriaMenuSection data-slot="menu-section" {...props} className={className}>
      {title != null && (
        <Header data-slot="menu-header" className={styles.header}>
          {title}
        </Header>
      )}
      {children}
    </AriaMenuSection>
  );
}

/** A thin line between groups of items. */
export function MenuSeparator() {
  return <Separator data-slot="menu-separator" className={styles.separator} />;
}

/**
 * The popover a menu opens in: the shared popover surface, at least as wide as its trigger.
 * Used by Dropdown Menu, Context Menu and Menubar; not part of the public API.
 */
export function MenuPopover({ className, ...props }: ComponentProps<typeof AriaPopover>) {
  return (
    <AriaPopover
      {...props}
      className={composeRenderProps(className, (className) => cx(popover.root, styles.popover, className))}
    />
  );
}

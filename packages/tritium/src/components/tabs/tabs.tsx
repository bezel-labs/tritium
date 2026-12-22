'use client';

import type { ComponentProps } from 'react';
import {
  Tab as AriaTab,
  TabList as AriaTabList,
  TabPanel as AriaTabPanel,
  Tabs as AriaTabs,
  composeRenderProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './tabs.module.css';

export type TabsVariant = 'default' | 'line';

export type TabsProps = ComponentProps<typeof AriaTabs> & {
  /** `default` is a segmented control; `line` underlines the selected tab. */
  variant?: TabsVariant;
};

export function Tabs({ className, variant = 'default', ...props }: TabsProps) {
  const base = cx(styles.root, styles[variant]);
  return (
    <AriaTabs
      data-slot="tabs"
      data-variant={variant}
      {...props}
      className={composeRenderProps(className, (className) => cx(base, className))}
    />
  );
}

export type TabListProps<T extends object> = ComponentProps<typeof AriaTabList<T>>;

/** The row of tabs. Give it an `aria-label`. */
export function TabList<T extends object>({ className, ...props }: TabListProps<T>) {
  return (
    <AriaTabList
      data-slot="tabs-list"
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.list, className))}
    />
  );
}

export type TabProps = ComponentProps<typeof AriaTab>;

export function Tab({ className, ...props }: TabProps) {
  return (
    <AriaTab
      data-slot="tabs-tab"
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.tab, className))}
    />
  );
}

export type TabPanelProps = ComponentProps<typeof AriaTabPanel>;

export function TabPanel({ className, ...props }: TabPanelProps) {
  return (
    <AriaTabPanel
      data-slot="tabs-panel"
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.panel, className))}
    />
  );
}

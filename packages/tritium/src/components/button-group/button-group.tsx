'use client';

import type { ComponentProps } from 'react';
import { Group, composeRenderProps } from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './button-group.module.css';

export type ButtonGroupProps = ComponentProps<typeof Group> & {
  /** Direction the buttons are laid out in. */
  orientation?: 'horizontal' | 'vertical';
};

export function ButtonGroup({ className, orientation = 'horizontal', ...props }: ButtonGroupProps) {
  const base = cx(styles.root, styles[orientation]);
  return (
    <Group
      data-slot="button-group"
      data-orientation={orientation}
      {...props}
      className={composeRenderProps(className, (className) => cx(base, className))}
    />
  );
}

'use client';

import type { ComponentProps } from 'react';
import { Separator as AriaSeparator } from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './separator.module.css';

export type SeparatorProps = ComponentProps<typeof AriaSeparator>;

export function Separator({ className, orientation = 'horizontal', ...props }: SeparatorProps) {
  return (
    <AriaSeparator
      data-slot="separator"
      data-orientation={orientation}
      {...props}
      orientation={orientation}
      className={cx(styles.root, styles[orientation], className)}
    />
  );
}

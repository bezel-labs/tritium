'use client';

import type { ComponentProps } from 'react';
import { Switch as AriaSwitch, composeRenderProps } from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './switch.module.css';

export type SwitchSize = 'sm' | 'default';

export type SwitchProps = ComponentProps<typeof AriaSwitch> & {
  size?: SwitchSize;
};

export function Switch({ className, children, size = 'default', ...props }: SwitchProps) {
  const base = cx(styles.root, size === 'sm' && styles.sizeSm);
  return (
    <AriaSwitch
      data-slot="switch"
      data-size={size}
      {...props}
      children={composeRenderProps(children, (children) => (
        <>
          <span data-slot="switch-track" className={styles.track} aria-hidden="true">
            <span data-slot="switch-thumb" className={styles.thumb} />
          </span>
          {children != null && <span data-slot="switch-label">{children}</span>}
        </>
      ))}
      className={composeRenderProps(className, (className) => cx(base, className))}
    />
  );
}

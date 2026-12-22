'use client';

import type { ComponentProps } from 'react';
import { Keyboard } from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './kbd.module.css';

export type KbdProps = ComponentProps<typeof Keyboard>;

export function Kbd({ className, ...props }: KbdProps) {
  return <Keyboard data-slot="kbd" {...props} className={cx(styles.root, className)} />;
}

export type KbdGroupProps = ComponentProps<'span'>;

/** Lays out several keys in a row, for example ⌘ + K. */
export function KbdGroup({ className, ...props }: KbdGroupProps) {
  return <span data-slot="kbd-group" {...props} className={cx(styles.group, className)} />;
}

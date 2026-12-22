'use client';

import type { ComponentProps } from 'react';
import { Form as AriaForm } from 'react-aria-components';
import { cx } from '../_shared/cx';
import styles from './form.module.css';

export type FormProps = ComponentProps<typeof AriaForm>;

export function Form({ className, ...props }: FormProps) {
  return <AriaForm data-slot="form" {...props} className={cx(styles.root, className)} />;
}

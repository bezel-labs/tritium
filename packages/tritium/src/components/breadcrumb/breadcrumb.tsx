'use client';

import type { ComponentProps, ReactNode } from 'react';
import {
  Breadcrumb as AriaBreadcrumb,
  Breadcrumbs as AriaBreadcrumbs,
  composeRenderProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import { Link } from '../link/link';
import styles from './breadcrumb.module.css';

export type BreadcrumbsProps<T extends object> = ComponentProps<typeof AriaBreadcrumbs<T>>;

/** The trail. The last `Breadcrumb` is treated as the current page. Give it an `aria-label`, for example "Breadcrumbs". */
export function Breadcrumbs<T extends object>({ className, ...props }: BreadcrumbsProps<T>) {
  return <AriaBreadcrumbs data-slot="breadcrumbs" {...props} className={cx(styles.root, className)} />;
}

export type BreadcrumbProps = Omit<ComponentProps<typeof AriaBreadcrumb>, 'children'> & {
  /** Where the crumb links to. The current (last) crumb is not a link. */
  href?: string;
  children?: ReactNode;
};

export function Breadcrumb({ className, href, children, ...props }: BreadcrumbProps) {
  return (
    <AriaBreadcrumb
      data-slot="breadcrumb"
      {...props}
      className={composeRenderProps(className, (className) => cx(styles.item, className))}
    >
      <Link variant="muted" href={href}>
        {children}
      </Link>
    </AriaBreadcrumb>
  );
}

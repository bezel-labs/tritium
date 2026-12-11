'use client';

import type { ReactNode } from 'react';
import { Link as AriaLink } from 'react-aria-components';

/** The site's action: a fully rounded link. Showcased Tritium components keep their own shapes. */
export function Pill({ href, solid, children }: { href: string; solid?: boolean; children: ReactNode }) {
  const external = href.startsWith('http');
  return (
    <AriaLink
      href={href}
      className={solid ? 'pill pill--solid' : 'pill'}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </AriaLink>
  );
}

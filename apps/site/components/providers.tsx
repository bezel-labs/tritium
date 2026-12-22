'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { RouterProvider } from 'react-aria-components';

declare module 'react-aria-components' {
  interface RouterConfig {
    routerOptions: NonNullable<Parameters<ReturnType<typeof useRouter>['push']>[1]>;
  }
}

/** Tritium Pro (/pro/…) is a separate app on the same domain, so it needs a full page load. */
const isProPath = (href: string) => /^\/pro(?:[/?#]|$)/.test(href);

/** Lets Tritium's links (React Aria) navigate with the Next.js router instead of full page loads. */
export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();
  return (
    <RouterProvider
      navigate={(href, options) => (isProPath(href) ? window.location.assign(href) : router.push(href, options))}
    >
      {children}
    </RouterProvider>
  );
}

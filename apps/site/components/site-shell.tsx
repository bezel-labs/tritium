'use client';

import { SidebarInset, SidebarProvider } from '@bezel-labs/tritium';
import type { ReactNode } from 'react';
import { SiteHeader } from './site-header';
import { SiteSidebar } from './site-sidebar';

/** Header across the top, the page list on the left, the page on the right. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider shortcut={null} className="site-shell">
      <SiteHeader />
      <div className="site-body">
        <SiteSidebar />
        <SidebarInset className="site-main">{children}</SidebarInset>
      </div>
    </SidebarProvider>
  );
}

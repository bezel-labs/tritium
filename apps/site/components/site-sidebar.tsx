'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@bezel-labs/tritium';
import { usePathname } from 'next/navigation';
import { NAV } from '@/lib/nav';

/** Every page in the site, always shown on wide screens; a sheet from the header's menu button on small ones. */
export function SiteSidebar() {
  const pathname = usePathname();
  return (
    <Sidebar aria-label="Documentation" collapsible="offcanvas" className="site-sidebar">
      <SidebarContent>
        {NAV.map((section) => (
          <SidebarGroup key={section.label}>
            <SidebarGroupLabel>{section.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton href={item.href} size="sm" isActive={pathname === item.href}>
                      {item.label}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}

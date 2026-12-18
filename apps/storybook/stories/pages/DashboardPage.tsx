import { useState, useEffect } from 'react';
import {
  SidebarProvider,
  useSidebar,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  Avatar,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  MenuItem,
  Breadcrumbs,
  Breadcrumb,
  TextField,
  Kbd,
  Badge,
  Dialog,
  DialogTitle,
  Switch,
} from '@bezel-labs/tritium';
import { Brand } from './Brand';
import { Listening, Metrics } from './Listening';
import { CatalogResults } from './Catalog';

const links = [
  ['Overview', 'overview', 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
  ['Listening history', 'audience', 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0'],
  ['Devices', 'devices', 'M5 3h14v18H5zM10 18h4'],
  ['Top tracks', 'tracks', 'M9 17V5l11-2v12M9 17a3 3 0 1 1-3-3h3M20 15a3 3 0 1 1-3-3h3'],
  ['Top podcasts', 'shows', 'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v4'],
  ['Recent plays', 'recent', 'M3 6h18M3 12h12M3 18h8'],
  ['Settings', 'settings', 'M3 6h18M3 18h18M9 3v6M15 15v6'],
];
function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ block: 'start' });
}
function DashboardSidebar({
  bordered,
  active,
  onNavigate,
}: {
  bordered?: boolean;
  active: string;
  onNavigate: (label: string, id: string) => void;
}) {
  const { setOpenMobile } = useSidebar();
  return (
    <Sidebar bordered={bordered} aria-label="Waveform" collapsible="icon">
      <SidebarHeader>
        <Brand />
      </SidebarHeader>
      <SidebarContent>
        {['Analytics', 'Library'].map((group, n) => (
          <SidebarGroup key={group}>
            <SidebarGroupLabel>{group}</SidebarGroupLabel>
            <SidebarMenu>
              {(n === 0 ? links.slice(0, 3) : links.slice(3)).map(([label, id, path]) => (
                <SidebarMenuItem key={label}>
                  <SidebarMenuButton
                    tooltip={label}
                    isActive={active === label}
                    icon={
                      <svg
                        aria-hidden="true"
                        width="var(--size-4)"
                        height="var(--size-4)"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="var(--border-2)"
                        strokeLinecap="round"
                      >
                        <path d={path} />
                      </svg>
                    }
                    onPress={() => {
                      setOpenMobile(false);
                      onNavigate(label, id);
                    }}
                  >
                    {label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <div className="wave-inline">
          <Avatar fallback="AM" />
          Alex Morgan
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export function DashboardPage({
  withSidebar = true,
  bordered,
}: {
  withSidebar?: boolean;
  bordered?: boolean;
}) {
  const [expanded, setExpanded] = useState(withSidebar);
  const [tick, setTick] = useState(0);
  const [live, setLive] = useState(true);
  const [settings, setSettings] = useState(false);
  const [active, setActive] = useState('Overview');
  const [query, setQuery] = useState('');
  useEffect(() => {
    if (!live || !expanded) return;
    const timer = setInterval(() => setTick((n) => n + 1), 1800);
    return () => clearInterval(timer);
  }, [live, expanded]);
  useEffect(() => {
    function search(e: KeyboardEvent) {
      if (
        expanded &&
        e.key === '/' &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('.wave-search input')?.focus();
      }
    }
    window.addEventListener('keydown', search);
    return () => window.removeEventListener('keydown', search);
  }, [expanded]);
  return (
    <SidebarProvider className="wave wave-dashboard">
      {withSidebar && (
        <DashboardSidebar
          bordered={bordered}
          active={active}
          onNavigate={(label, id) => {
            if (id === 'settings') {
              setSettings(true);
              return;
            }
            setActive(label);
            setQuery('');
            requestAnimationFrame(() => scrollToSection(id));
          }}
        />
      )}
      <SidebarInset>
        {!withSidebar && (
          <div className="wave-row wave-preview-bar">
            <Brand />
            <Button
              variant="outline"
              size="sm"
              aria-expanded={expanded}
              onPress={() => {
                setExpanded(!expanded);
                setQuery('');
              }}
            >
              {expanded ? 'Show summary' : 'Explore dashboard'}
            </Button>
          </div>
        )}
        {expanded && (
          <header className="wave-bar" id="overview">
            {withSidebar && <SidebarTrigger />}
            <Breadcrumbs
              aria-label="Dashboard"
              onAction={() => {
                setActive('Overview');
                setQuery('');
                scrollToSection('overview');
              }}
            >
              <Breadcrumb id="overview-link" href="#overview">
                Analytics
              </Breadcrumb>
              <Breadcrumb>{query ? 'Search results' : active}</Breadcrumb>
            </Breadcrumbs>
            <TextField
              aria-label="Search catalog"
              className="wave-search"
              placeholder="Search tracks, artists, shows…"
              value={query}
              onChange={setQuery}
              endContent={<Kbd>/</Kbd>}
            />
            <DropdownMenu>
              <Button aria-label="Notifications" variant="ghost">
                <svg
                  aria-hidden="true"
                  width="var(--size-4)"
                  height="var(--size-4)"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="var(--border-2)"
                >
                  <path d="M4 18l2-5V9a6 6 0 0 1 12 0v4l2 5zM10 21h4" />
                </svg>
                <Badge>3</Badge>
              </Button>
              <DropdownMenuContent
                aria-label="Notifications"
                onAction={(id) => {
                  setActive(links.find((link) => link[1] === id)?.[0] ?? 'Overview');
                  setQuery('');
                  requestAnimationFrame(() => scrollToSection(String(id)));
                }}
              >
                <MenuItem id="tracks">Hours of Blue reached #1</MenuItem>
                <MenuItem id="shows">New episode of Soft Focus</MenuItem>
                <MenuItem id="recent">New listeners in Seoul</MenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>
        )}
        <div className="wave-stack wave-content">
          {expanded && !query && <Metrics tick={tick} />}
          <div id="audience" hidden={!!query}>
            <Listening />
          </div>
          {expanded && (
            <CatalogResults
              query={query}
              tick={tick}
              live={live}
              clear={() => {
                setQuery('');
                document.querySelector<HTMLInputElement>('.wave-search input')?.focus();
              }}
            />
          )}
        </div>
      </SidebarInset>
      <Dialog isOpen={settings} onOpenChange={setSettings}>
        <DialogTitle>Settings</DialogTitle>
        <Switch isSelected={live} onChange={setLive}>
          Live stream counts
        </Switch>
        <Button onPress={() => setSettings(false)}>Done</Button>
      </Dialog>
    </SidebarProvider>
  );
}

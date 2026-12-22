'use client';

import { SidebarTrigger } from '@bezel-labs/tritium';
import { usePathname } from 'next/navigation';
import { Link as AriaLink } from 'react-aria-components';
import { GITHUB_URL, STORYBOOK_URL } from '@/lib/site';
import { ArrowUpRight, GitHubIcon, TritiumMark, TritiumWordmark } from './icons';
import { ThemeSwitcher } from './theme-switcher';

const LINKS = [
  { href: '/docs/introduction', label: 'Docs', match: '/docs' },
  { href: '/foundations/colors', label: 'Foundations', match: '/foundations' },
  { href: '/components/accordion', label: 'Components', match: '/components' },
  { href: '/pro/pricing', label: 'Pricing', match: '/pro' },
];

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="site-header__start">
        <SidebarTrigger className="site-header__menu" aria-label="Open navigation" />
        <AriaLink href="/" className="site-logo" aria-label="Tritium home">
          <TritiumMark className="site-logo__mark" />
          <TritiumWordmark className="site-logo__word" />
        </AriaLink>
      </div>
      <nav aria-label="Main" className="site-header__nav">
        {LINKS.map(({ href, label, match }) => {
          const current = pathname.startsWith(match);
          return (
            <AriaLink key={href} href={href} className="site-nav-link" aria-current={current ? 'page' : undefined}>
              {label}
            </AriaLink>
          );
        })}
      </nav>
      <div className="site-header__end">
        <ThemeSwitcher />
        <AriaLink href={STORYBOOK_URL} target="_blank" rel="noreferrer" className="pill pill--solid pill--sm">
          Storybook <ArrowUpRight width={14} height={14} />
        </AriaLink>
        <AriaLink href={GITHUB_URL} target="_blank" rel="noreferrer" className="site-icon-link" aria-label="Tritium on GitHub">
          <GitHubIcon width={18} height={18} />
        </AriaLink>
      </div>
    </header>
  );
}

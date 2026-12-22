'use client';

import {
  Avatar,
  Badge,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Kbd,
  Meter,
  Select,
  SelectItem,
  Slider,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  TabList,
  Tabs,
  TextField,
  Toggle,
  ToggleGroup,
} from '@bezel-labs/tritium';
import type { ComponentType, CSSProperties, ReactNode, SVGProps } from 'react';
import { Link as AriaLink } from 'react-aria-components';
import { GITHUB_URL, STORYBOOK_URL } from '@/lib/site';
import { ContextScope } from '../context-scope';
import { Pill } from '../pill';
import { useTheme } from '../use-context';
import { AccessIcon, AgentIcon, ArrowRight, CssIcon, GitHubIcon, TokenIcon, TritiumMark, TritiumWordmark } from '../icons';
import { ContextCard, ContrastCard, SemanticColorsCard, TryTokenCard } from './token-cards';
import { asStyle, previewVars, usePreview } from './token-preview';
import { BezelSection } from './bezel-section';

/** The landing page. Every control on it is a Tritium component, so it is also the live example. */
export function Landing({ componentCount }: { componentCount: number }) {
  // A token preview from the hero card or the playground applies to the whole landing page.
  const preview = usePreview();
  return (
    <div className="landing" style={asStyle(previewVars(preview))}>
      <Hero />
      <Sheet componentCount={componentCount} />
      <BezelSection />
      <Principles />
      <Discover />
      <ProTeaser />
      <SiteFooter />
    </div>
  );
}

// ---------- Hero ----------

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__wordmark" aria-hidden="true" />
      <div className="hero__side hero__side--start">
        <div className="hero__float" style={{ '--i': 0 } as CSSProperties}>
          <SemanticColorsCard />
        </div>
        <div className="hero__float hero__float--tuck" style={{ '--i': 2 } as CSSProperties}>
          <TryTokenCard />
        </div>
      </div>

      <div className="hero__center">
        <h1 id="hero-title" className="hero__title">
          <span className="visually-hidden">Tritium: </span>
          React components that wear
          <strong> your design tokens</strong>
        </h1>
        <div className="hero__actions">
          <Pill href="/docs/introduction" solid>
            Get started
          </Pill>
          <Pill href="/components/accordion">Browse components</Pill>
        </div>
        <p className="hero__meta">
          Early access, 0.1 · Built on <a href="https://react-aria.adobe.com/">React Aria</a> and{' '}
          <a href="https://bezel.new">Bezel</a> tokens
        </p>
      </div>

      <div className="hero__side hero__side--end">
        <div className="hero__float" style={{ '--i': 1 } as CSSProperties}>
          <ContextCard />
        </div>
        <div className="hero__float hero__float--tuck" style={{ '--i': 3 } as CSSProperties}>
          <ContrastCard />
        </div>
      </div>
    </section>
  );
}

// ---------- The raised sheet: the library, its themes, its foundations ----------

const RAMPS = ['sky-blue', 'emerald-green', 'electric-violet', 'deep-orange', 'hot-pink', 'lime-green'] as const;
const STEPS = [100, 300, 500, 700, 900] as const;
const RADII = ['xs', 'md', 'xl', '3xl', 'full'] as const;
const FACES = [
  { name: 'Sans', variable: '--font-sans' },
  { name: 'Serif', variable: '--font-serif' },
  { name: 'Mono', variable: '--font-mono' },
] as const;

function Sheet({ componentCount }: { componentCount: number }) {
  const { themes } = useTheme();
  return (
    <section className="sheet" aria-labelledby="sheet-title">
      <div className="bento">
        <div className="bento__intro">
          <h2 id="sheet-title">Edit a token and every component follows</h2>
          <p>
            Tritium reads its colors, sizes, radii and fonts from your Bezel project, separately for each context you
            define, such as light and dark.
          </p>
        </div>

        <Panel
          className="bento__wall"
          title={`${componentCount} components, all live`}
          link={{ href: '/components/accordion', label: 'Browse all' }}
        >
          <ComponentWall />
        </Panel>

        <Panel
          className="bento__themes"
          title="One card, every context"
          text="Compare the same card across your Bezel themes. Each theme inherits any tokens it leaves unchanged."
          link={{ href: '/foundations/colors', label: 'See the colors' }}
        >
          <div className="context-pair">
            {themes.map(({ id: name, label }) => (
              <ContextScope key={name} context={name} className="context-pair__item">
                <Card className="mini-card">
                  <CardHeader>
                    <CardTitle>Invite</CardTitle>
                    <CardDescription>{label}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button size="sm" isFullWidth>
                      Send invite
                    </Button>
                  </CardContent>
                </Card>
              </ContextScope>
            ))}
          </div>
        </Panel>

        <Panel
          className="bento__foundations"
          title="Foundations from the token file"
          text="Type, radius and color, read live from your Bezel variables."
          link={{ href: '/foundations/colors', label: 'Explore foundations' }}
        >
          <div className="foundation-specimen">
            <div className="foundation-specimen__faces">
              {FACES.map(({ name, variable }) => (
                <span key={name} className="foundation-specimen__face">
                  <span style={{ fontFamily: `var(${variable})` }} aria-hidden="true">
                    Aa
                  </span>
                  <small>{name}</small>
                </span>
              ))}
            </div>
            <div className="foundation-specimen__radii" aria-label="Radius scale" role="img">
              {RADII.map((r) => (
                <span key={r} style={{ borderRadius: `var(--radius-${r})` }} />
              ))}
            </div>
            <div className="foundation-specimen__ramps" role="img" aria-label="Color ramps from the Bezel palette">
              {RAMPS.map((ramp) => (
                <span key={ramp} className="foundation-specimen__ramp">
                  {STEPS.map((step) => (
                    <span key={step} style={{ background: `var(--${ramp}-${step})` }} />
                  ))}
                </span>
              ))}
            </div>
          </div>
        </Panel>
      </div>
    </section>
  );
}

/** A working slice of the library: every control here is the real component. */
function ComponentWall() {
  return (
    <div className="wall">
      <div className="wall__col">
        <Calendar aria-label="Launch date" />
      </div>
      <div className="wall__col">
        <TextField label="Project" defaultValue="Northwind" />
        <Select label="Framework" defaultValue="next">
          <SelectItem id="next">Next.js</SelectItem>
          <SelectItem id="vite">Vite</SelectItem>
          <SelectItem id="react-router">React Router</SelectItem>
        </Select>
        <Slider label="Spacing" defaultValue={60} showOutput />
        <Meter label="Storage used" value={45} showValue />
      </div>
      <div className="wall__col">
        <Tabs>
          <TabList aria-label="Plan">
            <Tab id="team">Team</Tab>
            <Tab id="solo">Solo</Tab>
          </TabList>
        </Tabs>
        <ToggleGroup aria-label="Text formatting" selectionMode="multiple" defaultSelectedKeys={['bold']} size="sm">
          <Toggle id="bold">Bold</Toggle>
          <Toggle id="italic">Italic</Toggle>
          <Toggle id="underline">Underline</Toggle>
        </ToggleGroup>
        <Switch defaultSelected>Notifications</Switch>
        <Checkbox defaultSelected>Remember me</Checkbox>
        <div className="wall__row">
          <Avatar fallback="AL" alt="Ada Lovelace" />
          <Avatar fallback="GH" alt="Grace Hopper" />
          <Avatar fallback="KJ" alt="Katherine Johnson" />
          <Badge>New</Badge>
          <Badge variant="secondary">Beta</Badge>
        </div>
        <div className="wall__row">
          <Button size="sm" variant="outline">
            Cancel
          </Button>
          <Button size="sm">Save</Button>
          <span className="wall__kbd">
            <Kbd>⌘</Kbd>
            <Kbd>S</Kbd>
          </span>
        </div>
      </div>
    </div>
  );
}

function Panel({
  title,
  text,
  link,
  className,
  children,
}: {
  title: string;
  text?: string;
  link: { href: string; label: string };
  className?: string;
  children: ReactNode;
}) {
  return (
    <article className={className ? `panel ${className}` : 'panel'}>
      <header className="panel__head">
        <h3>{title}</h3>
        <AriaLink href={link.href} className="arrow-link">
          {link.label} <ArrowRight width={14} height={14} />
        </AriaLink>
        {text && <p>{text}</p>}
      </header>
      <div className="panel__demo">{children}</div>
    </article>
  );
}

// ---------- Principles row ----------

type Principle = { title: string; text: string; link: string; href: string; icon: ComponentType<SVGProps<SVGSVGElement>>; tone: string };

const PRINCIPLES: Principle[] = [
  {
    title: 'Accessible by construction',
    text: 'Behavior, focus and screen reader support come from React Aria Components.',
    link: 'How it is built',
    href: '/docs/introduction',
    icon: AccessIcon,
    tone: 'primary',
  },
  {
    title: 'Plain CSS, no runtime',
    text: 'Each component ships one scoped CSS Module with stable data-slot hooks you can style. It works without any tokens, and there is no Tailwind or CSS-in-JS to set up.',
    link: 'Install it',
    href: '/docs/installation',
    icon: CssIcon,
    tone: 'secondary',
  },
  {
    title: 'Agent ready',
    text: 'The Bezel MCP server and CLI let agents read and push the tokens Tritium runs on.',
    link: 'Meet Bezel',
    href: 'https://bezel.new',
    icon: AgentIcon,
    tone: 'tertiary',
  },
];

function Principles() {
  return (
    <section className="principles" aria-labelledby="principles-title">
      <div className="principles__lead">
        <h2 id="principles-title">Made for teams on Bezel</h2>
        <p>
          Your Bezel tokens already describe your brand. Tritium builds its components from them, so the tokens stay
          the one place your design is defined.
        </p>
        <span className="principles__icon" data-tone="foreground">
          <TokenIcon width={20} height={20} />
        </span>
      </div>
      <ul className="principles__list">
        {PRINCIPLES.map(({ title, text, link, href, icon: Icon, tone }) => (
          <li key={title} className="principle">
            <span className="principles__icon" data-tone={tone}>
              <Icon width={20} height={20} />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
            <AriaLink
              href={href}
              className="arrow-link"
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {link} <ArrowRight width={14} height={14} />
            </AriaLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------- Closing panel ----------

const team = [
  { id: 1, name: 'Ada Lovelace', role: 'Engineer' },
  { id: 2, name: 'Grace Hopper', role: 'Admiral' },
  { id: 3, name: 'Annie Easley', role: 'Scientist' },
];

function Discover() {
  return (
    <section className="discover" aria-labelledby="discover-title">
      <div className="discover__copy">
        <h2 id="discover-title">Discover the whole library</h2>
        <p>Every component has its own page, with live examples and the code behind them.</p>
        <div className="hero__actions">
          <Pill href="/docs/installation" solid>
            Install Tritium
          </Pill>
          <Pill href="/components/accordion">Browse components</Pill>
        </div>
      </div>
      {/* A fanned stack of live components; decorative here, so it is inert. */}
      <div className="fan" aria-hidden="true" inert>
        <Card className="fan__card fan__card--1">
          <CardContent>
            <Calendar aria-label="Calendar" />
          </CardContent>
        </Card>
        <Card className="fan__card fan__card--2">
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
          </CardHeader>
          <CardContent className="stack">
            <TextField label="Email" defaultValue="ada@example.com" />
            <TextField label="Password" type="password" defaultValue="analytical" />
          </CardContent>
          <CardFooter>
            <Button isFullWidth>Sign in</Button>
          </CardFooter>
        </Card>
        <Card className="fan__card fan__card--3">
          <CardContent>
            <Table aria-label="Team">
              <TableHeader>
                <TableColumn isRowHeader>Name</TableColumn>
                <TableColumn>Role</TableColumn>
              </TableHeader>
              <TableBody>
                {team.map((person) => (
                  <TableRow key={person.id} id={person.id}>
                    <TableCell>{person.name}</TableCell>
                    <TableCell>{person.role}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

// ---------- Tritium Pro ----------

/** Points to the Tritium Pro pages (/pro), which run as their own app on this domain. */
function ProTeaser() {
  return (
    <section className="discover discover--single" aria-labelledby="pro-title">
      <div className="discover__copy">
        <p className="discover__eyebrow">Tritium Pro · Coming soon</p>
        <h2 id="pro-title">More components and complete page blocks</h2>
        <p>
          Pro adds a larger set of components and ready-made blocks, built the same way as this
          library and installed the same way. Join the waitlist to hear when it opens.
        </p>
        <div className="hero__actions">
          <Pill href="/pro/pricing#waitlist" solid>
            Join the waitlist
          </Pill>
          <Pill href="/pro/pricing">See plans</Pill>
        </div>
      </div>
    </section>
  );
}

// ---------- Footer ----------

const FOOTER_LINKS = [
  { href: '/docs/introduction', label: 'Docs' },
  { href: '/foundations/colors', label: 'Foundations' },
  { href: '/components/accordion', label: 'Components' },
  { href: '/pro/pricing', label: 'Pricing' },
  { href: '/docs/code-of-conduct', label: 'Code of conduct' },
  { href: 'https://bezel.new', label: 'Bezel' },
  { href: '/docs/installation', label: 'Install' },
];

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__row">
        <AriaLink href="/" className="site-logo" aria-label="Tritium home">
          <TritiumMark className="site-logo__mark" />
          <TritiumWordmark className="site-logo__word" />
        </AriaLink>
        <nav aria-label="Footer" className="site-footer__links">
          {[...FOOTER_LINKS, { href: STORYBOOK_URL, label: 'Storybook' }].map(({ href, label }) => (
            <AriaLink key={label} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {label}
            </AriaLink>
          ))}
        </nav>
        <AriaLink href={GITHUB_URL} target="_blank" rel="noreferrer" className="site-icon-link site-icon-link--round" aria-label="Tritium on GitHub">
          <GitHubIcon width={16} height={16} />
        </AriaLink>
      </div>
      <div className="site-footer__row site-footer__row--meta">
        <span>Built on Bezel</span>
        <span>MIT licensed · ©2026 Bezel Labs</span>
      </div>
    </footer>
  );
}

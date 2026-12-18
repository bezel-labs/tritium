import { PageText } from './PageText';
import { useState, useSyncExternalStore } from 'react';
import {
  Accordion,
  AccordionItem,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Checkbox,
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DropdownMenu,
  DropdownMenuContent,
  Form,
  MenuItem,
  Link,
  Separator,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
  Select,
  SelectItem,
  Sheet,
  Tabs,
  TabList,
  Tab,
  TabPanel,
  TextField,
  TextareaField,
  Toaster,
  toast,
} from '@bezel-labs/tritium';
import { Brand } from './Brand';
import { DashboardPage } from './DashboardPage';
import { AuthPage } from './AuthPage';
import { Metrics } from './Listening';
import { Catalog } from './Catalog';

const product = { features: 'Features', workflow: 'How it works', pricing: 'Pricing' };
const resources = { example: 'Live example', study: 'Case study', security: 'Security', faq: 'FAQ' };
const roles = {
  Operators: [
    ['Release reports', 'Track the first 24 hours of a release across every market.'],
    ['Audience alerts', 'Get a heads-up when a city starts playing your track on repeat.'],
    ['Shared views', 'Send the label a live report without exporting a spreadsheet.'],
  ],
  Analysts: [
    ['Reusable metrics', 'Define a qualified play once for every report.'],
    ['Query editor', 'Inspect and edit the query behind a chart.'],
    ['Data lineage', 'Trace each total back to the original listening event.'],
  ],
  Admins: [
    ['Team permissions', 'Limit each artist to their own catalog.'],
    ['Brand settings', 'Set type and chart colors for every workspace.'],
    ['Review history', 'See who changed a report and restore earlier versions.'],
  ],
};
const plans = [
  [
    'Starter',
    '$0',
    'For independent artists',
    'One workspace',
    'Daily updates',
    '30 days of history',
    'Start free',
  ],
  [
    'Team',
    '$49',
    'Per seat, per month',
    'Shared dashboards',
    'Live alerts',
    'Unlimited history',
    'Start trial',
  ],
  [
    'Enterprise',
    'Custom',
    'For labels and platforms',
    'Embedded reports',
    'Single sign-on',
    'Dedicated support',
    'Talk to sales',
  ],
];
const faq = [
  ['Which sources can I connect?', 'Import a CSV, connect a warehouse, or stream events from your player.'],
  ['Can I embed a report?', 'Enterprise teams can embed interactive reports in their artist portals.'],
  ['Can I use my own branding?', 'Set a logo, color palette, and typeface in workspace settings.'],
  ['How do I restrict access?', 'Assign roles by label or artist and use single sign-on for your team.'],
  [
    'Can I review generated queries?',
    'Open the query editor to inspect each suggested change before publishing.',
  ],
];
function Demo({ close }: { close: () => void }) {
  return (
    <>
      <DialogHeader>
        <DialogTitle>Request a demo</DialogTitle>
        <DialogDescription>Try the form with sample details. Nothing is sent.</DialogDescription>
      </DialogHeader>
      <Form
        className="wave-stack"
        onSubmit={(event) => {
          event.preventDefault();
          close();
          toast.success('Demo form complete. Nothing was sent.');
        }}
      >
        <TextField label="Name" placeholder="Alex Morgan" isRequired />
        <TextField type="email" label="Work email" placeholder="alex@example.com" isRequired />
        <Select label="Team size" defaultValue="11–50">
          {['1–10', '11–50', '51–200', '201+'].map((size) => (
            <SelectItem id={size} key={size}>
              {size}
            </SelectItem>
          ))}
        </Select>
        <TextareaField label="What would you like to explore?" />
        <Checkbox defaultSelected>Send me product updates</Checkbox>
        <DialogFooter>
          <Button variant="outline" onPress={close}>
            Cancel
          </Button>
          <Button type="submit">Request demo</Button>
        </DialogFooter>
      </Form>
    </>
  );
}
const smallScreen = '(max-width: 600px)';
function subscribeToWidth(onChange: () => void) {
  const query = window.matchMedia(smallScreen);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}
export function MarketingPage() {
  const compact = useSyncExternalStore(
    subscribeToWidth,
    () => window.matchMedia(smallScreen).matches,
    () => false,
  );

  const [notice, setNotice] = useState(true);
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState('');
  const [plan, setPlan] = useState('');
  const close = () => {
    setModal('');
    setPlan('');
  };
  function signup(name = '') {
    setPlan(name);
    setModal('signup');
  }
  const demo = () => setModal('demo');
  return (
    <PageText as="div" className="wave wave-market">
      <Toaster />
      {notice && (
        <div className="wave-notice">
          <Link variant="muted" href="#example">
            Compare music and podcast streams →
          </Link>
          <Button
            size="sm"
            variant="ghost"
            aria-label="Dismiss announcement"
            onPress={() => setNotice(false)}
          >
            ×
          </Button>
        </div>
      )}
      <header className="wave-row">
        <Brand />
        <NavigationMenu aria-label="Main navigation">
          {Object.entries({ Product: product, Resources: resources }).map(([group, items]) => (
            <NavigationMenuItem key={group}>
              <NavigationMenuTrigger label={group}>
                {Object.entries(items).map(([id, text]) => (
                  <NavigationMenuLink key={id} href={'#' + id}>
                    {text}
                  </NavigationMenuLink>
                ))}
              </NavigationMenuTrigger>
            </NavigationMenuItem>
          ))}
          <NavigationMenuItem>
            <NavigationMenuLink href="#pricing">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#study">Case study</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenu>
        <div className="wave-inline">
          <DropdownMenu>
            <Button variant="ghost" aria-label="Account">
              Account
            </Button>
            <DropdownMenuContent aria-label="Account" onAction={(key) => setModal(String(key))}>
              <MenuItem id="login">Sign in</MenuItem>
              <MenuItem id="signup">Create account</MenuItem>
              <MenuItem id="docs">Docs</MenuItem>
              <MenuItem id="status">Status</MenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" onPress={demo}>
            Request demo
          </Button>
          <Button
            className="wave-mobile"
            size="sm"
            variant="outline"
            aria-label="Open menu"
            onPress={() => setMenu(true)}
          >
            <svg
              width="var(--size-4)"
              height="var(--size-4)"
              viewBox="0 0 20 20"
              stroke="currentColor"
              strokeWidth="var(--border-2)"
              aria-hidden="true"
            >
              <path d="M2 5h16M2 10h16M2 15h16" />
            </svg>
          </Button>
        </div>
      </header>
      <Sheet isOpen={menu} onOpenChange={setMenu}>
        <DialogTitle>Waveform</DialogTitle>
        {Object.entries({ ...product, ...resources }).map(([id, text]) => (
          <Button
            key={id}
            variant="ghost"
            onPress={() => {
              setMenu(false);
              document.getElementById(id)?.scrollIntoView();
            }}
          >
            {text}
          </Button>
        ))}
        <Button
          variant="outline"
          onPress={() => {
            setMenu(false);
            setModal('login');
          }}
        >
          Sign in
        </Button>
        <Button
          onPress={() => {
            setMenu(false);
            signup();
          }}
        >
          Create account
        </Button>
      </Sheet>
      <main>
        <section className="wave-hero wave-center">
          <PageText variant="h1" scale={compact ? '9xl' : 'display'}>
            Find the songs your fans play again.
          </PageText>
          <PageText scale="2xl">
            Follow every release from the first stream to the hundredth replay. Share live listening reports
            with artists and labels.
          </PageText>
          <div className="wave-actions">
            <Button size="lg" onPress={() => signup()}>
              Create account →
            </Button>
            <Button
              variant="outline"
              size="lg"
              onPress={() => document.getElementById('example')?.scrollIntoView()}
            >
              View live example
            </Button>
          </div>
        </section>
        <div id="example">
          <DashboardPage withSidebar={false} />
        </div>
        <section className="wave-center">
          <PageText scale="2xl">Used by independent studios and labels</PageText>
          <div className="wave-logos">
            {['Octave', 'FIELDWORK', 'Side A', 'echo.fm', 'Mono'].map((company) => (
              <PageText scale="5xl" key={company}>
                {company}
              </PageText>
            ))}
          </div>
          <div className="wave-logos">
            {[
              ['2.4B', 'Monthly plays'],
              ['84', 'Markets'],
              ['12K', 'Artists'],
            ].map(([value, label]) => (
              <div key={label}>
                <PageText scale="7xl">{value}</PageText>
                <PageText>{label}</PageText>
              </div>
            ))}
          </div>
        </section>
        <Separator />
        <section id="features">
          <PageText variant="h2" scale={compact ? '7xl' : '9xl'}>
            One catalog, three perspectives
          </PageText>
          <Tabs>
            <TabList aria-label="Team role">
              {Object.keys(roles).map((role) => (
                <Tab key={role} id={role}>
                  {role}
                </Tab>
              ))}
            </TabList>
            {Object.entries(roles).map(([role, items]) => (
              <TabPanel key={role} id={role}>
                <div className="wave-three">
                  {items.map(([title, description], i) => (
                    <Card key={title}>
                      <svg
                        aria-hidden="true"
                        className="wave-illustration"
                        viewBox="0 0 240 100"
                        stroke={`var(--chart-${i + 1})`}
                        strokeWidth="var(--border-4)"
                        strokeLinecap="round"
                      >
                        {Array.from({ length: 24 }, (_, n) => {
                          const h = 8 + 35 * Math.abs(Math.sin(((n + 1) * (i + 1)) / 6));
                          return <path key={n} d={`M${5 + n * 10} ${50 - h}v${2 * h}`} />;
                        })}
                      </svg>
                      <CardHeader>
                        <CardTitle>{title}</CardTitle>
                        <CardDescription>{description}</CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </TabPanel>
            ))}
          </Tabs>
        </section>
        <Separator />
        <section id="workflow">
          <PageText variant="h2" scale={compact ? '7xl' : '9xl'}>
            From first play to published report
          </PageText>
          <div className="wave-three">
            {[
              ['Connect', 'Bring in events from your player or warehouse.'],
              ['Explore', 'Ask a question and check the query behind the answer.'],
              ['Publish', 'Share a private link or embed the report in your app.'],
            ].map(([title, detail], i) => (
              <div key={title}>
                <PageText>0{i + 1}</PageText>
                <PageText variant="h3" scale="4xl">
                  {title}
                </PageText>
                <PageText scale="2xl">{detail}</PageText>
              </div>
            ))}
          </div>
        </section>
        <Separator />
        <section className="wave-pair" id="study">
          <div>
            <Badge>Case study · Octave</Badge>
            <PageText variant="h2" scale={compact ? '7xl' : '9xl'}>
              One report for every release
            </PageText>
            <PageText scale="2xl">
              Octave brought five reports together so artists could follow their first week of streams in real
              time.
            </PageText>
            <PageText variant="blockquote" scale="3xl">
              “By the time we got to rehearsal, we already knew which track to add to the set.”
            </PageText>
            <div className="wave-inline">
              <Avatar fallback="SK" />
              Sam Kim · Head of audience
            </div>
            <Button variant="link" onPress={() => setModal('study')}>
              Read the full story →
            </Button>
          </div>
          <div className="wave-stack">
            <Metrics tick={0} compact />
            <Catalog kind="tracks" />
          </div>
        </section>
        <Separator />
        <section id="pricing">
          <PageText variant="h2" scale={compact ? '7xl' : '9xl'}>
            Choose a plan for your team
          </PageText>
          <div className="wave-three">
            {plans.map(([name, price, pitch, ...items], i) => (
              <Card key={name}>
                <CardHeader>
                  <CardTitle>{name}</CardTitle>
                  <CardDescription>{pitch}</CardDescription>
                </CardHeader>
                <CardContent className="wave-stack">
                  <PageText scale="7xl">{price}</PageText>
                  {items.slice(0, -1).map((item) => (
                    <span key={item}>✓ {item}</span>
                  ))}
                  <Button
                    variant={i === 1 ? 'primary' : 'outline'}
                    onPress={i === 2 ? demo : () => signup(name)}
                  >
                    {items.at(-1)}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        <Separator />
        <section id="security">
          <PageText variant="h2" scale={compact ? '7xl' : '9xl'}>
            Keep artist data private
          </PageText>
          <div className="wave-inline">
            {['SOC 2 Type II', 'GDPR', 'HIPAA', 'ISO 27001'].map((title) => (
              <Badge key={title} variant="outline">
                {title}
              </Badge>
            ))}
          </div>
          <div className="wave-three">
            {[
              ['Artist access', 'Artists can only open reports for their own catalog.'],
              ['Encrypted transfers', 'Player events travel over encrypted connections.'],
              ['Audit log', 'Review report exports and changes to team access.'],
            ].map(([title, description]) => (
              <div key={title}>
                <PageText variant="h3" scale="4xl">
                  {title}
                </PageText>
                <PageText scale="2xl">{description}</PageText>
              </div>
            ))}
          </div>
        </section>
        <Separator />
        <section id="faq" className="wave-pair">
          <div>
            <PageText variant="h2" scale={compact ? '7xl' : '9xl'}>
              Common questions
            </PageText>
            <PageText scale="2xl">Get monthly product updates</PageText>
            <Form
              onSubmit={(e) => {
                e.preventDefault();
                e.currentTarget.reset();
                toast.success('Subscription preview complete. No email was saved.');
              }}
            >
              <div className="wave-inline">
                <TextField
                  type="email"
                  isRequired
                  aria-label="Newsletter email"
                  placeholder="you@example.com"
                />
                <Button type="submit">Subscribe</Button>
              </div>
            </Form>
          </div>
          <Accordion>
            {faq.map(([q, a]) => (
              <AccordionItem id={q} key={q} title={q}>
                {a}
              </AccordionItem>
            ))}
          </Accordion>
        </section>
        <Card>
          <CardContent>
            <section className="wave-center wave-end">
              <PageText variant="h2" scale={compact ? '7xl' : '9xl'}>
                Hear what your audience loves.
              </PageText>
              <div className="wave-actions">
                <Button onPress={() => signup()}>Create account</Button>
                <DropdownMenu>
                  <Button variant="outline">Talk to sales ▾</Button>
                  <DropdownMenuContent aria-label="Contact sales" onAction={(key) => setModal(String(key))}>
                    <MenuItem id="email">Email sales</MenuItem>
                    <MenuItem id="demo">Book a call</MenuItem>
                    <MenuItem id="slack">Slack Connect</MenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </section>
          </CardContent>
        </Card>
      </main>
      <footer className="wave-row">
        <div>
          <Brand />
          <PageText scale="2xl">© 2026 Waveform</PageText>
          <Badge variant="secondary">● All systems operational</Badge>
        </div>
        {Object.entries({ Product: product, Resources: resources }).map(([title, links]) => (
          <div key={title} className="wave-stack">
            <PageText scale="4xl">{title}</PageText>
            {Object.entries(links).map(([id, text]) => (
              <Link variant="muted" href={'#' + id} key={id}>
                {text}
              </Link>
            ))}
          </div>
        ))}
      </footer>
      <Dialog
        isOpen={!!modal}
        onOpenChange={(open) => {
          if (!open) close();
        }}
        aria-label="Waveform"
      >
        {modal === 'demo' ? (
          <Demo close={close} />
        ) : modal === 'signup' || modal === 'login' ? (
          <AuthPage plan={plan} initialMode={modal} />
        ) : (
          <>
            <DialogTitle>
              {
                (
                  {
                    docs: 'Getting started',
                    status: 'All systems operational',
                    study: 'Octave’s release week',
                    email: 'Email sales',
                    slack: 'Slack Connect',
                  } as Record<string, string>
                )[modal]
              }
            </DialogTitle>
            <PageText scale="2xl">
              {
                (
                  {
                    docs: 'Connect a source, choose a date range in Listening history, then search the catalog by artist or track.',
                    status: 'Event ingestion, reporting, and embedded charts are available.',
                    study:
                      'Octave joined player events to track IDs, then shared one dashboard with each artist. The team used city rankings to adjust tour dates and replay rates to choose the next single.',
                    email: 'Use the demo form to preview an email introduction.',
                    slack: 'Request a shared Slack channel in the demo form.',
                  } as Record<string, string>
                )[modal]
              }
            </PageText>
            {['email', 'slack'].includes(modal) && (
              <Button size="sm" onPress={demo}>
                Request demo
              </Button>
            )}
            <Button variant="outline" onPress={close}>
              Close
            </Button>
          </>
        )}
      </Dialog>
    </PageText>
  );
}

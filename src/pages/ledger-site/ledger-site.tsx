import { useId, useState, type FormEvent } from 'react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Accordion,
  AccordionItem,
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Form,
  Link,
  Select,
  SelectItem,
  Sheet,
  TextField,
  Toggle,
  ToggleGroup,
  Typography,
} from '../../index';
import { LedgerDashboard, AccountCard, BalanceCard, CategoriesCard } from '../ledger/ledger';
import { accounts, formatMoney, monthSummary } from '../ledger/ledger-data';
import {
  AccountsIcon,
  CheckIcon,
  CloseIcon,
  MenuIcon,
  WalletIcon,
} from '../ledger/ledger-icons';
import {
  benefits,
  faqs,
  features,
  footerGroups,
  navLinks,
  plans,
  type Billing,
  type PlanId,
  type SectionId,
} from './ledger-site-content';
import './ledger-site.css';

/** Scrolls to a section and moves focus to its heading, so keyboard and screen reader users land there too. */
function jumpTo(id: SectionId) {
  document.getElementById(id)?.scrollIntoView();
  document.getElementById(`${id}-title`)?.focus({ preventScroll: true });
}

// ---------- Header ----------

function SiteHeader({ onTryDemo }: { onTryDemo: () => void }) {
  return (
    <header className="ledger-site-header">
      <div className="ledger-site-header__inner">
        <Link href="#top" variant="muted" className="ledger-site-brand" aria-label="Ledger, back to top">
          <span className="ledger-site-brand__icon">
            <WalletIcon />
          </span>
          Ledger
        </Link>

        <nav aria-label="Primary" className="ledger-site-nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link href={`#${link.id}`} variant="muted">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ledger-site-header__actions">
          <Button size="sm" onPress={onTryDemo}>
            Try the demo
          </Button>
          <DialogTrigger>
            <Button className="ledger-site-menu-button" variant="outline" size="sm" isIconOnly aria-label="Open menu">
              <MenuIcon />
            </Button>
            <Sheet side="right" size="sm" className="ledger-site-sheet">
              {({ close }) => (
                <>
                  <DialogHeader className="ledger-site-sheet__header">
                    <DialogTitle>Menu</DialogTitle>
                    <Button slot="close" variant="ghost" size="sm" isIconOnly aria-label="Close menu">
                      <CloseIcon />
                    </Button>
                  </DialogHeader>
                  <nav aria-label="Mobile" className="ledger-site-mobile-nav">
                    <ul>
                      {navLinks.map((link) => (
                        <li key={link.id}>
                          <Link
                            href={`#${link.id}`}
                            variant="muted"
                            onPress={() => {
                              // The sheet unmounts this link on close, so scroll explicitly once it has gone.
                              close();
                              window.setTimeout(() => jumpTo(link.id), 0);
                            }}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                  <Button
                    isFullWidth
                    onPress={() => {
                      close();
                      onTryDemo();
                    }}
                  >
                    Try the demo
                  </Button>
                </>
              )}
            </Sheet>
          </DialogTrigger>
        </div>
      </div>
    </header>
  );
}

// ---------- Hero ----------

function Hero({ onTryDemo }: { onTryDemo: () => void }) {
  return (
    <section className="ledger-site-hero" aria-labelledby="hero-title">
      <div className="ledger-site-hero__copy">
        <Typography variant="h1" id="hero-title" className="ledger-site-hero__title">
          All your money, in one calm view.
        </Typography>
        <Typography variant="lead" className="ledger-site-hero__lead">
          Ledger brings your accounts, spending and balance history together, so you always know where you stand.
        </Typography>
        <div className="ledger-site-hero__actions">
          <Button size="lg" onPress={onTryDemo}>
            Try the demo
          </Button>
          <Button size="lg" variant="outline" onPress={() => jumpTo('features')}>
            See the features
          </Button>
        </div>
        <Typography variant="muted" className="ledger-site-hero__note">
          Ledger is a fictional product. Everything here is mock data, built from real Tritium components.
        </Typography>
      </div>

      {/* A look at the real dashboard. It is inert, so it adds no tab stops; the live one is in the demo section. */}
      <div
        className="ledger-site-preview"
        role="img"
        aria-label="Preview of the Ledger dashboard, with account balances, monthly income and spending, and a balance chart."
      >
        <div className="ledger-site-preview__frame" inert>
          <LedgerDashboard height="100%" headingLevel={3} shortcut={null} embedded />
        </div>
      </div>
    </section>
  );
}

// ---------- Features ----------

function SectionHeading({
  id,
  title,
  children,
}: {
  id: SectionId;
  title: string;
  children?: string;
}) {
  return (
    <div className="ledger-site-section__header">
      <Typography variant="h2" id={`${id}-title`} tabIndex={-1}>
        {title}
      </Typography>
      {children && <Typography variant="lead">{children}</Typography>}
    </div>
  );
}

function Features() {
  const novemberSpending = monthSummary('2026-11').spendingCents;
  const visuals = {
    accounts: (
      <div className="ledger-site-visual-grid">
        {accounts.slice(0, 2).map((account) => (
          <AccountCard key={account.id} account={account} />
        ))}
      </div>
    ),
    spending: <CategoriesCard monthKey="2026-11" spendingCents={novemberSpending} headingLevel={4} />,
    balance: <BalanceCard headingLevel={4} />,
  };

  return (
    <section id="features" className="ledger-site-section" aria-labelledby="features-title">
      <SectionHeading id="features" title="Everything you need to understand your money">
        Three views, one set of numbers. Everything below is drawn from the same mock data as the demo.
      </SectionHeading>

      <div className="ledger-site-features">
        {features.map((feature) => (
          <article key={feature.id} className="ledger-site-feature">
            <div className="ledger-site-feature__copy">
              <Typography variant="h3">{feature.title}</Typography>
              <Typography variant="p">{feature.body}</Typography>
            </div>
            <div className="ledger-embed ledger-site-feature__visual">{visuals[feature.id]}</div>
          </article>
        ))}
      </div>

      <ul className="ledger-site-benefits" aria-label="More features">
        {benefits.map((benefit) => (
          <li key={benefit.id} className="ledger-site-benefit">
            <Typography variant="large" as="h3">
              {benefit.title}
            </Typography>
            <Typography variant="muted">{benefit.body}</Typography>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------- Pricing ----------

function Pricing({ onChoosePlan }: { onChoosePlan: (plan: PlanId) => void }) {
  const [billing, setBilling] = useState<Billing>('monthly');
  return (
    <section id="pricing" className="ledger-site-section" aria-labelledby="pricing-title">
      <SectionHeading id="pricing" title="Simple, demo pricing">
        These prices are made up. There is no checkout, and nothing here can be bought.
      </SectionHeading>

      <ToggleGroup
        aria-label="Billing period"
        className="ledger-site-billing"
        selectionMode="single"
        disallowEmptySelection
        selectedKeys={[billing]}
        onSelectionChange={(keys) => setBilling(keys.has('annual') ? 'annual' : 'monthly')}
      >
        <Toggle id="monthly">Monthly</Toggle>
        <Toggle id="annual">Annual (save up to 25%)</Toggle>
      </ToggleGroup>

      <ul className="ledger-site-plans">
        {plans.map((plan) => {
          const price = plan.price[billing];
          return (
            <li key={plan.id}>
              <Card className="ledger-site-plan" data-popular={plan.popular || undefined}>
                <CardHeader>
                  <CardTitle role="heading" aria-level={3}>
                    {plan.name}
                  </CardTitle>
                  <CardDescription>{plan.tagline}</CardDescription>
                  {plan.popular && (
                    <CardAction>
                      <Badge>Most popular</Badge>
                    </CardAction>
                  )}
                </CardHeader>
                <CardContent className="ledger-site-plan__body">
                  <p className="ledger-site-plan__price">
                    <span className="ledger-site-plan__amount">{formatMoney(price * 100).replace('.00', '')}</span>
                    <span className="ledger-site-plan__unit"> per month</span>
                  </p>
                  <p className="ledger-site-plan__billing">
                    {price === 0
                      ? 'Free, no card needed'
                      : billing === 'annual'
                        ? `Billed annually, ${formatMoney(price * 1200).replace('.00', '')} a year`
                        : 'Billed monthly'}
                  </p>
                  <ul className="ledger-site-plan__perks">
                    {plan.perks.map((perk) => (
                      <li key={perk}>
                        <span className="ledger-site-plan__check">
                          <CheckIcon />
                        </span>
                        {perk}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    isFullWidth
                    variant={plan.popular ? 'primary' : 'outline'}
                    onPress={() => onChoosePlan(plan.id)}
                    aria-label={`Try the demo with the ${plan.name} plan`}
                  >
                    Try the demo
                  </Button>
                </CardFooter>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ---------- FAQ ----------

function Faq() {
  return (
    <section id="faq" className="ledger-site-section ledger-site-faq" aria-labelledby="faq-title">
      <SectionHeading id="faq" title="Frequently asked questions" />
      <Accordion defaultExpandedKeys={['real']}>
        {faqs.map((faq) => (
          <AccordionItem key={faq.id} id={faq.id} title={faq.question} headingLevel={3}>
            {faq.answer}
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

// ---------- Demo ----------

function Demo({ plan, onPlanChange }: { plan: PlanId; onPlanChange: (plan: PlanId) => void }) {
  const [submitted, setSubmitted] = useState<{ email: string; plan: PlanId } | null>(null);
  const noteId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // Local only: read the field, show a message, and never send or store it.
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email') ?? '');
    setSubmitted({ email, plan });
  };

  const planName = (id: PlanId) => plans.find((item) => item.id === id)?.name ?? id;

  return (
    <section id="demo" className="ledger-site-section" aria-labelledby="demo-title">
      <SectionHeading id="demo" title="Try Ledger with mock data">
        This is the live dashboard. Change the period, switch the chart range, then search and sort the transactions.
      </SectionHeading>

      <div className="ledger-site-demo" role="region" aria-label="Interactive Ledger demo">
        <LedgerDashboard height="100%" headingLevel={3} shortcut={null} embedded />
      </div>

      <Card className="ledger-site-signup">
        <CardHeader>
          <CardTitle role="heading" aria-level={3}>
            Start a demo account
          </CardTitle>
          <CardAction>
            <Badge variant="secondary">Demo only</Badge>
          </CardAction>
          <CardDescription id={noteId}>
            This form is not connected to anything. Nothing you type is sent, saved or used to create an account, and it
            is forgotten when you reload the page.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form className="ledger-site-form" aria-describedby={noteId} onSubmit={handleSubmit}>
            <TextField
              label="Email"
              name="email"
              type="email"
              isRequired
              autoComplete="off"
              placeholder="maya@example.com"
              description="Use any address you like, such as one ending in example.com."
            />
            <Select
              label="Plan"
              selectedKey={plan}
              onSelectionChange={(key) => onPlanChange(String(key) as PlanId)}
            >
              {plans.map((item) => (
                <SelectItem key={item.id} id={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </Select>
            <Button type="submit">Start demo</Button>
          </Form>

          {submitted && (
            <Alert variant="success" role="status" className="ledger-site-status">
              <AlertTitle>Demo only: no account was created</AlertTitle>
              <AlertDescription>
                You entered {submitted.email} and chose the {planName(submitted.plan)} plan. Nothing was sent or saved.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </section>
  );
}

// ---------- Footer ----------

function SiteFooter() {
  return (
    <footer className="ledger-site-footer">
      <div className="ledger-site-footer__inner">
        <div className="ledger-site-footer__about">
          <span className="ledger-site-brand">
            <span className="ledger-site-brand__icon">
              <AccountsIcon />
            </span>
            Ledger
          </span>
          <Typography variant="muted">
            Ledger is a fictional product made to show Tritium components. No real accounts, data or payments are involved.
          </Typography>
        </div>
        <nav aria-label="Footer" className="ledger-site-footer__nav">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <Typography variant="small" as="h2">
                {group.title}
              </Typography>
              <ul>
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link href={`#${link.id}`} variant="muted">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="ledger-site-footer__legal">
        <Typography variant="muted">A Tritium page example. Mock data only.</Typography>
        <Link href="#top" variant="muted">
          Back to top
        </Link>
      </div>
    </footer>
  );
}

// ---------- Page ----------

export function LedgerSite() {
  const [plan, setPlan] = useState<PlanId>('plus');
  const tryDemo = (next?: PlanId) => {
    if (next) setPlan(next);
    jumpTo('demo');
  };

  return (
    <div className="ledger-site" id="top">
      <Link href="#main" variant="muted" className="ledger-site-skip">
        Skip to content
      </Link>
      <SiteHeader onTryDemo={() => tryDemo()} />
      <main id="main" tabIndex={-1}>
        <Hero onTryDemo={() => tryDemo()} />
        <Features />
        <Pricing onChoosePlan={tryDemo} />
        <Faq />
        <div className="ledger-site-band">
          <Demo plan={plan} onPlanChange={setPlan} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

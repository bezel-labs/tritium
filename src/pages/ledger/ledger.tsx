import { createContext, useContext, useId, useMemo, useState, type CSSProperties, type ElementType } from 'react';
import { Area, AreaChart, CartesianGrid, Label, Pie, PieChart, XAxis, YAxis } from 'recharts';
import {
  Avatar,
  Badge,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  DataGrid,
  Select,
  SelectItem,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  Tab,
  TabList,
  Tabs,
  Typography,
  useSidebar,
} from '../../index';
import type { ChartConfig, DataGridColumnDef } from '../../index';
import {
  OWNER,
  accounts,
  balanceSeries,
  categoryBreakdown,
  formatDate,
  formatDayMonth,
  formatMoney,
  formatMoneyWhole,
  formatMonth,
  monthKeys,
  monthSummary,
  netWorthCents,
  percentChange,
  previousMonth,
  transactions,
  type Account,
  type AccountKind,
  type Category,
  type Transaction,
} from './ledger-data';
import {
  AccountsIcon,
  BudgetsIcon,
  CardIcon,
  OverviewIcon,
  ReportsIcon,
  SavingsIcon,
  SettingsIcon,
  TransactionsIcon,
  TrendIcon,
  WalletIcon,
} from './ledger-icons';
import './ledger.css';

// ---------- Static config ----------

const kindLabel: Record<AccountKind, string> = {
  checking: 'Checking',
  savings: 'Savings',
  credit: 'Credit card',
  investment: 'Investment',
};

const kindIcon: Record<AccountKind, React.ReactNode> = {
  checking: <WalletIcon />,
  savings: <SavingsIcon />,
  credit: <CardIcon />,
  investment: <TrendIcon />,
};

const balanceConfig = { balance: { label: 'Cash balance', color: 'var(--primary)' } } satisfies ChartConfig;

const categoryConfig = {
  Housing: { label: 'Housing', color: 'var(--primary)' },
  Groceries: { label: 'Groceries', color: 'var(--success)' },
  Shopping: { label: 'Shopping', color: 'var(--info)' },
  Bills: { label: 'Bills', color: 'var(--secondary)' },
  Dining: { label: 'Dining', color: 'var(--deep-orange-500)' },
  Transport: { label: 'Transport', color: 'var(--hot-pink-500)' },
  Entertainment: { label: 'Entertainment', color: 'var(--cerise-500)' },
  Health: { label: 'Health', color: 'var(--neutral-500)' },
} satisfies ChartConfig;

const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 0 });
const percentSigned = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero' });

// The page that hosts the dashboard sets where its headings start, so the outline stays in order.
const HeadingLevelContext = createContext(1);
const asHeading = (level: number) => `h${Math.min(Math.max(level, 1), 6)}` as ElementType;

const dollarsToCents = (value: number | string) => Math.round(Number(value) * 100);

// ---------- Transactions grid ----------

const columns: DataGridColumnDef<Transaction>[] = [
  { accessorKey: 'date', header: 'Date', size: 120, cell: ({ cell }) => formatDate(cell.getValue<string>()) },
  {
    accessorKey: 'merchant',
    header: 'Merchant',
    size: 240,
    cell: ({ cell }) => <span className="ledger-merchant">{cell.getValue<string>()}</span>,
  },
  {
    accessorKey: 'category',
    header: 'Category',
    size: 140,
    cell: ({ cell }) => <Badge variant="outline">{cell.getValue<Category>()}</Badge>,
  },
  { accessorKey: 'accountName', header: 'Account', size: 180 },
  {
    accessorKey: 'status',
    header: 'Status',
    size: 110,
    cell: ({ cell }) => {
      const status = cell.getValue<Transaction['status']>();
      return <Badge variant={status === 'pending' ? 'secondary' : 'tertiary'}>{status === 'pending' ? 'Pending' : 'Posted'}</Badge>;
    },
  },
  {
    accessorKey: 'amountCents',
    header: 'Amount',
    size: 130,
    cell: ({ cell }) => {
      const cents = cell.getValue<number>();
      return (
        <span className={cents > 0 ? 'ledger-amount ledger-amount--in' : 'ledger-amount'}>
          {cents > 0 ? '+' : ''}
          {formatMoney(cents)}
        </span>
      );
    },
  },
];

// Phones hide the less important columns. The grid reads this once, so the grid is keyed on it.
const hiddenOnMobile = { accountName: false, status: false, category: false };
const getRowId = (row: Transaction) => row.id;

function TransactionsCard() {
  const { isMobile } = useSidebar();
  const level = useContext(HeadingLevelContext);
  return (
    <Card className="ledger-card ledger-transactions">
      <CardHeader>
        <CardTitle role="heading" aria-level={level + 1}>
          Transactions
        </CardTitle>
        <CardDescription>
          {transactions.length} transactions across {accounts.length} accounts, September to November 2026
        </CardDescription>
      </CardHeader>
      <CardContent>
        <DataGrid
          key={isMobile ? 'mobile' : 'desktop'}
          aria-label="Transactions"
          columns={columns}
          data={transactions}
          getRowId={getRowId}
          enableSorting
          enableGlobalFilter
          enableColumnVisibility
          enablePagination
          pageSize={10}
          initialState={isMobile ? { columnVisibility: hiddenOnMobile } : undefined}
        />
      </CardContent>
    </Card>
  );
}

// ---------- Sidebar ----------

function LedgerSidebar() {
  return (
    <Sidebar aria-label="Ledger">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<WalletIcon />} size="lg" href="#">
              Ledger
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<OverviewIcon />} href="#" isActive>
                  Overview
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<AccountsIcon />} href="#">
                  Accounts
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<TransactionsIcon />} href="#">
                  Transactions
                </SidebarMenuButton>
                <SidebarMenuBadge>{transactions.length}</SidebarMenuBadge>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<BudgetsIcon />} href="#">
                  Budgets
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<ReportsIcon />} href="#">
                  Reports
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Accounts</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {accounts.map((account) => (
                <SidebarMenuItem key={account.id}>
                  <SidebarMenuButton icon={kindIcon[account.kind]} href="#" size="sm">
                    {account.name}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<SettingsIcon />} href="#">
              Settings
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

// ---------- Cards ----------

/** One account balance card. It is also used on its own, outside the dashboard. */
export function AccountCard({ account }: { account: Account }) {
  const owed = account.balanceCents < 0;
  return (
    <Card className="ledger-card">
      <CardHeader>
        <CardDescription className="ledger-account-name">
          <span className="ledger-account-icon">{kindIcon[account.kind]}</span>
          {account.name}
        </CardDescription>
        <CardAction>
          <Badge variant="outline">{kindLabel[account.kind]}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="ledger-figure">{formatMoney(account.balanceCents)}</div>
        <div className="ledger-muted">
          {account.institution} · •••• {account.mask}
          {owed ? ' · balance owed' : ''}
        </div>
      </CardContent>
    </Card>
  );
}

type SummaryCardProps = {
  title: string;
  value: string;
  /** Change vs the previous month, or null when there is no earlier month. */
  change: number | null;
  /** Whether a rise is good news. */
  higherIsBetter: boolean;
  note?: string;
};

function SummaryCard({ title, value, change, higherIsBetter, note }: SummaryCardProps) {
  const good = change != null && (change >= 0) === higherIsBetter;
  return (
    <Card className="ledger-card">
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        {change != null && (
          <CardAction>
            <Badge className={good ? 'ledger-badge--good' : undefined} variant={good ? 'primary' : 'destructive'}>
              {percentSigned.format(change)}
            </Badge>
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        <div className="ledger-figure">{value}</div>
        <div className="ledger-muted">{note ?? (change == null ? 'No earlier month to compare' : 'vs previous month')}</div>
      </CardContent>
    </Card>
  );
}

// ---------- Charts ----------

/** The balance-over-time chart card. It is also used on its own, outside the dashboard. */
export function BalanceCard({ headingLevel }: { headingLevel?: number }) {
  const inherited = useContext(HeadingLevelContext);
  const [range, setRange] = useState<'30' | '90'>('90');
  const data = useMemo(
    () => balanceSeries(Number(range)).map((point) => ({ ...point, label: formatDate(point.date) })),
    [range],
  );
  const first = data[0]?.balance ?? 0;
  const last = data[data.length - 1]?.balance ?? 0;
  return (
    <Card className="ledger-card ledger-balance">
      <CardHeader>
        <CardTitle role="heading" aria-level={headingLevel ?? inherited + 1}>
          Balance over time
        </CardTitle>
        <CardDescription>
          Checking and savings combined, {last >= first ? 'up' : 'down'} {formatMoneyWhole(Math.abs(last - first) * 100)} over the period
        </CardDescription>
        <CardAction>
          <Tabs selectedKey={range} onSelectionChange={(key) => setRange(key === '30' ? '30' : '90')}>
            <TabList aria-label="Range">
              <Tab id="30">30 days</Tab>
              <Tab id="90">90 days</Tab>
            </TabList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={balanceConfig} className="ledger-chart">
          <AreaChart accessibilityLayer data={data} margin={{ left: 4, right: 12, top: 8 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} minTickGap={40} tickFormatter={formatDayMonth} />
            <YAxis
              width={52}
              tickLine={false}
              axisLine={false}
              domain={['dataMin - 1000', 'dataMax + 1000']}
              tickFormatter={(value: number) => `$${Math.round(value / 1000)}k`}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="line"
                  labelKey="label"
                  valueFormatter={(value) => formatMoney(dollarsToCents(value))}
                />
              }
            />
            <Area dataKey="balance" type="monotone" fill="var(--color-balance)" fillOpacity={0.25} stroke="var(--color-balance)" strokeWidth={2} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

/** The spending-by-category card. It is also used on its own, outside the dashboard. */
export function CategoriesCard({
  monthKey,
  spendingCents,
  headingLevel,
}: {
  monthKey: string;
  spendingCents: number;
  headingLevel?: number;
}) {
  const inherited = useContext(HeadingLevelContext);
  const rows = useMemo(() => categoryBreakdown(monthKey), [monthKey]);
  const data = rows.map((row) => ({
    category: row.category,
    total: row.totalCents / 100,
    fill: `var(--color-${row.category})`,
  }));
  return (
    <Card className="ledger-card ledger-categories">
      <CardHeader>
        <CardTitle role="heading" aria-level={headingLevel ?? inherited + 1}>
          Spending by category
        </CardTitle>
        <CardDescription>{formatMonth(monthKey)}</CardDescription>
      </CardHeader>
      <CardContent className="ledger-categories__body">
        <ChartContainer config={categoryConfig} className="ledger-donut">
          <PieChart accessibilityLayer>
            <ChartTooltip
              content={<ChartTooltipContent hideLabel nameKey="category" valueFormatter={(value) => formatMoney(dollarsToCents(value))} />}
            />
            <Pie data={data} dataKey="total" nameKey="category" innerRadius="62%" strokeWidth={2}>
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !('cx' in viewBox)) return null;
                  return (
                    <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                      <tspan x={viewBox.cx} y={viewBox.cy} fontSize="var(--typography-3xl-font-size)" fontWeight="600" fill="var(--foreground)">
                        {formatMoneyWhole(spendingCents)}
                      </tspan>
                      <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) + 24} fill="var(--muted-foreground)">
                        Spent
                      </tspan>
                    </text>
                  );
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
        <ul className="ledger-legend" aria-label="Category totals">
          {rows.map((row) => (
            <li key={row.category} className="ledger-legend__row">
              <span className="ledger-legend__dot" style={{ background: categoryConfig[row.category].color }} aria-hidden="true" />
              <span className="ledger-legend__name">{row.category}</span>
              <span className="ledger-legend__share">{percent.format(row.share)}</span>
              <span className="ledger-legend__total">{formatMoney(row.totalCents)}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

// ---------- Page ----------

export type LedgerDashboardProps = {
  /** Height of the dashboard. It fills the viewport by default. */
  height?: CSSProperties['height'];
  /** The heading level of the title. Sections and cards use the levels below it. */
  headingLevel?: number;
  /** Key that toggles the sidebar with Cmd or Ctrl. Pass `null` when the dashboard is embedded in a page. */
  shortcut?: string | null;
  /** Renders the content as a `div` instead of a `main` landmark, for a page that already has one. */
  embedded?: boolean;
};

export function LedgerDashboard({ height = '100vh', headingLevel = 1, shortcut, embedded = false }: LedgerDashboardProps) {
  const idPrefix = useId();
  const [monthKey, setMonthKey] = useState(monthKeys[0]);
  const summary = monthSummary(monthKey);
  const previousKey = previousMonth(monthKey);
  const previous = previousKey ? monthSummary(previousKey) : undefined;

  return (
    <HeadingLevelContext.Provider value={headingLevel}>
    <SidebarProvider className="ledger" style={{ height }} shortcut={shortcut}>
      <LedgerSidebar />
      <SidebarInset as={embedded ? 'div' : 'main'} className="ledger-inset">
        <div className="ledger-topbar">
          <SidebarTrigger />
          <div className="ledger-topbar__title">
            <Typography variant="large" as={asHeading(headingLevel)}>
              Overview
            </Typography>
            <Typography variant="muted">Welcome back, {OWNER.name.split(' ')[0]}</Typography>
          </div>
          <Select
            aria-label="Period"
            className="ledger-period"
            size="sm"
            selectedKey={monthKey}
            onSelectionChange={(key) => setMonthKey(String(key))}
          >
            {monthKeys.map((key) => (
              <SelectItem key={key} id={key}>
                {formatMonth(key)}
              </SelectItem>
            ))}
          </Select>
          <Avatar fallback={OWNER.initials} alt={OWNER.name} />
        </div>

        <div className="ledger-scroll">
          <div className="ledger-content">
            <section className="ledger-section" aria-labelledby={`${idPrefix}-balances`}>
              <div className="ledger-section__header">
                <Typography variant="h4" as={asHeading(headingLevel + 1)} id={`${idPrefix}-balances`}>
                  Accounts
                </Typography>
                <Typography variant="muted">Net worth {formatMoney(netWorthCents)}</Typography>
              </div>
              <div className="ledger-grid ledger-grid--accounts">
                {accounts.map((account) => (
                  <AccountCard key={account.id} account={account} />
                ))}
              </div>
            </section>

            <section className="ledger-section" aria-labelledby={`${idPrefix}-summary`}>
              <div className="ledger-section__header">
                <Typography variant="h4" as={asHeading(headingLevel + 1)} id={`${idPrefix}-summary`}>
                  {formatMonth(monthKey)}
                </Typography>
                <Typography variant="muted">Income and spending, excluding transfers</Typography>
              </div>
              <div className="ledger-grid ledger-grid--summary">
                <SummaryCard
                  title="Income"
                  value={formatMoney(summary.incomeCents)}
                  change={percentChange(summary.incomeCents, previous?.incomeCents)}
                  higherIsBetter
                />
                <SummaryCard
                  title="Spending"
                  value={formatMoney(summary.spendingCents)}
                  change={percentChange(summary.spendingCents, previous?.spendingCents)}
                  higherIsBetter={false}
                />
                <SummaryCard
                  title="Net saved"
                  value={formatMoney(summary.netCents)}
                  change={percentChange(summary.netCents, previous?.netCents)}
                  higherIsBetter
                />
                <SummaryCard
                  title="Savings rate"
                  value={percent.format(summary.savingsRate)}
                  change={previous ? summary.savingsRate - previous.savingsRate : null}
                  higherIsBetter
                  note={previous ? 'points vs previous month' : undefined}
                />
              </div>
            </section>

            <div className="ledger-charts">
              <BalanceCard />
              <CategoriesCard monthKey={monthKey} spendingCents={summary.spendingCents} />
            </div>

            <TransactionsCard />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
    </HeadingLevelContext.Provider>
  );
}

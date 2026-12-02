// Fictional data for the Ledger page story. Every number on the page is derived from the
// `transactions` array below, so balances, summaries, categories and the chart always agree.
// Money is stored as integer cents, and everything is deterministic (seeded, no `Math.random`).

export type AccountKind = 'checking' | 'savings' | 'credit' | 'investment';

export type Account = {
  id: string;
  name: string;
  institution: string;
  kind: AccountKind;
  /** Last four digits, shown as a mask. */
  mask: string;
  /** Balance before the first transaction. */
  openingCents: number;
  /** Opening balance plus every transaction. Negative means money owed. */
  balanceCents: number;
};

export type Category =
  | 'Income'
  | 'Housing'
  | 'Groceries'
  | 'Dining'
  | 'Transport'
  | 'Bills'
  | 'Shopping'
  | 'Health'
  | 'Entertainment'
  | 'Transfer';

export type SpendingCategory = Exclude<Category, 'Income' | 'Transfer'>;

export type Transaction = {
  id: string;
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  merchant: string;
  category: Category;
  accountId: string;
  accountName: string;
  /** Negative for money out, positive for money in. */
  amountCents: number;
  status: 'posted' | 'pending';
};

export const OWNER = { name: 'Maya Okafor', initials: 'MO', email: 'maya@example.com' };

/** The fixed "today" of the mock, so the page never drifts. */
export const TODAY = '2026-11-30';
const START = '2026-09-01';

export const SPENDING_CATEGORIES: SpendingCategory[] = [
  'Housing',
  'Groceries',
  'Dining',
  'Transport',
  'Bills',
  'Shopping',
  'Health',
  'Entertainment',
];

// ---------- Formatting ----------

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const currencyWhole = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const dateShort = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const dateFull = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const monthLong = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

export const formatMoney = (cents: number) => currency.format(cents / 100);
export const formatMoneyWhole = (cents: number) => currencyWhole.format(cents / 100);
export const formatDate = (iso: string) => dateFull.format(toDate(iso));
export const formatDayMonth = (iso: string) => dateShort.format(toDate(iso));
export const formatMonth = (monthKey: string) => monthLong.format(toDate(`${monthKey}-01`));

// ---------- Date helpers ----------

const pad = (value: number) => String(value).padStart(2, '0');

function addDays(iso: string, days: number) {
  const date = toDate(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const daysInMonth = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate();

// ---------- Seeded random numbers ----------

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Accounts ----------

const accountDefs: Omit<Account, 'balanceCents'>[] = [
  { id: 'chk', name: 'Everyday Checking', institution: 'Harbor Credit Union', kind: 'checking', mask: '4821', openingCents: 342000 },
  { id: 'sav', name: 'High-Yield Savings', institution: 'Harbor Credit Union', kind: 'savings', mask: '9034', openingCents: 1620000 },
  { id: 'cc', name: 'Ledger Visa', institution: 'Ledger Card', kind: 'credit', mask: '7710', openingCents: -82000 },
  { id: 'inv', name: 'Brokerage', institution: 'Summit Invest', kind: 'investment', mask: '2256', openingCents: 3100000 },
];

const accountName = (id: string) => accountDefs.find((account) => account.id === id)?.name ?? id;

// ---------- Transactions ----------

type Draft = Omit<Transaction, 'id' | 'accountName' | 'status'>;

const drafts: Draft[] = [];
const add = (date: string, merchant: string, category: Category, accountId: string, cents: number) => {
  drafts.push({ date, merchant, category, accountId, amountCents: cents });
};

const random = mulberry32(2026);
const between = (min: number, max: number) => Math.round((min + random() * (max - min)) * 100);

type Spend = { merchant: string; category: SpendingCategory; min: number; max: number };
const groceries: Spend[] = [
  { merchant: 'Greenleaf Market', category: 'Groceries', min: 38, max: 96 },
  { merchant: 'Fieldstone Grocers', category: 'Groceries', min: 22, max: 74 },
  { merchant: 'Harvest Co-op', category: 'Groceries', min: 41, max: 88 },
];
const dining: Spend[] = [
  { merchant: 'Copper Kettle Café', category: 'Dining', min: 6, max: 14 },
  { merchant: 'Basil & Bone', category: 'Dining', min: 28, max: 64 },
  { merchant: 'Noodle Lantern', category: 'Dining', min: 18, max: 38 },
  { merchant: 'Sunday Bakery', category: 'Dining', min: 5, max: 16 },
];
const transport: Spend[] = [
  { merchant: 'Voyd Rides', category: 'Transport', min: 9, max: 28 },
  { merchant: 'Northstar Fuel', category: 'Transport', min: 34, max: 58 },
];
const shopping: Spend[] = [
  { merchant: 'Halden Home', category: 'Shopping', min: 24, max: 140 },
  { merchant: 'Pinecone Books', category: 'Shopping', min: 12, max: 46 },
  { merchant: 'Outpost Gear', category: 'Shopping', min: 38, max: 160 },
];
const health: Spend[] = [{ merchant: 'Willow Pharmacy', category: 'Health', min: 9, max: 42 }];
const entertainment: Spend[] = [
  { merchant: 'Cinema Row', category: 'Entertainment', min: 14, max: 32 },
  { merchant: 'Staged Live Tickets', category: 'Entertainment', min: 45, max: 110 },
];

const variableSpend: [Spend[], number][] = [
  [groceries, 6],
  [dining, 7],
  [transport, 3],
  [shopping, 3],
  [health, 1],
  [entertainment, 2],
];

const months = [
  { year: 2026, month: 9 },
  { year: 2026, month: 10 },
  { year: 2026, month: 11 },
];

for (const { year, month } of months) {
  const key = `${year}-${pad(month)}`;
  const last = daysInMonth(year, month);
  const day = (value: number) => `${key}-${pad(Math.min(value, last))}`;

  // Income
  const payDays = key === '2026-11' ? [13, 30] : [15, 30];
  for (const value of payDays) add(day(value), 'Northwind Labs Payroll', 'Income', 'chk', 264000);
  if (key === '2026-10') add(day(22), 'Fernwood Studio (freelance)', 'Income', 'chk', 64000);
  if (key === '2026-11') add(day(19), 'Fernwood Studio (freelance)', 'Income', 'chk', 78000);
  add(day(last), 'Harbor CU interest', 'Income', 'sav', 5800 + month * 120);

  // Fixed costs
  add(day(1), 'Alder Street Properties', 'Housing', 'chk', -215000);
  add(day(8), 'Lumen Energy', 'Bills', 'chk', -between(84, 112));
  add(day(12), 'Skyline Fiber', 'Bills', 'chk', -6999);
  add(day(20), 'Tern Mobile', 'Bills', 'chk', -4500);
  add(day(2), 'Metro Transit pass', 'Transport', 'chk', -6400);
  add(day(3), 'FlexFit Gym', 'Health', 'cc', -3900);
  add(day(5), 'Streamly', 'Entertainment', 'cc', -1599);
  add(day(9), 'Tunebox', 'Entertainment', 'cc', -1099);
  add(day(14), 'Cloudlocker', 'Bills', 'cc', -299);

  // Variable spending
  for (const [pool, count] of variableSpend) {
    for (let index = 0; index < count; index += 1) {
      const pick = pool[Math.floor(random() * pool.length)];
      const date = day(1 + Math.floor(random() * last));
      const account = random() < 0.6 ? 'cc' : 'chk';
      add(date, pick.merchant, pick.category, account, -between(pick.min, pick.max));
    }
  }

  // Transfers, each with two legs
  add(day(2), 'To High-Yield Savings', 'Transfer', 'chk', -50000);
  add(day(2), 'From Everyday Checking', 'Transfer', 'sav', 50000);
  add(day(4), 'To Brokerage', 'Transfer', 'chk', -40000);
  add(day(4), 'From Everyday Checking', 'Transfer', 'inv', 40000);
}

// Card payments on the 25th clear everything charged on the card before that month.
for (const { year, month } of months) {
  const key = `${year}-${pad(month)}`;
  const monthStart = `${key}-01`;
  const owedCents =
    -accountDefs[2].openingCents +
    -drafts
      .filter((draft) => draft.accountId === 'cc' && draft.category !== 'Transfer' && draft.date < monthStart)
      .reduce((sum, draft) => sum + draft.amountCents, 0) -
    drafts
      .filter((draft) => draft.accountId === 'cc' && draft.category === 'Transfer' && draft.date < monthStart)
      .reduce((sum, draft) => sum + draft.amountCents, 0);
  add(`${key}-25`, 'Ledger Visa payment', 'Transfer', 'chk', -owedCents);
  add(`${key}-25`, 'Payment from Everyday Checking', 'Transfer', 'cc', owedCents);
}

export const transactions: Transaction[] = drafts
  .map((draft, index) => ({ draft, index }))
  .sort((a, b) => a.draft.date.localeCompare(b.draft.date) || a.index - b.index)
  .map(({ draft }, index): Transaction => {
    const moving = draft.category !== 'Income' && draft.category !== 'Transfer';
    return {
      ...draft,
      accountName: accountName(draft.accountId),
      id: `txn-${String(index + 1).padStart(3, '0')}`,
      status: moving && draft.date >= addDays(TODAY, -1) ? 'pending' : 'posted',
    };
  })
  .reverse();

export const accounts: Account[] = accountDefs.map((account) => ({
  ...account,
  balanceCents:
    account.openingCents +
    transactions.filter((txn) => txn.accountId === account.id).reduce((sum, txn) => sum + txn.amountCents, 0),
}));

export const netWorthCents = accounts.reduce((sum, account) => sum + account.balanceCents, 0);

// ---------- Derived summaries ----------

export const monthKeys = ['2026-11', '2026-10', '2026-09'];

const inMonth = (txn: Transaction, monthKey: string) => txn.date.startsWith(monthKey);

export type MonthSummary = {
  incomeCents: number;
  spendingCents: number;
  netCents: number;
  /** Net as a share of income, 0 to 1. */
  savingsRate: number;
};

export function monthSummary(monthKey: string): MonthSummary {
  const rows = transactions.filter((txn) => inMonth(txn, monthKey) && txn.category !== 'Transfer');
  const incomeCents = rows.filter((txn) => txn.amountCents > 0).reduce((sum, txn) => sum + txn.amountCents, 0);
  const spendingCents = -rows.filter((txn) => txn.amountCents < 0).reduce((sum, txn) => sum + txn.amountCents, 0);
  const netCents = incomeCents - spendingCents;
  return { incomeCents, spendingCents, netCents, savingsRate: incomeCents ? netCents / incomeCents : 0 };
}

export const previousMonth = (monthKey: string) => monthKeys[monthKeys.indexOf(monthKey) + 1];

/** Percent change from `before` to `after`, or null when there is nothing to compare. */
export const percentChange = (after: number, before: number | undefined) =>
  before ? (after - before) / Math.abs(before) : null;

export type CategoryTotal = { category: SpendingCategory; totalCents: number; share: number };

export function categoryBreakdown(monthKey: string): CategoryTotal[] {
  const rows = transactions.filter((txn) => inMonth(txn, monthKey) && SPENDING_CATEGORIES.includes(txn.category as SpendingCategory));
  const total = -rows.reduce((sum, txn) => sum + txn.amountCents, 0);
  return SPENDING_CATEGORIES.map((category) => {
    const totalCents = -rows.filter((txn) => txn.category === category).reduce((sum, txn) => sum + txn.amountCents, 0);
    return { category, totalCents, share: total ? totalCents / total : 0 };
  })
    .filter((row) => row.totalCents > 0)
    .sort((a, b) => b.totalCents - a.totalCents);
}

export type BalancePoint = { date: string; balance: number };

/** End-of-day cash (checking plus savings) for the last `days` days, ending on today's balance. */
export function balanceSeries(days: number): BalancePoint[] {
  const cash = accounts.filter((account) => account.kind === 'checking' || account.kind === 'savings');
  const daily = new Map<string, number>();
  for (const txn of transactions) {
    if (cash.some((account) => account.id === txn.accountId)) {
      daily.set(txn.date, (daily.get(txn.date) ?? 0) + txn.amountCents);
    }
  }
  let running = cash.reduce((sum, account) => sum + account.openingCents, 0);
  const points: BalancePoint[] = [];
  for (let date = START; date <= TODAY; date = addDays(date, 1)) {
    running += daily.get(date) ?? 0;
    points.push({ date, balance: running / 100 });
  }
  return points.slice(-days);
}

export const cashBalanceCents = accounts
  .filter((account) => account.kind === 'checking' || account.kind === 'savings')
  .reduce((sum, account) => sum + account.balanceCents, 0);

// Copy for the Ledger marketing page. Ledger is a fictional product: nothing here is a real offer.

export type SectionId = 'features' | 'pricing' | 'faq' | 'demo';

export const navLinks: { id: SectionId; label: string }[] = [
  { id: 'features', label: 'Features' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQ' },
  { id: 'demo', label: 'Demo' },
];

export const features = [
  {
    id: 'accounts',
    title: 'Every account in one view',
    body: 'Checking, savings, credit and investments sit side by side. Balances, institutions and what you owe are clear at a glance, and your net worth is always one number.',
  },
  {
    id: 'spending',
    title: 'See where your money goes',
    body: 'Spending is sorted into categories automatically, month by month. Compare this month with the last and spot the habits that matter, without building a spreadsheet.',
  },
  {
    id: 'balance',
    title: 'Watch your balance over time',
    body: 'A running balance chart shows how your cash grows or shrinks over the last 30 or 90 days. Hover any day to see exactly where you stood.',
  },
] as const;

export const benefits = [
  { id: 'search', title: 'Search and sort', body: 'Find any transaction by merchant, category or account, and sort by date or amount.' },
  { id: 'budgets', title: 'Simple budgets', body: 'Set a monthly limit per category and see how much of it is left.' },
  { id: 'reports', title: 'Monthly reports', body: 'Income, spending and savings rate for every month, with the change from the last.' },
  { id: 'private', title: 'Private by design', body: 'Ledger never sells your data. In this demo, nothing leaves your browser at all.' },
] as const;

export type PlanId = 'starter' | 'plus' | 'family';
export type Billing = 'monthly' | 'annual';

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  /** Price per month, in whole dollars. */
  price: Record<Billing, number>;
  popular?: boolean;
  perks: string[];
};

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For getting a first look at your money.',
    price: { monthly: 0, annual: 0 },
    perks: ['2 linked accounts', '90 days of history', 'Spending categories'],
  },
  {
    id: 'plus',
    name: 'Plus',
    tagline: 'For people who want the full picture.',
    price: { monthly: 8, annual: 6 },
    popular: true,
    perks: ['Unlimited accounts', 'Unlimited history', 'Budgets and monthly reports', 'Export to CSV'],
  },
  {
    id: 'family',
    name: 'Family',
    tagline: 'For households that share a budget.',
    price: { monthly: 14, annual: 11 },
    perks: ['Everything in Plus', 'Up to 5 members', 'Shared budgets', 'Priority support'],
  },
];

export const faqs = [
  {
    id: 'real',
    question: 'Is Ledger a real product?',
    answer:
      'No. Ledger is a fictional product used to show what can be built with Tritium. The accounts, transactions, prices and plans on this page are made up.',
  },
  {
    id: 'data',
    question: 'Where does the demo data come from?',
    answer:
      'It is generated locally in your browser from a fixed list of mock transactions, so every total and chart on the page agrees with every other.',
  },
  {
    id: 'signup',
    question: 'What happens if I fill in the sign-up form?',
    answer:
      'Nothing is sent anywhere. The form only changes what you see on this page, and it forgets everything when you reload.',
  },
  {
    id: 'pricing',
    question: 'Can I really pay for a plan?',
    answer: 'No. The pricing is for demonstration only, and there is no checkout or payment of any kind.',
  },
  {
    id: 'theme',
    question: 'Does it work in dark mode?',
    answer:
      'Yes. The page uses the same semantic color tokens as the rest of Tritium, so it follows the light and dark contexts you pick in Storybook.',
  },
] as const;

export const footerGroups: { title: string; links: { id: SectionId; label: string }[] }[] = [
  { title: 'Product', links: [{ id: 'features', label: 'Features' }, { id: 'demo', label: 'Live demo' }] },
  { title: 'Plans', links: [{ id: 'pricing', label: 'Pricing' }, { id: 'faq', label: 'FAQ' }] },
];

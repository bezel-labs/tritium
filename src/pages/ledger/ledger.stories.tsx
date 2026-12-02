import type { Meta, StoryObj } from '@storybook/react-vite';
import { LedgerDashboard } from './ledger';

const meta = {
  title: 'Pages/Ledger',
  component: LedgerDashboard,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A mock personal finance dashboard for a fictional product called Ledger, built only from Tritium components: Sidebar, Card, Badge, Avatar, Tabs, Select, Typography, DataGrid and the chart wrapper. Every figure derives from one local list of transactions (`ledger-data.ts`), so balances, monthly totals, categories and the chart always agree. Use the Storybook viewport and Context toolbars to check the tablet, phone and dark layouts. Below 768px the Sidebar becomes a sheet.',
      },
      story: { inline: false, iframeHeight: 720 },
    },
  },
} satisfies Meta<typeof LedgerDashboard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The full dashboard. Change the period to see every total, the donut and the deltas update. */
export const Default: Story = {};

/** The tablet layout: the sidebar stays docked and the charts stack. */
export const Tablet: Story = {
  globals: { viewport: { value: 'tablet', isRotated: false } },
};

/** The phone layout: the sidebar collapses into a sheet and the grid drops its secondary columns. */
export const Mobile: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
};

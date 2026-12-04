import type { Meta, StoryObj } from '@storybook/react-vite';
import { LedgerDashboard } from './ledger';

const meta = {
  title: 'Pages/Ledger',
  component: LedgerDashboard,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof LedgerDashboard>;

export default meta;
type Story = StoryObj<typeof meta>;

// A story named like its title is hoisted, so the sidebar shows one "Ledger" entry.
/** The full dashboard. Change the period to see every total, the donut and the deltas update. */
export const Default: Story = { name: 'Ledger' };

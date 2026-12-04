import type { Meta, StoryObj } from '@storybook/react-vite';
import { LedgerSite } from './ledger-site';

const meta = {
  title: 'Pages/Ledger Website',
  component: LedgerSite,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof LedgerSite>;

export default meta;
type Story = StoryObj<typeof meta>;

// A story named like its title is hoisted, so the sidebar shows one "Ledger Website" entry.
/** The full page. Use the Context toolbar for dark mode. */
export const Default: Story = { name: 'Ledger Website' };

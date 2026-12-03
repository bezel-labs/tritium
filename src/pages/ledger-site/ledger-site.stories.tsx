import type { Meta, StoryObj } from '@storybook/react-vite';
import { LedgerSite } from './ledger-site';

const meta = {
  title: 'Pages/Ledger Website',
  component: LedgerSite,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A responsive marketing page for the fictional Ledger product, composed from Tritium components and the Ledger dashboard. It has a sticky header with a mobile menu, a hero with a dashboard preview, feature sections, demo pricing, an FAQ, a live demo with a local-only sign-up form, and a footer. Everything is mock data, and the form never sends or stores anything. Page layout lives in `ledger-site.css`; no new tokens or components were added.',
      },
      story: { inline: false, iframeHeight: 720 },
    },
  },
} satisfies Meta<typeof LedgerSite>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The full page. Use the Context toolbar for dark mode. */
export const Default: Story = {};

/** The tablet layout: the nav is inline, and pricing sits in three columns. */
export const Tablet: Story = {
  globals: { viewport: { value: 'tablet', isRotated: false } },
};

/** The phone layout: the nav moves into a menu sheet and everything stacks. */
export const Mobile: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { MarketingPage } from './MarketingPage';

const meta = {
  title: 'Pages/Marketing',
  component: MarketingPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MarketingPage>;

export default meta;
export const Default: StoryObj<typeof meta> = {};

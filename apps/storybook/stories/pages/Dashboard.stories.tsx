import type { Meta, StoryObj } from '@storybook/react-vite';
import { DashboardPage } from './DashboardPage';

const meta = {
  title: 'Pages/Dashboard',
  component: DashboardPage,
  args: { bordered: false },
  argTypes: {
    bordered: { control: 'boolean', description: 'Show a divider between the sidebar and dashboard.' },
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof DashboardPage>;

export default meta;
export const Default: StoryObj<typeof meta> = {};

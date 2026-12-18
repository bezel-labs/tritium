import type { Meta, StoryObj } from '@storybook/react-vite';
import { AuthPage } from './AuthPage';

const meta = {
  title: 'Pages/Auth',
  component: AuthPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AuthPage>;

export default meta;
export const Default: StoryObj<typeof meta> = {};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Kbd, KbdGroup } from '@bezel-labs/tritium';

const meta = {
  title: 'Components/Kbd',
  component: Kbd,
  tags: ['autodocs'],
  args: { children: '⌘' },
  argTypes: { children: { control: 'text' } },
  parameters: {
    docs: {
      description: {
        component:
          'Displays a keyboard key or shortcut, built on the React Aria `Keyboard` (a `<kbd>` element). Group several keys with `KbdGroup`. Styling comes from Bezel CSS variables, with neutral defaults when they are missing. Target `[data-slot="kbd"]` to override it.',
      },
    },
  },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Shortcut: Story = {
  render: () => (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>⇧</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
};

export const Words: Story = {
  render: () => (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <Kbd>Enter</Kbd>
    </KbdGroup>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Separator } from '@bezel-labs/tritium';

const meta = {
  title: 'Components/Separator',
  component: Separator,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      description: 'Direction of the line. A vertical separator needs a parent with a set height.',
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A visual divider between sections of content, built on the React Aria `Separator` (role `separator`). Styling comes from Bezel CSS variables, with neutral defaults when they are missing. Target `[data-slot="separator"]` to override it.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <span>Account</span>
      <Separator {...args} />
      <span>Billing</span>
    </div>
  ),
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 24 }}>
      <span>Docs</span>
      <Separator {...args} />
      <span>Source</span>
      <Separator {...args} />
      <span>Blog</span>
    </div>
  ),
};

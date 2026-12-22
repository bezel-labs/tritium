import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from '@bezel-labs/tritium';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  argTypes: {
    shape: {
      description: 'Rectangle (rounded) or circle.',
      control: 'inline-radio',
      options: ['rectangle', 'circle'],
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A pulsing placeholder shown while content loads. It is hidden from assistive technology, so mark the loading region with `aria-busy` on its container. The pulse stops for users who prefer reduced motion. Styling comes from Bezel CSS variables, with neutral defaults when they are missing. Target `[data-slot="skeleton"]` to override it.',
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
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CardPlaceholder: Story = {
  render: () => (
    <div aria-busy="true" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Skeleton shape="circle" style={{ width: 48, height: 48 }} />
      <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 8 }}>
        <Skeleton />
        <Skeleton style={{ width: '70%' }} />
      </div>
    </div>
  ),
};

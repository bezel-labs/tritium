import type { Meta, StoryObj } from '@storybook/react-vite';
import { AspectRatio } from '@bezel-labs/tritium';

const meta = {
  title: 'Components/Aspect Ratio',
  component: AspectRatio,
  tags: ['autodocs'],
  args: { ratio: 16 / 9 },
  argTypes: {
    ratio: {
      description: 'Width divided by height, for example `16 / 9`. Defaults to 1 (square).',
      control: { type: 'number', step: 0.1 },
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Keeps its content at a fixed width-to-height ratio, using the CSS `aspect-ratio` property. A child `<img>` or `<video>` fills the box and is cropped to fit. Target `[data-slot="aspect-ratio"]` to override it.',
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
} satisfies Meta<typeof AspectRatio>;

export default meta;
type Story = StoryObj<typeof meta>;

const placeholder = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100%',
  background: 'var(--muted, light-dark(oklch(0.97 0 0), oklch(0.269 0 0)))',
  color: 'var(--muted-foreground, light-dark(oklch(0.556 0 0), oklch(0.708 0 0)))',
};

export const Default: Story = {
  render: (args) => (
    <AspectRatio {...args}>
      <div style={placeholder}>16:9</div>
    </AspectRatio>
  ),
};

export const Square: Story = {
  args: { ratio: 1 },
  render: (args) => (
    <AspectRatio {...args}>
      <div style={placeholder}>1:1</div>
    </AspectRatio>
  ),
};

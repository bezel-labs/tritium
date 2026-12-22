import type { Meta, StoryObj } from '@storybook/react-vite';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@bezel-labs/tritium';

const pane = (label: string) => (
  <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
    <span style={{ fontWeight: 600 }}>{label}</span>
  </div>
);

const meta = {
  title: 'Components/Resizable',
  component: ResizablePanelGroup,
  tags: ['autodocs'],
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    disabled: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Panels with draggable dividers, built on `react-resizable-panels`. The divider is a focusable separator: arrow keys resize, Home and End jump to the limits, and Enter collapses a collapsible panel. Sizes are percentages by default; numbers are pixels. Styling comes from Bezel CSS variables, with neutral defaults when they are missing. Target `[data-slot="resizable"]` to override it.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: 480,
          height: 200,
          border: '1px solid var(--border, light-dark(oklch(0.922 0 0), oklch(1 0 0 / 10%)))',
          borderRadius: 'var(--radius-lg, 10px)',
          overflow: 'hidden',
          color: 'var(--foreground, light-dark(oklch(0.145 0 0), oklch(0.985 0 0)))',
        }}
      >
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <ResizablePanelGroup {...args}>
      <ResizablePanel defaultSize={50} minSize={20}>{pane('One')}</ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50} minSize={20}>{pane('Two')}</ResizablePanel>
    </ResizablePanelGroup>
  ),
} satisfies Meta<typeof ResizablePanelGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHandle: Story = {
  render: (args) => (
    <ResizablePanelGroup {...args}>
      <ResizablePanel defaultSize={50} minSize={20}>{pane('One')}</ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50} minSize={20}>{pane('Two')}</ResizablePanel>
    </ResizablePanelGroup>
  ),
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <ResizablePanelGroup {...args}>
      <ResizablePanel defaultSize={30} minSize={15}>{pane('Header')}</ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={70} minSize={15}>{pane('Content')}</ResizablePanel>
    </ResizablePanelGroup>
  ),
};

export const Nested: Story = {
  render: () => (
    <ResizablePanelGroup>
      <ResizablePanel defaultSize={30} minSize={15}>{pane('Sidebar')}</ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={70}>
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize={60}>{pane('Editor')}</ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={40}>{pane('Terminal')}</ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};

export const Collapsible: Story = {
  render: () => (
    <ResizablePanelGroup>
      <ResizablePanel defaultSize={30} minSize={15} collapsible collapsedSize={0}>{pane('Collapsible')}</ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={70}>{pane('Content')}</ResizablePanel>
    </ResizablePanelGroup>
  ),
};

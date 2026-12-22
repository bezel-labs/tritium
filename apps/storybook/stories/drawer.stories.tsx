import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
} from '@bezel-labs/tritium';

const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  args: { children: null },
  argTypes: {
    isDismissable: { control: 'boolean' },
    isKeyboardDismissDisabled: { control: 'boolean' },
    children: { control: false },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A bottom sheet with a grab handle, built on the React Aria `Modal` and `Dialog`. It is the same modal as Sheet anchored to the bottom, with rounded top corners. The handle is decorative: it does not drag. Use it inside a `DialogTrigger`. Styling comes from Bezel CSS variables, with neutral defaults when they are missing. Target `[data-slot="modal"][data-placement="bottom"]` and `[data-slot="drawer-handle"]` to override it.',
      },
    },
  },
  render: (args) => (
    <DialogTrigger>
      <Button variant="outline">Open drawer</Button>
      <Drawer {...args}>
        <DialogHeader>
          <DialogTitle>Move goal</DialogTitle>
          <DialogDescription>Set your daily activity goal.</DialogDescription>
        </DialogHeader>
        <div style={{ textAlign: 'center', fontSize: 38, fontWeight: 600 }}>350</div>
        <DialogFooter>
          <Button slot="close" variant="outline">Cancel</Button>
          <Button slot="close">Submit</Button>
        </DialogFooter>
      </Drawer>
    </DialogTrigger>
  ),
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

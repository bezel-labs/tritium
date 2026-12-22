import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuItem, MenuSeparator, ContextMenu } from '@bezel-labs/tritium';

const meta = {
  title: 'Components/Context Menu',
  component: ContextMenu,
  tags: ['autodocs'],
  args: { menuLabel: 'Page actions', menu: null },
  argTypes: {
    menu: { description: 'The items: `MenuItem`, `MenuSection` and `MenuSeparator`.', control: false },
    menuLabel: { description: 'Names the menu for screen readers.', control: 'text' },
    onAction: { description: 'Called with the key of the item that was activated.' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A menu that opens at the pointer on right-click, or from the context menu key or Shift+F10 when the area has focus. React Aria has no context menu, so this anchors a Popover and Menu to the click position. The browser\'s own menu is replaced only inside the wrapped area. It is hidden by default, so also expose the same actions somewhere visible. Styling comes from Bezel CSS variables, with neutral defaults when they are missing. Target `[data-slot="context-menu-content"]` and its `[data-slot="menu-item"]` rows to override it.',
      },
    },
  },
  render: (args) => (
    <ContextMenu
      {...args}
      tabIndex={0}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 320,
        height: 160,
        border: '1px dashed var(--border, light-dark(oklch(0.922 0 0), oklch(1 0 0 / 10%)))',
        borderRadius: 12,
        color: 'var(--muted-foreground, light-dark(oklch(0.556 0 0), oklch(0.708 0 0)))',
      }}
      menu={
        <>
          <MenuItem id="back" shortcut="⌘[">Back</MenuItem>
          <MenuItem id="forward" shortcut="⌘]" isDisabled>Forward</MenuItem>
          <MenuItem id="reload" shortcut="⌘R">Reload</MenuItem>
          <MenuSeparator />
          <MenuItem id="inspect" variant="destructive">Delete page</MenuItem>
        </>
      }
    >
      Right-click here
    </ContextMenu>
  ),
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

'use client';

import {
  Menu,
  MenuTrigger,
  composeRenderProps,
  type MenuProps,
  type MenuTriggerProps,
  type PopoverProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import listBox from '../_shared/list-box.module.css';
import { MenuPopover } from '../menu/menu';

/**
 * Wraps the trigger and the `DropdownMenuContent`. Any pressable element, such as a `Button`, can
 * be the trigger.
 */
export function DropdownMenu(props: MenuTriggerProps) {
  return <MenuTrigger {...props} />;
}

export type DropdownMenuContentProps<T extends object> = MenuProps<T> & {
  /** Where the menu opens relative to its trigger. It flips when there is no room. */
  placement?: PopoverProps['placement'];
};

/** The list of actions. Fill it with `MenuItem`, `MenuSection` and `MenuSeparator`. */
export function DropdownMenuContent<T extends object>({
  className,
  placement = 'bottom start',
  ...props
}: DropdownMenuContentProps<T>) {
  return (
    <MenuPopover data-slot="dropdown-menu-popover" placement={placement} offset={4}>
      <Menu
        data-slot="dropdown-menu-content"
        {...props}
        className={composeRenderProps(className, (className) => cx(listBox.root, className))}
      />
    </MenuPopover>
  );
}

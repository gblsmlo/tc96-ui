import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import type { SettingsAgentOrderAction } from './types'

/** Props of `SettingsAgentOrderMenu`. */
export interface SettingsAgentOrderMenuProps {
  /** Disables moving up: the row is the first of the list. */
  first: boolean
  /** Accessible name of the menu trigger button. */
  label: string
  /** The texts of the menu items. */
  labels: {
    edit: string
    moveDown: string
    moveUp: string
    remove: string
  }
  /** Disables moving down: the row is the last of the list. */
  last: boolean
  /** Called with the action picked in the menu. */
  onAction: (action: SettingsAgentOrderAction) => void
}

/**
 * Row menu of the ordered lists of an agent: edit, move up, move down and
 * remove. The move that has nowhere to go is disabled.
 */
export function SettingsAgentOrderMenu({
  first,
  label,
  labels,
  last,
  onAction,
}: Readonly<SettingsAgentOrderMenuProps>) {
  return (
    <Menu>
      <MenuTrigger
        aria-label={label}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem onClick={() => onAction('edit')}>{labels.edit}</MenuItem>
        <MenuItem disabled={first} onClick={() => onAction('move-up')}>
          {labels.moveUp}
        </MenuItem>
        <MenuItem disabled={last} onClick={() => onAction('move-down')}>
          {labels.moveDown}
        </MenuItem>
        <MenuItem onClick={() => onAction('remove')} variant="destructive">
          {labels.remove}
        </MenuItem>
      </MenuPopup>
    </Menu>
  )
}

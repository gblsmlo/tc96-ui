import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import type { SettingsRowAction } from './types'

/** Props of SettingsRowActions. */
export interface SettingsRowActionsProps {
  /** The menu items, in order. When the list is empty nothing is rendered. */
  actions: SettingsRowAction[]
  /** Accessible name of the menu trigger button. */
  label: string
  /** Called with the id of the picked item. */
  onAction: (actionId: string) => void
}

/**
 * Row menu of the settings blocks: a ghost icon button that opens the actions
 * of one row. Renders nothing when the list of actions is empty.
 */
export function SettingsRowActions({
  actions,
  label,
  onAction,
}: Readonly<SettingsRowActionsProps>) {
  if (actions.length === 0) return null

  return (
    <Menu>
      <MenuTrigger
        aria-label={label}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {actions.map((action) => (
          <MenuItem
            key={action.id}
            onClick={() => onAction(action.id)}
            variant={action.destructive ? 'destructive' : undefined}
          >
            {action.label}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

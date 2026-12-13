import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import type { StatsAction } from './types'

export interface StatsCardActionsProps {
  /** The menu actions; the menu is not rendered when empty. */
  actions: StatsAction[]
  /** Accessible name of the menu button. */
  label: string
  /** Called with the id of the chosen action. */
  onAction: (actionId: string) => void
}

/**
 * An overflow menu button for a stats card. It renders nothing when `actions`
 * is empty and never decides what an action does; the app handles `onAction`.
 */
export function StatsCardActions({
  actions,
  label,
  onAction,
}: Readonly<StatsCardActionsProps>) {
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

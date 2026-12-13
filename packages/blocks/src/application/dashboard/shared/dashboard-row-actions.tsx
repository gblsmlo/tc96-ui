import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import type { DashboardRowAction } from './types'

export interface DashboardRowActionsProps {
  /** Actions listed in the row menu. */
  actions: DashboardRowAction[]
  /** Accessible name of the menu trigger. */
  label: string
  /** Called with the id of the action the user picks. */
  onAction: (actionId: string) => void
}

/** Menu of actions for one table row. */
export function DashboardRowActions({
  actions,
  label,
  onAction,
}: Readonly<DashboardRowActionsProps>) {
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

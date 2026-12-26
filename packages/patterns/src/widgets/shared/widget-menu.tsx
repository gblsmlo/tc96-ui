'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import type { ReactElement } from 'react'

/** One entry of the actions menu of a widget. */
export interface WidgetAction {
  /** Identifier passed to `onActionSelect`. */
  id: string
  /** Text of the menu item. */
  label: string
}

/** Ellipsis button that opens the actions of a widget. */
export function WidgetMenu({
  actions,
  label,
  onSelect,
}: Readonly<{
  /** Entries of the menu, in display order. */
  actions: readonly WidgetAction[]
  /** Accessible name of the trigger button. */
  label: string
  /** Called with the id of the chosen action. */
  onSelect: (actionId: string) => void
}>): ReactElement {
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button aria-label={label} size="icon-sm" variant="ghost">
            <DotsThreeIcon weight="bold" />
          </Button>
        }
      />
      <MenuPopup align="end">
        {actions.map((action) => (
          <MenuItem key={action.id} onClick={() => onSelect(action.id)}>
            {action.label}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

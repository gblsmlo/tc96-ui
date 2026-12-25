import { DotsThreeVerticalIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import type { CardMenuAction } from './types'

/** Icon-button menu of a card header or item, listing the given actions. Composes `Button` and `Menu`. It holds no state; the app handles the selection. */
export function CardMenu({
  actions,
  label,
  onSelect,
}: Readonly<{
  /** Entries of the menu, in display order. */
  actions: readonly CardMenuAction[]
  /** Accessible name of the trigger button. */
  label: string
  /** Called with the id of the chosen action. */
  onSelect: (actionId: string) => void
}>) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button aria-label={label} size="icon-sm" variant="ghost">
            <DotsThreeVerticalIcon weight="bold" />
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

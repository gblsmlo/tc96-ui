'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import type { ReactElement, ReactNode } from 'react'

export interface RecordGroupItemActionEntry {
  readonly destructive?: boolean
  readonly icon?: ReactNode
  readonly id: string
  readonly label: string
}

interface RecordGroupItemActionsProps {
  readonly actions: readonly RecordGroupItemActionEntry[]
  readonly itemTitle: string
  readonly menuLabel: string
  readonly onAction: (actionId: string) => void
}

export function RecordGroupItemActions({
  actions,
  itemTitle,
  menuLabel,
  onAction,
}: RecordGroupItemActionsProps): ReactElement | null {
  const [only] = actions
  if (!only) return null

  if (actions.length === 1 && only.icon) {
    return (
      <Button
        aria-label={`${only.label}: ${itemTitle}`}
        className="relative"
        data-slot="record-group-item-action"
        onClick={() => onAction(only.id)}
        size="icon-sm"
        variant="ghost"
      >
        {only.icon}
      </Button>
    )
  }

  const safe = actions.filter((action) => !action.destructive)
  const destructive = actions.filter((action) => action.destructive)
  const label = `${menuLabel}: ${itemTitle}`

  return (
    <Menu>
      <MenuTrigger
        aria-label={label}
        className="relative"
        data-slot="record-group-item-actions"
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end" aria-label={label}>
        {safe.map((action) => (
          <MenuItem key={action.id} onClick={() => onAction(action.id)}>
            {action.icon}
            {action.label}
          </MenuItem>
        ))}
        {safe.length > 0 && destructive.length > 0 ? <MenuSeparator /> : null}
        {destructive.map((action) => (
          <MenuItem
            key={action.id}
            onClick={() => onAction(action.id)}
            variant="destructive"
          >
            {action.icon}
            {action.label}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

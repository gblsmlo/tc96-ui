'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/ui/menu'
import type { ReactNode } from 'react'
import type { RecordGroupRowAction } from './types'

export interface RecordGroupRowMenuProps {
  actions: readonly RecordGroupRowAction[]
  children?: ReactNode
  label: string
  onAction: (actionId: string) => void
}

export function RecordGroupRowMenu({
  actions,
  children,
  label,
  onAction,
}: Readonly<RecordGroupRowMenuProps>) {
  const safe = actions.filter((action) => !action.destructive)
  const destructive = actions.filter((action) => action.destructive)

  if (actions.length === 0 && !children) return null

  return (
    <Menu>
      <MenuTrigger
        aria-label={label}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {safe.map(({ icon, id, label: itemLabel }) => (
          <MenuItem key={id} onClick={() => onAction(id)}>
            {icon}
            {itemLabel}
          </MenuItem>
        ))}
        {children ? (
          <>
            {safe.length > 0 ? <MenuSeparator /> : null}
            {children}
          </>
        ) : null}
        {destructive.length > 0 ? <MenuSeparator /> : null}
        {destructive.map(({ icon, id, label: itemLabel }) => (
          <MenuItem key={id} onClick={() => onAction(id)} variant="destructive">
            {icon}
            {itemLabel}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

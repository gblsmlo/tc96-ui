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
  /** Actions of the row; the destructive ones go after a separator. */
  actions: readonly RecordGroupRowAction[]
  /** Extra menu content placed between the safe and the destructive actions. */
  children?: ReactNode
  /** Accessible label of the three-dots trigger. */
  label: string
  /** Called with the id of the chosen action. */
  onAction: (actionId: string) => void
}

/** The three-dots menu of a row in a record group, built from the `ui` menu and button. It renders nothing when there are no actions and no children, and it never runs an action itself. */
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

'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/ui/menu'
import type { ReactNode } from 'react'
import type { CollectionViewRowAction } from '../lib/row-actions'
import type { CollectionViewIcon } from '../types/parts'

export interface CollectionViewRowMenuProps<D> {
  actions: readonly CollectionViewRowAction<D>[]
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  label: string
  onRun: (action: CollectionViewRowAction<D>) => void
}

export function CollectionViewRowMenu<D>({
  actions,
  icons,
  label,
  onRun,
}: Readonly<CollectionViewRowMenuProps<D>>): ReactNode {
  return (
    <Menu>
      <MenuTrigger
        aria-label={label}
        render={<Button size="icon-sm" type="button" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {actions.map((action) => {
          const Icon =
            action.icon === undefined ? undefined : icons[action.icon]
          return (
            <MenuItem
              key={String(action.id)}
              onClick={() => onRun(action)}
              variant={action.tone}
            >
              {Icon === undefined ? null : <Icon />}
              {action.label}
            </MenuItem>
          )
        })}
      </MenuPopup>
    </Menu>
  )
}

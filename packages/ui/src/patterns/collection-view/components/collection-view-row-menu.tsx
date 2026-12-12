'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/ui/button'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@tc96/ui/menu'
import { Fragment, type ReactNode } from 'react'
import type { CollectionViewRowAction } from '../lib/row-actions'
import type { CollectionViewIcon } from '../types/parts'

export interface CollectionViewRowMenuProps<D> {
  actions: readonly CollectionViewRowAction<D>[]
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  label: string
  onRun: (action: CollectionViewRowAction<D>, choice?: string) => void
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
        {actions.map((action, index) => {
          const Icon =
            action.icon === undefined ? undefined : icons[action.icon]
          const separated =
            action.tone === 'destructive' &&
            index > 0 &&
            actions[index - 1]?.tone !== 'destructive'
          return (
            <Fragment key={String(action.id)}>
              {separated ? <MenuSeparator /> : null}
              {action.choices === null ? (
                <MenuItem onClick={() => onRun(action)} variant={action.tone}>
                  {Icon === undefined ? null : <Icon />}
                  {action.label}
                </MenuItem>
              ) : (
                <MenuSub>
                  <MenuSubTrigger>
                    {Icon === undefined ? null : <Icon />}
                    {action.label}
                  </MenuSubTrigger>
                  <MenuSubPopup>
                    {action.choices.map((choice) => (
                      <MenuItem
                        key={choice.id}
                        onClick={() => onRun(action, choice.id)}
                      >
                        {choice.label}
                      </MenuItem>
                    ))}
                  </MenuSubPopup>
                </MenuSub>
              )}
            </Fragment>
          )
        })}
      </MenuPopup>
    </Menu>
  )
}

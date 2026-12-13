'use client'

import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import type { ReactNode } from 'react'

export interface ViewSettingsMenuButtonProps {
  /** Content of the submenu. */
  children: ReactNode
  /** Icon of the row. */
  icon: PhosphorIcon
  /** Text of the row. */
  label: string
  /** Content at the end of the row, such as the current value. */
  trailing?: ReactNode
}

/** Row of the settings menu that opens a submenu. */
export function ViewSettingsMenuButton({
  children,
  icon: Icon,
  label,
  trailing,
}: Readonly<ViewSettingsMenuButtonProps>) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <ToolbarButton
            render={
              <Button
                aria-label={label}
                size={trailing ? 'default' : 'icon'}
                type="button"
                variant="ghost"
              />
            }
          />
        }
      >
        <Icon aria-hidden="true" />
        {trailing}
      </MenuTrigger>
      <MenuPopup align="end">{children}</MenuPopup>
    </Menu>
  )
}

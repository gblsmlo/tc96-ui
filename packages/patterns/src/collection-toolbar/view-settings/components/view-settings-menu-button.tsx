'use client'

import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import type { ReactNode } from 'react'

export interface ViewSettingsMenuButtonProps {
  /** Content of the menu. */
  children: ReactNode
  /** Icon of the button. */
  icon: PhosphorIcon
  /** Accessible name of the button. */
  label: string
  /** Content after the icon, such as the current value. */
  trailing?: ReactNode
}

/** Toolbar button, beside `ViewSettings`, that opens a menu of its own. */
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

'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import type { ReactElement, ReactNode } from 'react'
import { useNavbarContext } from '../../store/navbar-context'

export interface NavbarMenuProps {
  /** The `MenuItem`s of the menu. */
  children?: ReactNode
}

/** The menu behind the three dots, for the actions that do not fit in the bar. */
export function NavbarMenu({
  children,
}: Readonly<NavbarMenuProps>): ReactElement {
  const { labels } = useNavbarContext('NavbarMenu')

  return (
    <Menu>
      <MenuTrigger
        render={
          <Button aria-label={labels.actions} size="icon-sm" variant="ghost" />
        }
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end" className="min-w-48">
        {children}
      </MenuPopup>
    </Menu>
  )
}

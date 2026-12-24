'use client'

import { getInitials } from '@tc96/core/helpers/initials'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import type { ReactElement, ReactNode } from 'react'
import { HeaderAccountItems } from '../../../header-shared/components/header-account-items'
import type { NavbarTheme, NavbarUser } from '../../core'
import { useNavbarContext } from '../../store/navbar-context'

export interface NavbarUserMenuProps {
  /** The `MenuItem`s of the app, under the name of the person. */
  children?: ReactNode
  /** Called by the sign out action; without it the action is not rendered. */
  onSignOut?: () => void
  /**
   * Called with the theme picked; without it the theme group is not rendered.
   */
  onThemeChange?: (theme: NavbarTheme) => void
  /** The current theme, shown as selected. */
  theme?: NavbarTheme
  /** The signed-in person. */
  user: NavbarUser
}

/** The account menu behind the avatar: the person, the items of the app, the theme choice and sign out. */
export function NavbarUserMenu({
  children,
  onSignOut,
  onThemeChange,
  theme,
  user,
}: Readonly<NavbarUserMenuProps>): ReactElement {
  const { labels } = useNavbarContext('NavbarUserMenu')

  return (
    <Menu>
      <MenuTrigger
        render={
          <Button aria-label={labels.account} size="icon" variant="ghost" />
        }
      >
        <Avatar>
          {user.avatarUrl ? <AvatarImage alt="" src={user.avatarUrl} /> : null}
          <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
        </Avatar>
      </MenuTrigger>
      <MenuPopup align="end" className="min-w-56">
        <HeaderAccountItems
          heading={
            <>
              <span className="block font-medium text-foreground">
                {user.name}
              </span>
              {user.email ? (
                <span className="block font-normal">{user.email}</span>
              ) : null}
            </>
          }
          labels={labels}
          onSignOut={onSignOut}
          onThemeChange={onThemeChange}
          theme={theme}
        >
          {children}
        </HeaderAccountItems>
      </MenuPopup>
    </Menu>
  )
}

'use client'

import { getInitials } from '@tc96/core/helpers/initials'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import type { ReactElement, ReactNode } from 'react'
import { HeaderAccountItems } from '../../../header-shared/components/header-account-items'
import type { NavbarAction, NavbarTheme, NavbarUser } from '../../core'
import { useNavbarContext } from '../../store/navbar-context'

export interface NavbarUserMenuProps {
  /** `MenuItem`s at the end of the menu, for what `userActions` cannot hold. */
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
  /** Extra items of the account menu. */
  userActions?: NavbarAction[]
}

/** The account menu behind the avatar: the person, extra actions, the theme choice and sign out. */
export function NavbarUserMenu({
  children,
  onSignOut,
  onThemeChange,
  theme,
  user,
  userActions,
}: Readonly<NavbarUserMenuProps>): ReactElement {
  const { labels } = useNavbarContext('NavbarUserMenu')

  return (
    <Menu>
      <MenuTrigger
        render={
          <Button aria-label={labels.account} size="icon-sm" variant="ghost" />
        }
      >
        <Avatar className="[--avatar-size:--spacing(7)]">
          {user.avatarUrl ? <AvatarImage alt="" src={user.avatarUrl} /> : null}
          <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
        </Avatar>
      </MenuTrigger>
      <MenuPopup align="end" className="min-w-56">
        <HeaderAccountItems
          actions={userActions}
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
        />
        {children ? (
          <>
            <MenuSeparator />
            {children}
          </>
        ) : null}
      </MenuPopup>
    </Menu>
  )
}

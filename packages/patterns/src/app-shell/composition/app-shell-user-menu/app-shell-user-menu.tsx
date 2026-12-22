'use client'

import { CaretUpDownIcon, SignOutIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { getInitials } from '@tc96/core/helpers/initials'
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@tc96/primitives/sidebar'
import type { ReactElement } from 'react'
import type { ShellAction, ShellTheme, ShellUser } from '../../core'
import { useAppShellContext } from '../../store/app-shell-context'

interface UserAvatarProps {
  /**
   * The person whose avatar is shown; the initials fill it without a photo.
   */
  user: ShellUser
}

/** The avatar of the signed-in person, with initials as the fallback. */
function UserAvatar({ user }: Readonly<UserAvatarProps>): ReactElement {
  return (
    <Avatar>
      {user.avatarUrl ? <AvatarImage alt="" src={user.avatarUrl} /> : null}
      <AvatarFallback className="text-foreground">
        {getInitials(user.name)}
      </AvatarFallback>
    </Avatar>
  )
}

export interface AppShellUserMenuProps {
  /** Renders the trigger as the avatar only. */
  compact?: boolean
  /** Called by the sign out action; without it the action is not rendered. */
  onSignOut?: () => void
  /**
   * Called with the theme picked; without it the theme group is not rendered.
   */
  onThemeChange?: (theme: ShellTheme) => void
  /** The current theme, shown as selected. */
  theme?: ShellTheme
  /** The signed-in person. */
  user: ShellUser
  /** Extra items of the account menu. */
  userActions?: ShellAction[]
}

/**
 * The account menu of the sidebar footer: the person, extra actions, the theme choice and sign out.
 */
export function AppShellUserMenu({
  compact = false,
  onSignOut,
  onThemeChange,
  theme,
  user,
  userActions,
}: Readonly<AppShellUserMenuProps>): ReactElement {
  const { labels } = useAppShellContext('AppShellUserMenu')
  const { isMobile } = useSidebar()
  const themes: { label: string; value: ShellTheme }[] = [
    { label: labels.themeLight, value: 'light' },
    { label: labels.themeDark, value: 'dark' },
    { label: labels.themeSystem, value: 'system' },
  ]

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Menu>
          <MenuTrigger
            render={
              <SidebarMenuButton
                className={compact ? 'h-8 p-0' : undefined}
                size="lg"
                tooltip={
                  compact
                    ? { children: labels.account, hidden: false }
                    : labels.account
                }
              />
            }
          >
            <UserAvatar user={user} />
            <span className="grid flex-1 text-start text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="truncate text-xs">{user.email}</span>
            </span>
            <CaretUpDownIcon aria-hidden="true" className="ms-auto" />
          </MenuTrigger>
          <MenuPopup
            align="end"
            className="min-w-56"
            side={isMobile ? 'bottom' : 'right'}
          >
            <MenuGroup>
              <MenuGroupLabel>{labels.account}</MenuGroupLabel>
              {userActions?.map((action) => (
                <MenuItem
                  key={action.label}
                  onClick={action.onSelect}
                  variant={action.variant}
                >
                  {action.icon}
                  {action.label}
                </MenuItem>
              ))}
            </MenuGroup>
            {theme && onThemeChange ? (
              <>
                <MenuSeparator />
                <MenuGroup>
                  <MenuGroupLabel>{labels.theme}</MenuGroupLabel>
                  <MenuRadioGroup
                    onValueChange={(value) =>
                      onThemeChange(value as ShellTheme)
                    }
                    value={theme}
                  >
                    {themes.map((option) => (
                      <MenuRadioItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                </MenuGroup>
              </>
            ) : null}
            {onSignOut ? (
              <>
                <MenuSeparator />
                <MenuItem onClick={onSignOut}>
                  <SignOutIcon aria-hidden="true" />
                  {labels.signOut}
                </MenuItem>
              </>
            ) : null}
          </MenuPopup>
        </Menu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { getInitials } from '@tc96/core/helpers/initials'
import type { ReactElement } from 'react'
import { HeaderAccountItems } from '../../../header-shared/components/header-account-items'
import { ShellIdentityMenu } from '../../components/shell-identity'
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
      <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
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
  return (
    <ShellIdentityMenu
      align="end"
      compact={compact}
      compactHint={labels.account}
      detail={user.email}
      hint={labels.account}
      media={<UserAvatar user={user} />}
      name={user.name}
    >
      <HeaderAccountItems
        actions={userActions}
        heading={labels.account}
        labels={labels}
        onSignOut={onSignOut}
        onThemeChange={onThemeChange}
        theme={theme}
      />
    </ShellIdentityMenu>
  )
}

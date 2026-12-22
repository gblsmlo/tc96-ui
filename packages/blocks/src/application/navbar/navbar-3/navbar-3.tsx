'use client'

import {
  Navbar,
  NavbarCenter,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarNotifications } from '@tc96/patterns/navbar/composition/navbar-notifications/navbar-notifications'
import { NavbarSearch } from '@tc96/patterns/navbar/composition/navbar-search/navbar-search'
import { NavbarUserMenu } from '@tc96/patterns/navbar/composition/navbar-user-menu/navbar-user-menu'
import { type ReactElement, useMemo } from 'react'
import { defaultNavbar3Labels } from './labels'
import type { Navbar3Props } from './types'

/**
 * Application header with a logo slot, a command palette search over route
 * groups (opened with the search field or Cmd/Ctrl+K), a notifications popover
 * and a user menu. It assembles the `navbar` pattern; navigation is delegated
 * to `onNavigate`.
 */
export function Navbar3({
  labels,
  logo,
  notifications,
  onNavigate,
  onNotificationSelect,
  onNotificationsOpenChange,
  onUserAction,
  routes,
  user,
  userActions,
}: Readonly<Navbar3Props>): ReactElement {
  const searchGroups = useMemo(
    () =>
      routes
        .filter((group) => group.routes.length)
        .map((group) => ({
          items: group.routes.map(({ href, label }) => ({
            label,
            value: href,
          })),
          value: group.label,
        })),
    [routes],
  )

  return (
    <Navbar labels={{ ...defaultNavbar3Labels, ...labels }}>
      <NavbarStart>{logo}</NavbarStart>
      <NavbarCenter>
        <NavbarSearch
          groups={searchGroups}
          onSelect={onNavigate}
          variant="field"
        />
      </NavbarCenter>
      <NavbarEnd>
        <NavbarNotifications
          notifications={notifications}
          onNotificationSelect={onNotificationSelect}
          onOpenChange={onNotificationsOpenChange}
        />
        <NavbarUserMenu
          user={user}
          userActions={userActions?.map(({ icon, id, label, variant }) => ({
            icon,
            label,
            onSelect: () => onUserAction?.(id),
            variant,
          }))}
        />
      </NavbarEnd>
    </Navbar>
  )
}

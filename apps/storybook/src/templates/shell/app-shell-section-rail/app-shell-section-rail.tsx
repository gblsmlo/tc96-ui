'use client'

import { AppShell } from '@tc96/patterns/app-shell/composition/app-shell/app-shell'
import { AppShellBackButton } from '@tc96/patterns/app-shell/composition/app-shell-back-button/app-shell-back-button'
import {
  AppShellMain,
  AppShellMainBody,
  AppShellMainHeader,
} from '@tc96/patterns/app-shell/composition/app-shell-main/app-shell-main'
import { AppShellNav } from '@tc96/patterns/app-shell/composition/app-shell-nav/app-shell-nav'
import { AppShellNotifications } from '@tc96/patterns/app-shell/composition/app-shell-notifications/app-shell-notifications'
import { AppShellSearch } from '@tc96/patterns/app-shell/composition/app-shell-search/app-shell-search'
import { AppShellSections } from '@tc96/patterns/app-shell/composition/app-shell-sections/app-shell-sections'
import {
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellSidebarPanel,
  AppShellSidebarRail,
  AppShellSidebarTitle,
} from '@tc96/patterns/app-shell/composition/app-shell-sidebar/app-shell-sidebar'
import { AppShellUserMenu } from '@tc96/patterns/app-shell/composition/app-shell-user-menu/app-shell-user-menu'
import { AppShellWorkspaceSwitcher } from '@tc96/patterns/app-shell/composition/app-shell-workspace-switcher/app-shell-workspace-switcher'
import type {
  ShellNotification,
  ShellSection,
} from '@tc96/patterns/app-shell/core'
import type { ReactElement } from 'react'
import type { AppShellBaseProps } from '../shared/types'

export interface AppShellSectionRailProps extends Omit<
  AppShellBaseProps,
  'navigation'
> {
  /**
   * Notifications listed by the bell in the header; without them the bell is not rendered.
   */
  notifications?: ShellNotification[]
  /** Called by the mark-all-read action of the notifications. */
  onMarkAllRead?: () => void
  /** Called with the href of the page picked in the search dialog. */
  onNavigate?: (href: string) => void
  /** Called with the id of the notification that was picked. */
  onNotificationSelect?: (notificationId: string) => void
  /** Called with the id of the section picked in the rail. */
  onSectionChange?: (sectionId: string) => void
  /** Id of the current section; its navigation fills the second sidebar. */
  sectionId: string
  /** The sections of the icon rail, each with its own navigation. */
  sections: ShellSection[]
}

/**
 * An application shell with two sidebar columns: an icon rail of sections and a panel with the navigation of the current section, plus search and notifications in the header. It only assembles the `app-shell` pattern; the current section is controlled.
 */
export function AppShellSectionRail({
  actions,
  breadcrumbs,
  children,
  defaultOpen,
  labels,
  notifications,
  onMarkAllRead,
  onNavigate,
  onNotificationSelect,
  onOpenChange,
  onSectionChange,
  onSignOut,
  onThemeChange,
  onWorkspaceChange,
  open,
  padded,
  scrollArea,
  renderLink,
  sectionId,
  sections,
  settings,
  theme,
  user,
  userActions,
  workspaceId,
  workspaces,
}: Readonly<AppShellSectionRailProps>): ReactElement {
  const active =
    sections.find((section) => section.id === sectionId) ?? sections[0]
  const searchGroups = sections.map((section) => ({
    items: section.navigation.flatMap((group) => group.items),
    label: section.title,
  }))

  return (
    <AppShell
      defaultOpen={defaultOpen}
      labels={labels}
      layout="rail"
      onOpenChange={onOpenChange}
      open={open}
      renderLink={renderLink}
    >
      <AppShellSidebar>
        <AppShellSidebarRail>
          <AppShellSidebarHeader>
            <AppShellWorkspaceSwitcher
              compact
              onWorkspaceChange={onWorkspaceChange}
              workspaceId={workspaceId}
              workspaces={workspaces}
            />
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellSections
              onSectionChange={onSectionChange}
              sectionId={settings ? undefined : active?.id}
              sections={sections}
            />
          </AppShellSidebarContent>
          <AppShellSidebarFooter>
            <AppShellUserMenu
              compact
              onSignOut={onSignOut}
              onThemeChange={onThemeChange}
              theme={theme}
              user={user}
              userActions={userActions}
            />
          </AppShellSidebarFooter>
        </AppShellSidebarRail>
        <AppShellSidebarPanel>
          <AppShellSidebarHeader height="bar">
            {settings ? (
              <AppShellBackButton settings={settings} />
            ) : (
              <AppShellSidebarTitle>{active?.title}</AppShellSidebarTitle>
            )}
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            {settings ? (
              <AppShellNav groups={settings.navigation} level="settings" />
            ) : (
              <AppShellNav
                groups={active?.navigation ?? []}
                label={active?.title}
              />
            )}
          </AppShellSidebarContent>
        </AppShellSidebarPanel>
      </AppShellSidebar>
      <AppShellMain>
        <AppShellMainHeader breadcrumbs={breadcrumbs}>
          <AppShellSearch
            groups={searchGroups}
            onNavigate={onNavigate}
            placement="header"
          />
          {notifications ? (
            <AppShellNotifications
              notifications={notifications}
              onMarkAllRead={onMarkAllRead}
              onNotificationSelect={onNotificationSelect}
            />
          ) : null}
          {actions}
        </AppShellMainHeader>
        <AppShellMainBody padded={padded} scrollArea={scrollArea}>
          {children}
        </AppShellMainBody>
      </AppShellMain>
    </AppShell>
  )
}

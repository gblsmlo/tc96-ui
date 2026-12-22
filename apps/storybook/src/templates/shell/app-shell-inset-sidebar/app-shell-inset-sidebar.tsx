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
import { AppShellProjects } from '@tc96/patterns/app-shell/composition/app-shell-projects/app-shell-projects'
import {
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
} from '@tc96/patterns/app-shell/composition/app-shell-sidebar/app-shell-sidebar'
import { AppShellUsage } from '@tc96/patterns/app-shell/composition/app-shell-usage/app-shell-usage'
import { AppShellUserMenu } from '@tc96/patterns/app-shell/composition/app-shell-user-menu/app-shell-user-menu'
import { AppShellWorkspaceSwitcher } from '@tc96/patterns/app-shell/composition/app-shell-workspace-switcher/app-shell-workspace-switcher'
import type {
  ShellNotification,
  ShellProject,
  ShellUsage,
} from '@tc96/patterns/app-shell/core'
import type { ReactElement } from 'react'
import type { AppShellBaseProps } from '../shared/types'

export interface AppShellInsetSidebarProps extends AppShellBaseProps {
  /**
   * Notifications listed by the bell in the header; without them the bell is not rendered.
   */
  notifications?: ShellNotification[]
  /** Called by the mark-all-read action of the notifications. */
  onMarkAllRead?: () => void
  /** Called with the id of the notification that was picked. */
  onNotificationSelect?: (notificationId: string) => void
  /** Projects listed under the navigation. */
  projects?: ShellProject[]
  /** Usage card shown above the account menu. */
  usage?: ShellUsage
}

/**
 * An application shell with an inset sidebar, a project list, a usage card above the account menu and a notifications bell in the header. It only assembles the `app-shell` pattern.
 */
export function AppShellInsetSidebar({
  actions,
  breadcrumbs,
  children,
  defaultOpen,
  labels,
  navigation,
  notifications,
  onMarkAllRead,
  onNotificationSelect,
  onOpenChange,
  onSignOut,
  onThemeChange,
  onWorkspaceChange,
  open,
  padded,
  projects,
  renderLink,
  scrollArea,
  settings,
  theme,
  usage,
  user,
  userActions,
  workspaceId,
  workspaces,
}: Readonly<AppShellInsetSidebarProps>): ReactElement {
  return (
    <AppShell
      defaultOpen={defaultOpen}
      labels={labels}
      onOpenChange={onOpenChange}
      open={open}
      renderLink={renderLink}
    >
      <AppShellSidebar variant="inset">
        <AppShellSidebarHeader>
          {settings ? (
            <AppShellBackButton settings={settings} />
          ) : (
            <AppShellWorkspaceSwitcher
              onWorkspaceChange={onWorkspaceChange}
              workspaceId={workspaceId}
              workspaces={workspaces}
            />
          )}
        </AppShellSidebarHeader>
        <AppShellSidebarContent>
          {settings ? (
            <AppShellNav groups={settings.navigation} level="settings" />
          ) : (
            <>
              <AppShellNav groups={navigation} />
              {projects?.length ? (
                <AppShellProjects projects={projects} />
              ) : null}
            </>
          )}
        </AppShellSidebarContent>
        {settings ? null : (
          <AppShellSidebarFooter>
            {usage ? <AppShellUsage usage={usage} /> : null}
            <AppShellUserMenu
              onSignOut={onSignOut}
              onThemeChange={onThemeChange}
              theme={theme}
              user={user}
              userActions={userActions}
            />
          </AppShellSidebarFooter>
        )}
      </AppShellSidebar>
      <AppShellMain>
        <AppShellMainHeader breadcrumbs={breadcrumbs}>
          {notifications || actions ? (
            <>
              {notifications ? (
                <AppShellNotifications
                  notifications={notifications}
                  onMarkAllRead={onMarkAllRead}
                  onNotificationSelect={onNotificationSelect}
                />
              ) : null}
              {actions}
            </>
          ) : null}
        </AppShellMainHeader>
        <AppShellMainBody padded={padded} scrollArea={scrollArea}>
          {children}
        </AppShellMainBody>
      </AppShellMain>
    </AppShell>
  )
}

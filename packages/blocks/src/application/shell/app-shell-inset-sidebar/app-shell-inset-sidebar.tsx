'use client'

import { renderAnchor } from '@tc96/primitives/render-anchor'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from '@tc96/primitives/sidebar'
import type { ReactElement } from 'react'
import { resolveShellLabels } from '../shared/labels'
import { ShellBackButton } from '../shared/shell-back-button'
import { ShellContent } from '../shared/shell-content'
import { ShellHeader } from '../shared/shell-header'
import { ShellNav } from '../shared/shell-nav'
import { ShellNotifications } from '../shared/shell-notifications'
import type { AppShellBaseProps, ShellNotification } from '../shared/types'
import { UserMenu } from '../shared/user-menu'
import { WorkspaceSwitcher } from '../shared/workspace-switcher'
import { ProjectNav, type ShellProject } from './project-nav'
import { type ShellUsage, UsageCard } from './usage-card'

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
 * An application shell with an inset sidebar, a project list, a usage card above the account menu and a notifications bell in the header. Composes COSS sidebar parts, `Gauge` and the shared shell pieces. It never routes, fetches or applies a theme.
 */
export function AppShellInsetSidebar({
  actions,
  breadcrumbs,
  children,
  defaultOpen,
  labels: labelsProp,
  navigation,
  notifications,
  onMarkAllRead,
  onNotificationSelect,
  onOpenChange,
  onSignOut,
  onThemeChange,
  onWorkspaceChange,
  open,
  padded = true,
  scrollArea = true,
  projects,
  renderLink = renderAnchor,
  settings,
  theme,
  usage,
  user,
  userActions,
  workspaceId,
  workspaces,
}: Readonly<AppShellInsetSidebarProps>): ReactElement {
  const labels = resolveShellLabels(labelsProp)

  return (
    <SidebarProvider
      className="h-svh"
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      open={open}
    >
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          {settings ? (
            <ShellBackButton
              labels={labels}
              renderLink={renderLink}
              settings={settings}
            />
          ) : (
            <WorkspaceSwitcher
              labels={labels}
              onWorkspaceChange={onWorkspaceChange}
              workspaceId={workspaceId}
              workspaces={workspaces}
            />
          )}
        </SidebarHeader>
        <SidebarContent>
          <ShellNav
            groups={settings ? settings.navigation : navigation}
            label={settings ? labels.settingsNavigation : labels.navigation}
            labels={labels}
            renderLink={renderLink}
          />
          {!settings && projects?.length ? (
            <ProjectNav
              label={labels.projects}
              projects={projects}
              renderLink={renderLink}
            />
          ) : null}
        </SidebarContent>
        {settings ? null : (
          <SidebarFooter>
            {usage ? <UsageCard usage={usage} /> : null}
            <UserMenu
              labels={labels}
              onSignOut={onSignOut}
              onThemeChange={onThemeChange}
              theme={theme}
              user={user}
              userActions={userActions}
            />
          </SidebarFooter>
        )}
      </Sidebar>
      <SidebarInset className="min-h-0 min-w-0">
        <ShellHeader
          actions={
            notifications || actions ? (
              <>
                {notifications ? (
                  <ShellNotifications
                    labels={labels}
                    notifications={notifications}
                    onMarkAllRead={onMarkAllRead}
                    onNotificationSelect={onNotificationSelect}
                  />
                ) : null}
                {actions}
              </>
            ) : undefined
          }
          breadcrumbs={breadcrumbs}
          labels={labels}
          renderLink={renderLink}
        />
        <ShellContent padded={padded} scrollArea={scrollArea}>
          {children}
        </ShellContent>
      </SidebarInset>
    </SidebarProvider>
  )
}

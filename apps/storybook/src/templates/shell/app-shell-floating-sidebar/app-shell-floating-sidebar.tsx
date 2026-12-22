'use client'

import { AppShell } from '@tc96/patterns/app-shell/composition/app-shell/app-shell'
import { AppShellBackButton } from '@tc96/patterns/app-shell/composition/app-shell-back-button/app-shell-back-button'
import {
  AppShellMain,
  AppShellMainBody,
  AppShellMainHeader,
} from '@tc96/patterns/app-shell/composition/app-shell-main/app-shell-main'
import { AppShellNav } from '@tc96/patterns/app-shell/composition/app-shell-nav/app-shell-nav'
import { AppShellSearch } from '@tc96/patterns/app-shell/composition/app-shell-search/app-shell-search'
import {
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
} from '@tc96/patterns/app-shell/composition/app-shell-sidebar/app-shell-sidebar'
import { AppShellUserMenu } from '@tc96/patterns/app-shell/composition/app-shell-user-menu/app-shell-user-menu'
import { AppShellWorkspaceSwitcher } from '@tc96/patterns/app-shell/composition/app-shell-workspace-switcher/app-shell-workspace-switcher'
import type { ReactElement } from 'react'
import type { AppShellBaseProps } from '../shared/types'

export interface AppShellFloatingSidebarProps extends AppShellBaseProps {
  /** Called with the href of the page picked in the search dialog. */
  onNavigate?: (href: string) => void
}

/**
 * An application shell with a floating sidebar and a search dialog over the navigation, under the workspace switcher. It only assembles the `app-shell` pattern.
 */
export function AppShellFloatingSidebar({
  actions,
  breadcrumbs,
  children,
  defaultOpen,
  labels,
  navigation,
  onNavigate,
  onOpenChange,
  onSignOut,
  onThemeChange,
  onWorkspaceChange,
  open,
  padded,
  renderLink,
  scrollArea,
  settings,
  theme,
  user,
  userActions,
  workspaceId,
  workspaces,
}: Readonly<AppShellFloatingSidebarProps>): ReactElement {
  return (
    <AppShell
      defaultOpen={defaultOpen}
      labels={labels}
      onOpenChange={onOpenChange}
      open={open}
      renderLink={renderLink}
    >
      <AppShellSidebar variant="floating">
        <AppShellSidebarHeader>
          {settings ? (
            <AppShellBackButton settings={settings} />
          ) : (
            <>
              <AppShellWorkspaceSwitcher
                onWorkspaceChange={onWorkspaceChange}
                workspaceId={workspaceId}
                workspaces={workspaces}
              />
              <AppShellSearch groups={navigation} onNavigate={onNavigate} />
            </>
          )}
        </AppShellSidebarHeader>
        <AppShellSidebarContent>
          {settings ? (
            <AppShellNav groups={settings.navigation} level="settings" />
          ) : (
            <AppShellNav groups={navigation} />
          )}
        </AppShellSidebarContent>
        {settings ? null : (
          <AppShellSidebarFooter>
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
          {actions}
        </AppShellMainHeader>
        <AppShellMainBody padded={padded} scrollArea={scrollArea}>
          {children}
        </AppShellMainBody>
      </AppShellMain>
    </AppShell>
  )
}

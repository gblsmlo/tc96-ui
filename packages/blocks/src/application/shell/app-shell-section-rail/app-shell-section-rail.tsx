'use client'

import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { Separator } from '@tc96/primitives/separator'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from '@tc96/primitives/sidebar'
import type { CSSProperties, ReactElement } from 'react'
import { resolveShellLabels } from '../shared/labels'
import { ShellBackButton } from '../shared/shell-back-button'
import { ShellContent } from '../shared/shell-content'
import { ShellHeader } from '../shared/shell-header'
import { ShellNav } from '../shared/shell-nav'
import { ShellNotifications } from '../shared/shell-notifications'
import { ShellSearch, ShellSearchShortcut } from '../shared/shell-search'
import type { AppShellBaseProps, ShellNotification } from '../shared/types'
import { UserMenu } from '../shared/user-menu'
import { WorkspaceSwitcher } from '../shared/workspace-switcher'
import { SectionRail, type ShellSection } from './section-rail'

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

const sidebarWidth = {
  '--sidebar-width': 'calc(var(--sidebar-width-icon) + 16rem)',
} as CSSProperties

/**
 * An application shell with two sidebars: an icon rail of sections and a second sidebar with the navigation of the current section, plus search and notifications in the header. Composes COSS sidebar parts, `Separator` and the shared shell pieces. It never routes, fetches or applies a theme: the current section is controlled.
 */
export function AppShellSectionRail({
  actions,
  breadcrumbs,
  children,
  defaultOpen,
  labels: labelsProp,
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
  padded = true,
  scrollArea = true,
  renderLink = renderAnchor,
  sectionId,
  sections,
  settings,
  theme,
  user,
  userActions,
  workspaceId,
  workspaces,
}: Readonly<AppShellSectionRailProps>): ReactElement {
  const labels = resolveShellLabels(labelsProp)
  const active =
    sections.find((section) => section.id === sectionId) ?? sections[0]
  const searchGroups = sections.map((section) => ({
    items: section.navigation.flatMap((group) => group.items),
    label: section.title,
  }))

  return (
    <SidebarProvider
      className="h-svh"
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      open={open}
      style={sidebarWidth}
    >
      <Sidebar
        className="overflow-hidden *:data-[sidebar=sidebar]:flex-row"
        collapsible="icon"
      >
        <Sidebar className="w-(--sidebar-width-icon)" collapsible="none">
          <SidebarHeader>
            <WorkspaceSwitcher
              compact
              labels={labels}
              onWorkspaceChange={onWorkspaceChange}
              workspaceId={workspaceId}
              workspaces={workspaces}
            />
          </SidebarHeader>
          <SidebarContent className="px-2">
            <SectionRail
              label={labels.sections}
              onSectionChange={onSectionChange}
              sectionId={settings ? '' : (active?.id ?? sectionId)}
              sections={sections}
            />
          </SidebarContent>
          <SidebarFooter>
            <UserMenu
              compact
              labels={labels}
              onSignOut={onSignOut}
              onThemeChange={onThemeChange}
              theme={theme}
              user={user}
              userActions={userActions}
            />
          </SidebarFooter>
        </Sidebar>
        <Separator orientation="vertical" />
        <Sidebar className="min-w-0 flex-1" collapsible="none">
          {settings ? (
            <>
              <SidebarHeader className="h-14 justify-center">
                <ShellBackButton
                  labels={labels}
                  renderLink={renderLink}
                  settings={settings}
                />
              </SidebarHeader>
              <SidebarContent>
                <ShellNav
                  groups={settings.navigation}
                  label={labels.settingsNavigation}
                  labels={labels}
                  renderLink={renderLink}
                />
              </SidebarContent>
            </>
          ) : null}
          {!settings && active ? (
            <>
              <SidebarHeader className="h-14 justify-center px-4">
                <h2 className="truncate font-medium text-base">
                  {active.title}
                </h2>
              </SidebarHeader>
              <SidebarContent>
                <ShellNav
                  groups={active.navigation}
                  label={active.title}
                  labels={labels}
                  renderLink={renderLink}
                />
              </SidebarContent>
            </>
          ) : null}
        </Sidebar>
      </Sidebar>
      <SidebarInset className="min-h-0 min-w-0">
        <ShellHeader
          actions={
            <>
              <ShellSearch
                groups={searchGroups}
                labels={labels}
                onNavigate={onNavigate}
                trigger={<Button size="sm" variant="outline" />}
              >
                <MagnifyingGlassIcon aria-hidden="true" />
                <span className="max-sm:sr-only">{labels.search}</span>
                <span className="max-sm:hidden">
                  <ShellSearchShortcut />
                </span>
              </ShellSearch>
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

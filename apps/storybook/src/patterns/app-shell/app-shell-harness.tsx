import {
  AppShell,
  AppShellBackButton,
  AppShellMain,
  AppShellMainBody,
  AppShellMainHeader,
  AppShellNav,
  AppShellNotifications,
  type AppShellNotificationsProps,
  type AppShellProps,
  AppShellSearch,
  type AppShellSearchProps,
  AppShellSections,
  type AppShellSectionsProps,
  AppShellSidebar,
  AppShellSidebarContent,
  type AppShellSidebarContentProps,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellSidebarPanel,
  type AppShellSidebarProps,
  AppShellSidebarRail,
  AppShellSidebarTitle,
  AppShellUserMenu,
  type AppShellUserMenuProps,
  AppShellWorkspaceSwitcher,
  type AppShellWorkspaceSwitcherProps,
  PageFrame,
  type ShellNavGroup,
  type ShellNotification,
  type ShellSettings,
} from '@tc96/patterns'
import { Card } from '@tc96/primitives/card'
import type { ReactNode } from 'react'
import { fn } from 'storybook/test'
import {
  breadcrumbs,
  navigation,
  sections,
  user,
  userActions,
  workspaces,
} from './app-shell-fixtures'
import { appShellPtBr } from './fixtures/app-shell-texts.ts'

const accountArgs = {
  onSignOut: fn(),
  onThemeChange: fn(),
  theme: 'system' as const,
}

function DashboardFrames() {
  return (
    <PageFrame
      header={
        <div className="grid grid-cols-2 gap-4 @md/page-frame:grid-cols-4">
          <Card className="h-32" />
          <Card className="h-32" />
          <Card className="h-32" />
          <Card className="h-32" />
        </div>
      }
    >
      <Card className="min-h-64 flex-1" />
    </PageFrame>
  )
}

export interface ComposedShellProps
  extends
    Omit<AppShellProps, 'children' | 'layout'>,
    Pick<AppShellSidebarProps, 'edgeToggle'>,
    Pick<AppShellSidebarContentProps, 'align'>,
    Pick<AppShellSearchProps, 'onNavigate'>,
    Pick<AppShellUserMenuProps, 'onSignOut' | 'onThemeChange' | 'theme'>,
    Pick<AppShellWorkspaceSwitcherProps, 'onWorkspaceChange'>,
    Pick<AppShellNotificationsProps, 'onMarkAllRead' | 'onNotificationSelect'> {
  body?: ReactNode
  navigation?: ShellNavGroup[]
  notifications?: ShellNotification[]
  secondaryNavigation?: ShellNavGroup[]
  settings?: ShellSettings
  sidebarVariant?: AppShellSidebarProps['variant']
}

export function ComposedShell({
  align,
  body = <DashboardFrames />,
  edgeToggle,
  navigation: groups = navigation,
  notifications: notificationItems,
  onMarkAllRead,
  onNavigate,
  onNotificationSelect,
  onSignOut,
  onThemeChange,
  onWorkspaceChange,
  secondaryNavigation,
  settings: settingsLevel,
  sidebarVariant,
  theme,
  ...shell
}: Readonly<ComposedShellProps>) {
  return (
    <AppShell {...appShellPtBr} {...shell}>
      <AppShellSidebar edgeToggle={edgeToggle} variant={sidebarVariant}>
        <AppShellSidebarHeader>
          {settingsLevel ? (
            <AppShellBackButton settings={settingsLevel} />
          ) : (
            <>
              <AppShellWorkspaceSwitcher
                onWorkspaceChange={onWorkspaceChange}
                workspaceId="north"
                workspaces={workspaces}
              />
              <AppShellSearch groups={groups} onNavigate={onNavigate} />
            </>
          )}
        </AppShellSidebarHeader>
        <AppShellSidebarContent align={align}>
          {settingsLevel ? (
            <AppShellNav groups={settingsLevel.navigation} level="settings" />
          ) : (
            <AppShellNav groups={groups} />
          )}
          {secondaryNavigation ? (
            <AppShellNav groups={secondaryNavigation} label="Ajuda" />
          ) : null}
        </AppShellSidebarContent>
        {settingsLevel ? null : (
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
          {notificationItems ? (
            <AppShellNotifications
              notifications={notificationItems}
              onMarkAllRead={onMarkAllRead}
              onNotificationSelect={onNotificationSelect}
            />
          ) : null}
        </AppShellMainHeader>
        <AppShellMainBody>{body}</AppShellMainBody>
      </AppShellMain>
    </AppShell>
  )
}

export type RailShellProps = Pick<
  AppShellProps,
  'defaultOpen' | 'onOpenChange'
> &
  Pick<AppShellSectionsProps, 'onSectionChange'> & {
    groups?: ShellNavGroup[]
  }

export function RailShell({
  groups = navigation,
  onSectionChange,
  ...shell
}: Readonly<RailShellProps>) {
  return (
    <AppShell {...appShellPtBr} {...shell} layout="rail">
      <AppShellSidebar>
        <AppShellSidebarRail>
          <AppShellSidebarHeader>
            <AppShellWorkspaceSwitcher
              compact
              workspaceId="north"
              workspaces={workspaces}
            />
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellSections
              onSectionChange={onSectionChange}
              sectionId="home"
              sections={sections}
            />
          </AppShellSidebarContent>
          <AppShellSidebarFooter>
            <AppShellUserMenu
              {...accountArgs}
              compact
              user={user}
              userActions={userActions}
            />
          </AppShellSidebarFooter>
        </AppShellSidebarRail>
        <AppShellSidebarPanel>
          <AppShellSidebarHeader height="bar">
            <AppShellSidebarTitle>Início</AppShellSidebarTitle>
          </AppShellSidebarHeader>
          <AppShellSidebarHeader>
            <AppShellSearch groups={groups} />
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellNav groups={groups} label="Início" />
          </AppShellSidebarContent>
        </AppShellSidebarPanel>
      </AppShellSidebar>
      <AppShellMain>
        <AppShellMainHeader breadcrumbs={breadcrumbs} />
        <AppShellMainBody>
          <DashboardFrames />
        </AppShellMainBody>
      </AppShellMain>
    </AppShell>
  )
}

export function LongPage() {
  return (
    <>
      {Array.from({ length: 60 }, (_, index) => (
        <p key={`paragraph-${index + 1}`}>Parágrafo {index + 1}</p>
      ))}
    </>
  )
}

import {
  AppShell,
  AppShellMain,
  AppShellMainBody,
  AppShellMainHeader,
  AppShellNav,
  AppShellSearch,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellUserMenu,
  AppShellWorkspaceSwitcher,
  PageFrame,
  type ShellTheme,
} from '@tc96/patterns'
import { Card } from '@tc96/primitives/card'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  appShellControls,
  breadcrumbs,
  navigation,
  user,
  userActions,
  workspaces,
} from './app-shell-fixtures'
import preview from '../../../.storybook/preview'
import { shellLabels } from './fixtures/app-shell-texts.ts'

const meta = preview.meta({
  args: { labels: shellLabels, onOpenChange: fn() },
  component: AppShell,
  parameters: { controls: appShellControls, layout: 'fullscreen' },
  render: function Render(args) {
    const [theme, setTheme] = useState<ShellTheme>('system')
    const [workspaceId, setWorkspaceId] = useState('north')
    return (
      <AppShell {...args}>
        <AppShellSidebar>
          <AppShellSidebarHeader>
            <AppShellWorkspaceSwitcher
              onWorkspaceChange={setWorkspaceId}
              workspaceId={workspaceId}
              workspaces={workspaces}
            />
            <AppShellSearch groups={navigation} />
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellNav groups={navigation} />
          </AppShellSidebarContent>
          <AppShellSidebarFooter>
            <AppShellUserMenu
              onSignOut={() => undefined}
              onThemeChange={setTheme}
              theme={theme}
              user={user}
              userActions={userActions}
            />
          </AppShellSidebarFooter>
        </AppShellSidebar>
        <AppShellMain>
          <AppShellMainHeader breadcrumbs={breadcrumbs} />
          <AppShellMainBody>
            <Dashboard />
          </AppShellMainBody>
        </AppShellMain>
      </AppShell>
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/AppShell/States',
})

function Dashboard() {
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

/** The icons stay reachable; each name shows in a tooltip. */
export const Closed = meta.story({ args: { defaultOpen: false } })

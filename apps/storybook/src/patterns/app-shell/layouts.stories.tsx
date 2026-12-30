import {
  AppShell,
  AppShellMain,
  AppShellMainBody,
  AppShellMainHeader,
  AppShellNav,
  AppShellPageActions,
  AppShellSearch,
  AppShellSections,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellSidebarPanel,
  AppShellSidebarRail,
  AppShellSidebarTitle,
  AppShellUserMenu,
  AppShellWorkspaceSwitcher,
  PageFrame,
  type ShellTheme,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Card } from '@tc96/primitives/card'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  appShellControls,
  breadcrumbs,
  helpNavigation,
  navigation,
  sections,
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
  tags: ['!autodocs'],
  title: 'Patterns/AppShell/Layouts',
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

/** For a second menu, such as help, at the bottom of the sidebar. */
export const NavigationAtBothEnds = meta.story({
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
          <AppShellSidebarContent align="between">
            <AppShellNav groups={navigation} />
            <AppShellNav groups={helpNavigation} label="Ajuda" />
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
})

/** For a short menu that sits halfway down the screen. */
export const NavigationInCenter = meta.story({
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
          <AppShellSidebarContent align="center">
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
})

/** For a menu close to the account menu. */
export const NavigationAtBottom = meta.story({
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
          <AppShellSidebarContent align="bottom">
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
})

/** For an app with areas, each with its own navigation. */
export const RailBesidePanel = meta.story({
  args: { layout: 'rail' },
  render: function Render(args) {
    const [theme, setTheme] = useState<ShellTheme>('system')
    const [workspaceId, setWorkspaceId] = useState('north')
    const [sectionId, setSectionId] = useState('home')
    const section = sections.find(({ id }) => id === sectionId)
    const groups = section?.navigation ?? []
    return (
      <AppShell {...args}>
        <AppShellSidebar>
          <AppShellSidebarRail>
            <AppShellSidebarHeader>
              <AppShellWorkspaceSwitcher
                compact
                onWorkspaceChange={setWorkspaceId}
                workspaceId={workspaceId}
                workspaces={workspaces}
              />
            </AppShellSidebarHeader>
            <AppShellSidebarContent>
              <AppShellSections
                onSectionChange={setSectionId}
                sectionId={sectionId}
                sections={sections}
              />
            </AppShellSidebarContent>
            <AppShellSidebarFooter>
              <AppShellUserMenu
                compact
                onSignOut={() => undefined}
                onThemeChange={setTheme}
                theme={theme}
                user={user}
                userActions={userActions}
              />
            </AppShellSidebarFooter>
          </AppShellSidebarRail>
          <AppShellSidebarPanel>
            <AppShellSidebarHeader height="bar">
              <AppShellSidebarTitle>{section?.title}</AppShellSidebarTitle>
            </AppShellSidebarHeader>
            <AppShellSidebarHeader>
              <AppShellSearch groups={groups} />
            </AppShellSidebarHeader>
            <AppShellSidebarContent>
              <AppShellNav groups={groups} label={section?.title} />
            </AppShellSidebarContent>
          </AppShellSidebarPanel>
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
})

/** On a phone the sidebar leaves the page and opens from the header. */
export const SidebarOffCanvas = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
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
})

function LeadPage() {
  const [saved, setSaved] = useState(false)
  return (
    <>
      <AppShellPageActions placement="breadcrumb">
        <Button size="sm" variant="ghost">
          Compartilhar
        </Button>
      </AppShellPageActions>
      <AppShellPageActions>
        <Button onClick={() => setSaved(true)} size="sm">
          {saved ? 'Salvo' : 'Salvar'}
        </Button>
      </AppShellPageActions>
      <Card className="min-h-64 flex-1" />
    </>
  )
}

/** For a page that has its own actions: it writes them beside its content, and the header of the shell shows them. */
export const PageActionsInHeader = meta.story({
  render: (args) => (
    <AppShell {...args}>
      <AppShellSidebar>
        <AppShellSidebarContent>
          <AppShellNav groups={navigation} />
        </AppShellSidebarContent>
      </AppShellSidebar>
      <AppShellMain>
        <AppShellMainHeader breadcrumbs={breadcrumbs} />
        <AppShellMainBody>
          <LeadPage />
        </AppShellMainBody>
      </AppShellMain>
    </AppShell>
  ),
})

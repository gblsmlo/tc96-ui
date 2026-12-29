import {
  AppShell,
  AppShellBackButton,
  AppShellMain,
  AppShellMainBody,
  AppShellMainFooter,
  AppShellMainHeader,
  AppShellNav,
  AppShellNotifications,
  AppShellProjects,
  AppShellSearch,
  AppShellSections,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellSidebarPanel,
  AppShellSidebarRail,
  AppShellSidebarTitle,
  AppShellUsage,
  AppShellUserMenu,
  AppShellWorkspaceSwitcher,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  accountArgs,
  breadcrumbs,
  DashboardFrames,
  navigation,
  user,
  userActions,
  workspaces,
} from './app-shell-fixtures'
import preview from '../../../.storybook/preview'
import { appShellPtBr } from './fixtures/app-shell-texts.ts'

const meta = preview.meta({
  args: {
    ...appShellPtBr,
    children: (
      <>
        <AppShellSidebar>
          <AppShellSidebarHeader>
            <AppShellWorkspaceSwitcher
              workspaceId="north"
              workspaces={workspaces}
            />
            <AppShellSearch groups={navigation} />
          </AppShellSidebarHeader>
          <AppShellSidebarContent>
            <AppShellNav groups={navigation} />
          </AppShellSidebarContent>
          <AppShellSidebarFooter>
            <AppShellUserMenu
              {...accountArgs}
              user={user}
              userActions={userActions}
            />
          </AppShellSidebarFooter>
        </AppShellSidebar>
        <AppShellMain>
          <AppShellMainHeader breadcrumbs={breadcrumbs} />
          <AppShellMainBody>
            <DashboardFrames />
          </AppShellMainBody>
        </AppShellMain>
      </>
    ),
    onOpenChange: fn(),
  },
  argTypes: {
    children: { control: false },
    renderLink: { control: false },
  },
  component: AppShell,
  parameters: {
    docs: { story: { height: '36rem', inline: false } },
    layout: 'fullscreen',
  },
  subcomponents: {
    AppShellBackButton,
    AppShellMain,
    AppShellMainBody,
    AppShellMainFooter,
    AppShellMainHeader,
    AppShellNav,
    AppShellNotifications,
    AppShellProjects,
    AppShellSearch,
    AppShellSections,
    AppShellSidebar,
    AppShellSidebarContent,
    AppShellSidebarFooter,
    AppShellSidebarHeader,
    AppShellSidebarPanel,
    AppShellSidebarRail,
    AppShellSidebarTitle,
    AppShellUsage,
    AppShellUserMenu,
    AppShellWorkspaceSwitcher,
  },
  tags: ['autodocs'],
  title: 'Patterns/AppShell',
})

export const Default = meta.story()

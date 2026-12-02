import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppShell3 } from '@tc96/ui/blocks/application/shell/app-shell-3'
import { fn } from 'storybook/test'
import {
  ProfileSettingsPage,
  ShellHeaderActions,
  ShellPagePlaceholder,
  settingsBreadcrumbs,
  shellBreadcrumbs,
  shellNavigation,
  shellNotifications,
  shellProjects,
  shellSettings,
  shellUsage,
  shellUser,
  shellUserActions,
  shellWorkspaces,
} from './fixtures/shell-data'

const meta = {
  args: {
    actions: <ShellHeaderActions />,
    breadcrumbs: shellBreadcrumbs,
    children: <ShellPagePlaceholder />,
    navigation: shellNavigation.slice(0, 1),
    notifications: shellNotifications,
    onMarkAllRead: fn(),
    onNotificationSelect: fn(),
    onSignOut: fn(),
    onWorkspaceChange: fn(),
    projects: shellProjects,
    usage: shellUsage,
    user: shellUser,
    userActions: shellUserActions,
    workspaceId: 'risine',
    workspaces: shellWorkspaces,
  },
  component: AppShell3,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Shell/AppShell3',
} satisfies Meta<typeof AppShell3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'AppShell3' }

export const Settings: Story = {
  args: {
    breadcrumbs: settingsBreadcrumbs,
    children: <ProfileSettingsPage />,
    settings: shellSettings,
  },
}

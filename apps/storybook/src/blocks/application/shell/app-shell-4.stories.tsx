import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppShell4 } from '@tc96/ui/blocks/application/shell/app-shell-4'
import { fn } from 'storybook/test'
import {
  ProfileSettingsPage,
  ShellHeaderActions,
  ShellPagePlaceholder,
  settingsBreadcrumbs,
  shellBreadcrumbs,
  shellNotifications,
  shellSections,
  shellSettings,
  shellUser,
  shellUserActions,
  shellWorkspaces,
} from './fixtures/shell-data'

const meta = {
  args: {
    actions: <ShellHeaderActions />,
    breadcrumbs: shellBreadcrumbs,
    children: <ShellPagePlaceholder />,
    notifications: shellNotifications,
    onMarkAllRead: fn(),
    onNavigate: fn(),
    onSectionChange: fn(),
    onSignOut: fn(),
    onWorkspaceChange: fn(),
    sectionId: 'sales',
    sections: shellSections,
    user: shellUser,
    userActions: shellUserActions,
    workspaceId: 'risine',
    workspaces: shellWorkspaces,
  },
  component: AppShell4,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Shell/AppShell4',
} satisfies Meta<typeof AppShell4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'AppShell4' }

export const Settings: Story = {
  args: {
    breadcrumbs: settingsBreadcrumbs,
    children: <ProfileSettingsPage />,
    settings: shellSettings,
  },
}

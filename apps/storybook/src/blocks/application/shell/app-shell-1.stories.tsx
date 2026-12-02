import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppShell1 } from '@tc96/ui/blocks/application/shell/app-shell-1'
import { fn } from 'storybook/test'
import {
  ProfileSettingsPage,
  ShellHeaderActions,
  ShellPagePlaceholder,
  settingsBreadcrumbs,
  shellBreadcrumbs,
  shellNavigation,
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
    navigation: shellNavigation,
    onSignOut: fn(),
    onThemeChange: fn(),
    onWorkspaceChange: fn(),
    theme: 'system',
    user: shellUser,
    userActions: shellUserActions,
    workspaceId: 'risine',
    workspaces: shellWorkspaces,
  },
  component: AppShell1,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Shell/AppShell1',
} satisfies Meta<typeof AppShell1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'AppShell1' }

export const Settings: Story = {
  args: {
    breadcrumbs: settingsBreadcrumbs,
    children: <ProfileSettingsPage />,
    settings: shellSettings,
  },
}

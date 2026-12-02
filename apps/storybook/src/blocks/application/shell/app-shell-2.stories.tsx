import type { Meta, StoryObj } from '@storybook/react-vite'
import { AppShell2 } from '@tc96/ui/blocks/application/shell/app-shell-2'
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
    onNavigate: fn(),
    onSignOut: fn(),
    onWorkspaceChange: fn(),
    user: shellUser,
    userActions: shellUserActions,
    workspaceId: 'risine',
    workspaces: shellWorkspaces,
  },
  component: AppShell2,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Shell/AppShell2',
} satisfies Meta<typeof AppShell2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'AppShell2' }

export const Settings: Story = {
  args: {
    breadcrumbs: settingsBreadcrumbs,
    children: <ProfileSettingsPage />,
    settings: shellSettings,
  },
}

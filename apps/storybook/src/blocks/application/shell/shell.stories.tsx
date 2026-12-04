import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ShellNavGroup } from '@tc96/ui/blocks/application/shell/app-shell-collapsible-sidebar'
import { AppShellCollapsibleSidebar } from '@tc96/ui/blocks/application/shell/app-shell-collapsible-sidebar'
import { AppShellFloatingSidebar } from '@tc96/ui/blocks/application/shell/app-shell-floating-sidebar'
import { AppShellInsetSidebar } from '@tc96/ui/blocks/application/shell/app-shell-inset-sidebar'
import { AppShellSectionRail } from '@tc96/ui/blocks/application/shell/app-shell-section-rail'
import { useState } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  ProfileSettingsPage,
  ShellHeaderActions,
  ShellPagePlaceholder,
  settingsBreadcrumbs,
  shellBreadcrumbs,
  shellNavigation,
  shellNotifications,
  shellProjects,
  shellSections,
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
  component: AppShellCollapsibleSidebar,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    AppShellFloatingSidebar,
    AppShellInsetSidebar,
    AppShellSectionRail,
  },
  title: 'Blocks/Application/App Shell',
} satisfies Meta<typeof AppShellCollapsibleSidebar>

export default meta

type Story = StoryObj<typeof meta>

export const CollapsibleSidebar: Story = {}

export const CollapsibleSidebarSettings: Story = {
  args: {
    breadcrumbs: settingsBreadcrumbs,
    children: <ProfileSettingsPage />,
    settings: shellSettings,
  },
}

export const FloatingSidebar: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <AppShellFloatingSidebar
      actions={<ShellHeaderActions />}
      breadcrumbs={shellBreadcrumbs}
      navigation={shellNavigation}
      onNavigate={() => undefined}
      onSignOut={() => undefined}
      onWorkspaceChange={() => undefined}
      user={shellUser}
      userActions={shellUserActions}
      workspaceId="risine"
      workspaces={shellWorkspaces}
    >
      <ShellPagePlaceholder />
    </AppShellFloatingSidebar>
  ),
}

export const FloatingSidebarSettings: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <AppShellFloatingSidebar
      actions={<ShellHeaderActions />}
      breadcrumbs={settingsBreadcrumbs}
      navigation={shellNavigation}
      onNavigate={() => undefined}
      onSignOut={() => undefined}
      onWorkspaceChange={() => undefined}
      settings={shellSettings}
      user={shellUser}
      userActions={shellUserActions}
      workspaceId="risine"
      workspaces={shellWorkspaces}
    >
      <ProfileSettingsPage />
    </AppShellFloatingSidebar>
  ),
}

export const InsetSidebar: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <AppShellInsetSidebar
      actions={<ShellHeaderActions />}
      breadcrumbs={shellBreadcrumbs}
      navigation={shellNavigation.slice(0, 1)}
      notifications={shellNotifications}
      onMarkAllRead={() => undefined}
      onNotificationSelect={() => undefined}
      onSignOut={() => undefined}
      onWorkspaceChange={() => undefined}
      projects={shellProjects}
      usage={shellUsage}
      user={shellUser}
      userActions={shellUserActions}
      workspaceId="risine"
      workspaces={shellWorkspaces}
    >
      <ShellPagePlaceholder />
    </AppShellInsetSidebar>
  ),
}

export const InsetSidebarSettings: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <AppShellInsetSidebar
      actions={<ShellHeaderActions />}
      breadcrumbs={settingsBreadcrumbs}
      navigation={shellNavigation.slice(0, 1)}
      notifications={shellNotifications}
      onMarkAllRead={() => undefined}
      onNotificationSelect={() => undefined}
      onSignOut={() => undefined}
      onWorkspaceChange={() => undefined}
      projects={shellProjects}
      settings={shellSettings}
      usage={shellUsage}
      user={shellUser}
      userActions={shellUserActions}
      workspaceId="risine"
      workspaces={shellWorkspaces}
    >
      <ProfileSettingsPage />
    </AppShellInsetSidebar>
  ),
}

export const SectionRail: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <AppShellSectionRail
      actions={<ShellHeaderActions />}
      breadcrumbs={shellBreadcrumbs}
      notifications={shellNotifications}
      onMarkAllRead={() => undefined}
      onNavigate={() => undefined}
      onSectionChange={() => undefined}
      onSignOut={() => undefined}
      onWorkspaceChange={() => undefined}
      sectionId="sales"
      sections={shellSections}
      user={shellUser}
      userActions={shellUserActions}
      workspaceId="risine"
      workspaces={shellWorkspaces}
    >
      <ShellPagePlaceholder />
    </AppShellSectionRail>
  ),
}

export const SectionRailSettings: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <AppShellSectionRail
      actions={<ShellHeaderActions />}
      breadcrumbs={settingsBreadcrumbs}
      notifications={shellNotifications}
      onMarkAllRead={() => undefined}
      onNavigate={() => undefined}
      onSectionChange={() => undefined}
      onSignOut={() => undefined}
      onWorkspaceChange={() => undefined}
      sectionId="sales"
      sections={shellSections}
      settings={shellSettings}
      user={shellUser}
      userActions={shellUserActions}
      workspaceId="risine"
      workspaces={shellWorkspaces}
    >
      <ProfileSettingsPage />
    </AppShellSectionRail>
  ),
}

function withActive(href: string): ShellNavGroup[] {
  return shellNavigation.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      active: item.href === href,
      items: item.items?.map((sub) => ({ ...sub, active: sub.href === href })),
    })),
  }))
}

function NavigateFromOutside(
  props: Readonly<React.ComponentProps<typeof AppShellCollapsibleSidebar>>,
) {
  const [href, setHref] = useState('/')

  return (
    <AppShellCollapsibleSidebar {...props} navigation={withActive(href)}>
      <button onClick={() => setHref('/contacts')} type="button">
        Abrir Pessoas
      </button>
    </AppShellCollapsibleSidebar>
  )
}

export const OpensBranchOfNewActiveItem: Story = {
  parameters: { docs: { disable: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Pipeline' }),
    )
    await expect(await canvas.findByText('Previsão')).toBeVisible()
    await expect(canvas.queryByRole('link', { name: 'Pessoas' })).toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: 'Abrir Pessoas' }))

    const link = await canvas.findByRole('link', { name: 'Pessoas' })
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('aria-current', 'page')
    await expect(canvas.getByText('Previsão')).toBeVisible()
  },
  render: (args) => <NavigateFromOutside {...args} />,
  tags: ['!dev', '!autodocs'],
}

export const SingleWorkspace: Story = {
  args: { workspaces: shellWorkspaces.slice(0, 1) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const name = (await canvas.findAllByText('Risine CRM'))[0]
    await expect(name).toBeVisible()
    await expect(name.closest('[aria-haspopup]')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const UnlabeledGroup: Story = {
  args: {
    navigation: shellNavigation.map((group, index) =>
      index === 0 ? { items: group.items } : group,
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findByText('Fixados')).toBeVisible()
    await expect(canvas.queryByText('Plataforma')).toBeNull()
    await expect(
      await canvas.findByRole('link', { name: 'Painel' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

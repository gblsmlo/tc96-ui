import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ShellNavGroup } from '@tc96/ui/blocks/application/shell/app-shell-1'
import { AppShell1 } from '@tc96/ui/blocks/application/shell/app-shell-1'
import { useState } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'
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
  props: Readonly<React.ComponentProps<typeof AppShell1>>,
) {
  const [href, setHref] = useState('/')

  return (
    <AppShell1 {...props} navigation={withActive(href)}>
      <button onClick={() => setHref('/contacts')} type="button">
        Abrir Pessoas
      </button>
    </AppShell1>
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

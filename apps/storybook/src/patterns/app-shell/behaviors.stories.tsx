import { AppShell } from '@tc96/patterns'
import { useState } from 'react'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import {
  longNavigation,
  navigation,
  navigationOnPeople,
  notifications,
  settings,
} from './app-shell-fixtures'
import {
  ComposedShell,
  type ComposedShellProps,
  RailShell,
  type RailShellProps,
} from './app-shell-harness'
import preview from '../../../.storybook/preview'

type BehaviorsArgs = ComposedShellProps &
  Pick<RailShellProps, 'onSectionChange'> & { onBack?: () => void }

const meta = preview.type<{ args: BehaviorsArgs }>().meta({
  args: {
    onMarkAllRead: fn(),
    onNavigate: fn(),
    onNotificationSelect: fn(),
    onOpenChange: fn(),
    onSignOut: fn(),
    onThemeChange: fn(),
    onWorkspaceChange: fn(),
    theme: 'light',
  },
  // The sidebar saves its open state in a cookie on every change.
  beforeEach: () => () => cookieStore.delete('sidebar_state'),
  component: AppShell,
  parameters: { layout: 'fullscreen' },
  render: ({ onBack: _onBack, onSectionChange: _onSectionChange, ...args }) => (
    <ComposedShell {...args} />
  ),
  tags: ['!autodocs'],
  title: 'Patterns/AppShell/Behaviors',
})

const menuItem = async (role: 'menuitem' | 'menuitemradio', name: string) => {
  const item = await screen.findByRole(role, { name })
  await waitFor(() => expect(item).toBeVisible())
  return item
}

export const TriggerCollapsesTheSidebar = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const nav = canvas.getByRole('navigation', { name: 'Navegação principal' })
    const open = nav.getBoundingClientRect().width
    await userEvent.click(
      canvas.getByRole('button', { name: 'Alternar barra lateral' }),
    )
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
    await waitFor(() =>
      expect(nav.getBoundingClientRect().width).toBeLessThan(open),
    )
    await expect(nav.getBoundingClientRect().width).toBeLessThan(open)
  },
})

export const EdgeToggleCollapsesTheSidebar = meta.story({
  args: { edgeToggle: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByTitle('Alternar barra lateral'))
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
  },
})

export const TriggerOpensTheSidebarOnAPhone = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas, userEvent }) => {
    await expect(
      screen.queryByRole('navigation', { name: 'Navegação principal' }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Alternar barra lateral' }),
    )
    const nav = await screen.findByRole('navigation', {
      name: 'Navegação principal',
    })
    await expect(screen.getByRole('dialog')).toHaveAccessibleName(
      'Navegação principal',
    )
    await waitFor(() => expect(nav).toBeVisible())
    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: /Equipe Norte/ }),
      ).toHaveFocus(),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(nav).not.toBeInTheDocument())
    await expect(nav).not.toBeInTheDocument()
  },
})

export const PickingAResultNavigates = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Buscar/ }))
    const result = await screen.findByRole('option', {
      name: 'Contatos / Pessoas',
    })
    await waitFor(() => expect(result).toBeVisible())
    await userEvent.click(result)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(args.onNavigate).toHaveBeenCalledWith('#pessoas')
  },
})

export const ShortcutOpensTheSearch = meta.story({
  play: async ({ userEvent }) => {
    await userEvent.keyboard('{Control>}k{/Control}')
    const input = await screen.findByRole('combobox', { name: 'Buscar' })
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.keyboard('{Control>}k{/Control}')
    await waitFor(() => expect(input).not.toBeInTheDocument())
    await expect(input).not.toBeInTheDocument()
  },
})

export const ClickingABranchShowsItsPages = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole('link', { name: 'Pessoas' })).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Contatos' }))
    await expect(
      await canvas.findByRole('link', { name: 'Pessoas' }),
    ).toBeVisible()
  },
})

export const BranchOpensWhenItsPageBecomesCurrent = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole('link', { name: 'Pessoas' })).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Abrir pessoas' }))
    await expect(
      await canvas.findByRole('link', { name: 'Pessoas' }),
    ).toHaveAttribute('aria-current', 'page')
  },
  render: function Render(args) {
    const [groups, setGroups] = useState(navigation)
    return (
      <ComposedShell
        {...args}
        body={
          <button onClick={() => setGroups(navigationOnPeople)} type="button">
            Abrir pessoas
          </button>
        }
        navigation={groups}
      />
    )
  },
})

export const PickingAWorkspaceReportsItsId = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Equipe Norte/ }))
    await userEvent.click(await menuItem('menuitemradio', 'Equipe Sul'))
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onWorkspaceChange).toHaveBeenCalledWith('south')
  },
})

export const SignOutCallsItsHandler = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Ana Lima/ }))
    await userEvent.click(await menuItem('menuitem', 'Sair'))
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onSignOut).toHaveBeenCalledOnce()
  },
})

export const AccountMenuOmitsActionsWithoutHandler = meta.story({
  args: { onSignOut: undefined, onThemeChange: undefined },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Ana Lima/ }))
    const menu = await screen.findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    const items = [
      within(menu).queryByRole('menuitem', { name: 'Sair' }),
      within(menu).queryByRole('menuitemradio', { name: 'Escuro' }),
    ]
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(menu).not.toBeInTheDocument())
    await expect(items).toEqual([null, null])
  },
})

export const PickingAThemeReportsIt = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Ana Lima/ }))
    await userEvent.click(await menuItem('menuitemradio', 'Escuro'))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onThemeChange).toHaveBeenCalledWith('dark')
  },
})

export const PickingANotificationReportsItsIdAndClosesTheList = meta.story({
  args: { notifications },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Notificações, 1 não lida' }),
    )
    const popup = await screen.findByRole('dialog')
    await waitFor(() => expect(popup).toBeVisible())
    await userEvent.click(
      within(popup).getByRole('button', { name: /Convite aceito/ }),
    )
    await waitFor(() => expect(popup).not.toBeInTheDocument())
    await expect(args.onNotificationSelect).toHaveBeenCalledWith('invite')
  },
})

export const MarkAllReadCallsItsHandler = meta.story({
  args: { notifications },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Notificações, 1 não lida' }),
    )
    const popup = await screen.findByRole('dialog')
    await waitFor(() => expect(popup).toBeVisible())
    await userEvent.click(
      within(popup).getByRole('button', { name: 'Marcar todas como lidas' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(popup).not.toBeInTheDocument())
    await expect(args.onMarkAllRead).toHaveBeenCalledOnce()
  },
})

export const PickingASectionOpensTheSidebar = meta.story({
  args: { defaultOpen: false, onSectionChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Suporte' }))
    await expect(args.onSectionChange).toHaveBeenCalledWith('support')
    await expect(args.onOpenChange).toHaveBeenCalledWith(true)
  },
  render: ({ defaultOpen, onOpenChange, onSectionChange }) => (
    <RailShell
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      onSectionChange={onSectionChange}
    />
  ),
})

export const RailStaysBesideThePanelOnAPhone = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Alternar barra lateral' }),
    )
    const sheet = await screen.findByRole('dialog')
    const nav = within(sheet).getByRole('navigation', { name: 'Início' })
    await waitFor(() => expect(nav).toBeVisible())
    const section = within(sheet).getByRole('button', { name: 'Suporte' })
    await expect(section.getBoundingClientRect().right).toBeLessThanOrEqual(
      nav.getBoundingClientRect().left,
    )
    const account = within(sheet).getByRole('button', { name: /Ana Lima/ })
    await expect(account.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      window.innerHeight,
    )
    const last = within(nav).getByRole('link', { name: 'Página 60' })
    last.scrollIntoView()
    await waitFor(() =>
      expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        window.innerHeight,
      ),
    )
    await expect(account.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      window.innerHeight,
    )
  },
  render: () => <RailShell groups={longNavigation} />,
})

export const BackButtonCallsItsHandler = meta.story({
  args: { onBack: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Voltar ao app' }))
    await expect(args.onBack).toHaveBeenCalledOnce()
  },
  render: ({ onBack = () => undefined, ...args }) => (
    <ComposedShell
      {...args}
      settings={{ navigation: settings.navigation, onBack }}
    />
  ),
})

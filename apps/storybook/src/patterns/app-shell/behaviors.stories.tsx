import { AppShell } from '@tc96/patterns'
import { useState } from 'react'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import {
  ComposedShell,
  type ComposedShellProps,
  helpNavigation,
  LongPage,
  longNavigation,
  navigation,
  navigationOnPeople,
  notifications,
  RailShell,
  type RailShellProps,
  settings,
} from './app-shell-fixtures'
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

/** Free space above and below the navigation, between the header and the footer of the sidebar. */
const spaceAround = (first: Element, last: Element = first) => {
  const viewport = first.closest('[data-slot="scroll-area-viewport"]')
  if (!viewport) throw new Error('The navigation is outside the sidebar')
  const area = viewport.getBoundingClientRect()
  return {
    above: first.getBoundingClientRect().top - area.top,
    below: area.bottom - last.getBoundingClientRect().bottom,
    viewport,
  }
}

export const CenterLeavesTheSameSpaceOnBothSides = meta.story({
  args: { align: 'center' },
  play: async ({ canvas }) => {
    const { above, below } = spaceAround(
      canvas.getByRole('navigation', { name: 'Navegação principal' }),
    )
    await expect(above).toBeGreaterThan(10)
    await expect(Math.abs(above - below)).toBeLessThanOrEqual(1)
  },
})

export const BottomLeavesTheSpaceAbove = meta.story({
  args: { align: 'bottom' },
  play: async ({ canvas }) => {
    const { above, below } = spaceAround(
      canvas.getByRole('navigation', { name: 'Navegação principal' }),
    )
    await expect(Math.abs(below)).toBeLessThanOrEqual(1)
    await expect(above).toBeGreaterThan(10)
  },
})

export const BetweenSendsTheLastMenuToTheBottom = meta.story({
  args: { align: 'between', secondaryNavigation: helpNavigation },
  play: async ({ canvas }) => {
    const { above, below } = spaceAround(
      canvas.getByRole('navigation', { name: 'Navegação principal' }),
      canvas.getByRole('navigation', { name: 'Ajuda' }),
    )
    await expect(Math.abs(above)).toBeLessThanOrEqual(1)
    await expect(Math.abs(below)).toBeLessThanOrEqual(1)
  },
})

export const LongCenteredMenuReachesBothEnds = meta.story({
  args: { align: 'center', navigation: longNavigation },
  play: async ({ canvas }) => {
    const nav = canvas.getByRole('navigation', { name: 'Navegação principal' })
    const { above, viewport } = spaceAround(nav)
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
    await expect(Math.abs(above)).toBeLessThanOrEqual(1)
    viewport.scrollTop = viewport.scrollHeight
    await expect(Math.abs(spaceAround(nav).below)).toBeLessThanOrEqual(1)
  },
})

export const LongBottomMenuReachesBothEnds = meta.story({
  args: { align: 'bottom', navigation: longNavigation },
  play: async ({ canvas }) => {
    const nav = canvas.getByRole('navigation', { name: 'Navegação principal' })
    const { above, viewport } = spaceAround(nav)
    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
    await expect(Math.abs(above)).toBeLessThanOrEqual(1)
    viewport.scrollTop = viewport.scrollHeight
    await expect(Math.abs(spaceAround(nav).below)).toBeLessThanOrEqual(1)
  },
})

export const HeaderStaysWhileTheBodyScrolls = meta.story({
  args: { body: <LongPage /> },
  play: async ({ canvas }) => {
    const trail = canvas.getByRole('navigation', {
      name: 'Trilha de navegação',
    })
    const before = trail.getBoundingClientRect().top
    canvas.getByText('Parágrafo 60').scrollIntoView()
    await waitFor(() =>
      expect(
        canvas.getByText('Parágrafo 1').getBoundingClientRect().bottom,
      ).toBeLessThan(0),
    )
    await expect(trail.getBoundingClientRect().top).toBe(before)
  },
})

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
    // Focus lands on the workspace switcher and opens its tooltip, which takes the first Escape.
    const tooltip = await screen.findByText('Trocar workspace')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(tooltip).not.toBeInTheDocument())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(nav).not.toBeInTheDocument())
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

export const PickingANotificationReportsItsId = meta.story({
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
    await userEvent.keyboard('{Escape}')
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

export const PickedSectionIsPressedAndNotThePage = meta.story({
  play: async ({ canvas }) => {
    const section = canvas.getByRole('button', { name: 'Início' })
    await expect(section).toHaveAttribute('aria-pressed', 'true')
    await expect(section).not.toHaveAttribute('aria-current')
  },
  render: () => <RailShell />,
})

export const ActiveBranchIsNotAnnouncedAsThePage = meta.story({
  args: {
    navigation: [
      {
        items: [
          {
            active: true,
            items: [{ active: true, href: '#pessoas', title: 'Pessoas' }],
            title: 'Contatos',
          },
        ],
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Pessoas' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expect(
      canvas.getByRole('button', { name: 'Contatos' }),
    ).not.toHaveAttribute('aria-current')
  },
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

export const LinksRenderThroughRenderLink = meta.story({
  args: {
    // oxlint-disable-next-line anchor-has-content -- the text arrives through the render prop
    renderLink: (href) => <a href={`/app${href}`} />,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('link', { name: 'Relatórios' }),
    ).toHaveAttribute('href', '/app#relatorios')
    await expect(
      canvas.getByRole('link', { name: 'Plataforma' }),
    ).toHaveAttribute('href', '/app#plataforma')
  },
})

import { MenuItem } from '@tc96/primitives/menu'
import {
  Navbar,
  NavbarBreadcrumb,
  NavbarLinks,
  NavbarLinksMenu,
  NavbarMenu,
  NavbarNotifications,
  type NavbarNotificationsProps,
  NavbarPeople,
  type NavbarRenderLink,
  NavbarSearch,
  type NavbarSearchProps,
  NavbarSwitcher,
  type NavbarSwitcherProps,
  NavbarUserMenu,
  type NavbarUserMenuProps,
} from '@tc96/patterns'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  breadcrumbs,
  ComposedNavbar,
  type ComposedNavbarProps,
  notifications,
  people,
  projectOptions,
  searchGroups,
  siteLinks,
  user,
} from './navbar-fixtures'
import { navbarLabels } from '../../vocabulary/pt-br/patterns/navbar.ts'

type BehaviorsArgs = ComposedNavbarProps &
  Pick<NavbarNotificationsProps, 'onMarkAllRead' | 'onNotificationSelect'> &
  Pick<NavbarSearchProps, 'onSelect'> &
  Pick<NavbarSwitcherProps, 'onValueChange'> &
  Pick<NavbarUserMenuProps, 'onSignOut' | 'onThemeChange'> & {
    onDuplicate?: () => void
  }

const meta = preview.type<{ args: BehaviorsArgs }>().meta({
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  render: ({ align, center, end, labels, renderLink, row, start }) => (
    <ComposedNavbar
      align={align}
      center={center}
      end={end}
      labels={{ ...navbarLabels, ...labels }}
      renderLink={renderLink}
      row={row}
      start={start}
    />
  ),
  tags: ['!autodocs'],
  title: 'Patterns/Navbar/Behaviors',
})

/** A real navigation would replace the page that runs the test. */
const stayOnPage: NavbarRenderLink = (href) => (
  // oxlint-disable-next-line anchor-has-content -- the text arrives through the render prop
  <a href={href} onClick={(event) => event.preventDefault()} />
)

const visible = async (element: HTMLElement) => {
  await waitFor(() => expect(element).toBeVisible())
  return element
}

export const CenterIsTheMiddleOfTheBar = meta.story({
  args: { center: <NavbarSearch groups={searchGroups} variant="field" /> },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole('banner').getBoundingClientRect()
    const field = canvas
      .getByRole('button', { name: 'Buscar' })
      .getBoundingClientRect()
    await expect(
      Math.abs(field.left - bar.left - (bar.right - field.right)),
    ).toBeLessThanOrEqual(1)
  },
})

export const EndStaysInsideOnAPhone = meta.story({
  args: {
    center: <NavbarSearch groups={searchGroups} variant="field" />,
    end: <NavbarPeople people={people} />,
    start: <NavbarBreadcrumb items={[{ label: 'Um título '.repeat(20) }]} />,
  },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas }) => {
    const group = canvas.getByRole('group', { name: 'Pessoas nesta página' })
    await expect(group.getBoundingClientRect().right).toBeLessThanOrEqual(
      canvas.getByRole('banner').getBoundingClientRect().right,
    )
  },
})

export const LongPageNameStaysOnOneLine = meta.story({
  args: {
    end: <NavbarPeople people={people} />,
    start: <NavbarBreadcrumb items={[{ label: 'Um título '.repeat(20) }]} />,
  },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas }) => {
    const page = canvas.getByText(/^Um título/)
    const lineHeight = Number.parseFloat(getComputedStyle(page).lineHeight)
    await expect(page.getBoundingClientRect().height).toBeLessThanOrEqual(
      lineHeight + 1,
    )
    await expect(page.getBoundingClientRect().right).toBeLessThanOrEqual(
      canvas
        .getByRole('group', { name: 'Pessoas nesta página' })
        .getBoundingClientRect().left,
    )
  },
})

export const PickingAResultReportsItsValue = meta.story({
  args: { onSelect: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Buscar/ }))
    await userEvent.click(
      await visible(await screen.findByRole('option', { name: 'Relatórios' })),
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(args.onSelect).toHaveBeenCalledWith('#relatorios')
  },
  render: ({ onSelect }) => (
    <ComposedNavbar
      end={<NavbarSearch groups={searchGroups} onSelect={onSelect} />}
    />
  ),
})

export const PickingANotificationReportsItAndCloses = meta.story({
  args: { onNotificationSelect: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Notificações, 1 não lida' }),
    )
    const popup = await visible(await screen.findByRole('dialog'))
    await userEvent.click(
      within(popup).getByRole('button', { name: /Convite aceito/ }),
    )
    await waitFor(() => expect(popup).not.toBeInTheDocument())
    await expect(args.onNotificationSelect).toHaveBeenCalledWith('invite')
  },
  render: ({ onNotificationSelect }) => (
    <ComposedNavbar
      end={
        <NavbarNotifications
          notifications={notifications}
          onNotificationSelect={onNotificationSelect}
        />
      }
    />
  ),
})

export const MarkAllReadCallsItsHandler = meta.story({
  args: { onMarkAllRead: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Notificações, 1 não lida' }),
    )
    const popup = await visible(await screen.findByRole('dialog'))
    await userEvent.click(
      within(popup).getByRole('button', { name: 'Marcar todas como lidas' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(popup).not.toBeInTheDocument())
    await expect(args.onMarkAllRead).toHaveBeenCalledOnce()
  },
  render: ({ onMarkAllRead }) => (
    <ComposedNavbar
      end={
        <NavbarNotifications
          notifications={notifications}
          onMarkAllRead={onMarkAllRead}
        />
      }
    />
  ),
})

export const SignOutCallsItsHandler = meta.story({
  args: { onSignOut: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Conta' }))
    await userEvent.click(
      await visible(await screen.findByRole('menuitem', { name: 'Sair' })),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onSignOut).toHaveBeenCalledOnce()
  },
  render: ({ onSignOut }) => (
    <ComposedNavbar
      end={<NavbarUserMenu onSignOut={onSignOut} user={user} />}
    />
  ),
})

export const PickingAThemeReportsIt = meta.story({
  args: { onThemeChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Conta' }))
    await userEvent.click(
      await visible(
        await screen.findByRole('menuitemradio', { name: 'Escuro' }),
      ),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onThemeChange).toHaveBeenCalledWith('dark')
  },
  render: ({ onThemeChange }) => (
    <ComposedNavbar
      end={
        <NavbarUserMenu
          onThemeChange={onThemeChange}
          theme="light"
          user={user}
        />
      }
    />
  ),
})

export const PickingAnOptionReportsItsId = meta.story({
  args: { onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Projeto: Atlas' }),
    )
    await userEvent.click(
      await visible(
        await screen.findByRole('menuitemradio', { name: 'Boreal' }),
      ),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onValueChange).toHaveBeenCalledWith('boreal')
  },
  render: ({ onValueChange }) => (
    <ComposedNavbar
      start={
        <NavbarSwitcher
          groups={projectOptions}
          label="Projeto: Atlas"
          onValueChange={onValueChange}
          value="atlas"
        />
      }
    />
  ),
})

export const MenuHoldsTheActionsOfTheApp = meta.story({
  args: { onDuplicate: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Mais ações' }))
    await userEvent.click(
      await visible(await screen.findByRole('menuitem', { name: 'Duplicar' })),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onDuplicate).toHaveBeenCalledOnce()
  },
  render: ({ onDuplicate }) => (
    <ComposedNavbar
      end={
        <NavbarMenu>
          <MenuItem onClick={onDuplicate}>Duplicar</MenuItem>
        </NavbarMenu>
      }
    />
  ),
})

export const PeopleBeyondTheLimitAreCounted = meta.story({
  args: { end: <NavbarPeople people={people} /> },
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole('img').map((image) => image.ariaLabel),
    ).toEqual(['Ana Lima', 'Bruno Reis', 'Carla Dias', 'Mais 2 pessoas'])
  },
})

export const PickingALinkClosesItsPanel = meta.story({
  args: {
    center: <NavbarLinks items={siteLinks} />,
    renderLink: stayOnPage,
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Produto' }))
    const panel = await visible(
      await screen.findByRole('dialog', { name: 'Produto' }),
    )
    await userEvent.click(within(panel).getByRole('link', { name: /Painel/ }))
    await waitFor(() => expect(panel).not.toBeInTheDocument())
  },
})

export const PickingALinkClosesThePhoneMenu = meta.story({
  args: {
    end: <NavbarLinksMenu items={siteLinks} />,
    renderLink: stayOnPage,
  },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Abrir menu de navegação' }),
    )
    const sheet = await visible(await screen.findByRole('dialog'))
    await userEvent.click(within(sheet).getByRole('link', { name: 'Preços' }))
    await waitFor(() => expect(sheet).not.toBeInTheDocument())
  },
})

export const LinksRenderThroughRenderLink = meta.story({
  args: {
    center: <NavbarLinks items={siteLinks} />,
    // oxlint-disable-next-line anchor-has-content -- the text arrives through the render prop
    renderLink: (href) => <a href={`/app${href}`} />,
    start: <NavbarBreadcrumb items={breadcrumbs} />,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole('link').map((link) => link.getAttribute('href')),
    ).toEqual(['/app#projetos', '/app#atlas', '/app#precos'])
  },
})

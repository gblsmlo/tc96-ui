import { ActivityFeed } from '@tc96/patterns'
import { expect, fireEvent, fn, screen, waitFor, within } from 'storybook/test'
import {
  ActivityCanvas,
  activityArgs,
  FilterableFeed,
  ThreadFeed,
} from './activity-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: { ...activityArgs, onValueChange: fn() },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  render: (args) => <FilterableFeed locale="pt-BR" {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Activity/Behaviors',
})

const filterButton = (
  canvas: ReturnType<typeof within>,
  name: string | RegExp,
) => canvas.getByRole('button', { name })

const openFilter = async (
  canvas: ReturnType<typeof within>,
  userEvent: { click: (element: Element) => Promise<void> },
  name: string | RegExp = 'Filtrar, agrupar e ordenar',
) => {
  await userEvent.click(canvas.getByRole('button', { name }))
  const menu = await screen.findByRole('menu', { name })
  await waitFor(() => expect(menu).toBeVisible())
  return within(menu)
}

const openSubmenu = async (
  popup: ReturnType<typeof within>,
  userEvent: { click: (element: Element) => Promise<void> },
  trigger: string | RegExp,
  firstItem: { name: string; role: 'menuitemcheckbox' | 'menuitemradio' },
) => {
  await userEvent.click(popup.getByRole('menuitem', { name: trigger }))
  const item = await screen.findByRole(firstItem.role, { name: firstItem.name })
  const submenu = item.closest<HTMLElement>('[role="menu"]')
  if (!submenu) throw new Error('No submenu opened')
  await waitFor(() => expect(submenu).toBeVisible())
  return within(submenu)
}

const dayHeadings = (canvas: ReturnType<typeof within>) =>
  canvas
    .getAllByRole('list')
    .map((list: HTMLElement) => list.getAttribute('aria-label'))

export const KindFilterShowsOnlyComments = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole('article', { name: 'Marina Alves' }),
    ).toBeVisible()
    await expect(canvas.getByText('alterou')).toBeVisible()
    const popup = await openFilter(canvas, userEvent)
    const kind = await openSubmenu(popup, userEvent, 'Tipo', {
      name: 'Comentários',
      role: 'menuitemcheckbox',
    })
    fireEvent.click(kind.getByRole('menuitemcheckbox', { name: 'Comentários' }))
    await waitFor(() => expect(canvas.queryByText('alterou')).toBeNull())
    await expect(
      canvas.getByRole('article', { name: 'Marina Alves' }),
    ).toBeVisible()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        filters: expect.objectContaining({ kind: ['comment'] }),
      }),
    )
    await userEvent.keyboard('{Escape}{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
})

export const FilterCountNamesTheTrigger = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(
      filterButton(canvas, 'Filtrar, agrupar e ordenar'),
    ).toBeVisible()
    const popup = await openFilter(canvas, userEvent)
    const kind = await openSubmenu(popup, userEvent, 'Tipo', {
      name: 'Comentários',
      role: 'menuitemcheckbox',
    })
    fireEvent.click(kind.getByRole('menuitemcheckbox', { name: 'Comentários' }))
    fireEvent.click(kind.getByRole('menuitemcheckbox', { name: 'Conectores' }))
    await expect(
      filterButton(canvas, 'Filtrar, agrupar e ordenar (2)'),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.queryByRole('menu')).toBeNull()
  },
})

export const ClearFiltersKeepsTheMenuOpen = meta.story({
  render: (args) => (
    <FilterableFeed
      locale="pt-BR"
      {...args}
      initialValue={{
        filters: { kind: ['comment', 'connector'] },
        sort: 'newest',
      }}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const popup = await openFilter(
      canvas,
      userEvent,
      'Filtrar, agrupar e ordenar (2)',
    )
    const clear = popup.getByRole('menuitem', { name: 'Limpar filtros' })
    await expect(clear).not.toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(clear)
    await expect(
      filterButton(canvas, 'Filtrar, agrupar e ordenar'),
    ).toBeVisible()
    await expect(screen.getByRole('menu')).toBeVisible()
    await expect(
      popup.getByRole('menuitem', { name: 'Limpar filtros' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
})

export const OldestSortPutsYesterdayFirst = meta.story({
  render: (args) => (
    <FilterableFeed
      {...args}
      initialValue={{ filters: {}, groupBy: 'day', sort: 'newest' }}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(dayHeadings(canvas)).toEqual(['Hoje', 'Ontem'])
    const popup = await openFilter(canvas, userEvent)
    await expect(
      popup.getByRole('menuitem', { name: /^Ordenar/ }),
    ).toHaveTextContent('OrdenarMais recentes')
    const sort = await openSubmenu(popup, userEvent, /^Ordenar/, {
      name: 'Mais antigas',
      role: 'menuitemradio',
    })
    fireEvent.click(sort.getByRole('menuitemradio', { name: 'Mais antigas' }))
    await waitFor(() => expect(dayHeadings(canvas)).toEqual(['Ontem', 'Hoje']))
    await expect(dayHeadings(canvas)).toEqual(['Ontem', 'Hoje'])
    await userEvent.keyboard('{Escape}{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.queryByRole('menu')).toBeNull()
  },
})

export const CollapsibleDayHidesItsEntries = meta.story({
  args: { collapsibleGroups: true },
  render: (args) => (
    <FilterableFeed
      {...args}
      initialValue={{ filters: {}, groupBy: 'day', sort: 'newest' }}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const today = canvas.getByRole('button', { name: 'Hoje' })
    await expect(today).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByRole('list', { name: 'Hoje' })).toBeVisible()
    await userEvent.click(today)
    await expect(today).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() =>
      expect(canvas.queryByRole('list', { name: 'Hoje' })).toBeNull(),
    )
    await expect(canvas.getByRole('list', { name: 'Ontem' })).toBeVisible()
  },
})

export const RemoveTakesTheQuoteOutOfTheComposer = meta.story({
  render: () => <ThreadFeed />,
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('article', { name: 'Rafael Souza' }),
    ).toBeVisible()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Ações: Rafael Souza respondeu' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Responder' }),
    )
    await waitFor(() =>
      expect(canvas.getAllByText('Revisado. Pode protocolar.')).toHaveLength(2),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await waitFor(() =>
      expect(canvas.getByRole('textbox', { name: 'Comentário' })).toHaveFocus(),
    )
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remover citação' }),
    )
    await expect(
      canvas.getAllByText('Revisado. Pode protocolar.'),
    ).toHaveLength(1)
  },
})

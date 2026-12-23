import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ActivityFeed,
  ActivityGroup,
  ActivityItem,
  ActivityTime,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { expect, fireEvent, fn, screen, waitFor, within } from 'storybook/test'
import {
  ActivityCanvas,
  activityArgs,
  entries,
  FilterableFeed,
  longDetail,
  NarrowActivityCanvas,
  now,
  ThreadFeed,
  timeZone,
} from './activity-fixtures'

const meta = {
  args: { ...activityArgs, onValueChange: fn() },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  render: (args) => <FilterableFeed locale="pt-BR" {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Activity/Behaviors',
} satisfies Meta<typeof ActivityFeed>

export default meta

type Story = StoryObj<typeof meta>

const filterButton = (
  canvas: ReturnType<typeof within>,
  name: string | RegExp,
) => canvas.getByRole('button', { name })

const openFilter = async (
  canvas: ReturnType<typeof within>,
  userEvent: { click: (element: Element) => Promise<void> },
  name: string | RegExp = 'Filtrar e ordenar',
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

const boxOf = (node: Element) => node.getBoundingClientRect()

export const KindFilterShowsOnlyComments: Story = {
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
    await expect(args.onValueChange).toHaveBeenCalled()
    await userEvent.keyboard('{Escape}{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const FilterCountNamesTheTrigger: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(filterButton(canvas, 'Filtrar e ordenar')).toBeVisible()
    const popup = await openFilter(canvas, userEvent)
    const kind = await openSubmenu(popup, userEvent, 'Tipo', {
      name: 'Comentários',
      role: 'menuitemcheckbox',
    })
    fireEvent.click(kind.getByRole('menuitemcheckbox', { name: 'Comentários' }))
    fireEvent.click(kind.getByRole('menuitemcheckbox', { name: 'Conectores' }))
    await expect(filterButton(canvas, 'Filtrar e ordenar (2)')).toBeVisible()
    await userEvent.keyboard('{Escape}{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.queryByRole('menu')).toBeNull()
  },
}

export const ClearFiltersKeepsTheMenuOpen: Story = {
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
    const popup = await openFilter(canvas, userEvent, 'Filtrar e ordenar (2)')
    const clear = popup.getByRole('menuitem', { name: 'Limpar filtros' })
    await expect(clear).not.toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(clear)
    await expect(filterButton(canvas, 'Filtrar e ordenar')).toBeVisible()
    await expect(screen.getByRole('menu')).toBeVisible()
    await expect(
      popup.getByRole('menuitem', { name: 'Limpar filtros' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const OldestSortPutsYesterdayFirst: Story = {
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
}

export const CollapsibleDayHidesItsEntries: Story = {
  args: { collapsibleGroups: true },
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
}

export const HeaderActionsSitBeforeTheFilter: Story = {
  args: {
    actions: (
      <Button size="sm" variant="ghost">
        Ver tudo
      </Button>
    ),
  },
  play: async ({ canvas }) => {
    const seeAll = canvas.getByRole('button', { name: 'Ver tudo' })
    const trigger = canvas.getByRole('button', { name: 'Filtrar e ordenar' })
    await expect(seeAll.compareDocumentPosition(trigger)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    )
  },
}

export const ReplyQuotesTheCommentInTheComposer: Story = {
  render: () => <ThreadFeed />,
  play: async ({ canvas, userEvent }) => {
    const comment = canvas.getByRole('article', { name: 'Marina Alves' })
    await expect(
      canvas.getByRole('article', { name: 'Rafael Souza' }),
    ).toBeVisible()
    await expect(canvas.queryByRole('textbox', { name: 'Resposta' })).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Responder a Rafael Souza' }),
    )
    await expect(
      canvas.getAllByText('Revisado. Pode protocolar.'),
    ).toHaveLength(2)
    await expect(
      canvas.getByRole('textbox', { name: 'Comentário' }),
    ).toHaveFocus()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remover citação' }),
    )
    await expect(
      canvas.getAllByText('Revisado. Pode protocolar.'),
    ).toHaveLength(1)
    await expect(comment).toBeVisible()
  },
}

export const LeadingTrackIsThirtyTwoPixels: Story = {
  play: async ({ canvas }) => {
    const rows = canvas.getAllByRole('listitem')
    await expect(rows.length).toBeGreaterThan(0)
    for (const row of rows) {
      const leading = row.querySelector('[data-slot="activity-item-leading"]')
      const content = row.querySelector('[data-slot="activity-item-content"]')
      if (!leading || !content) throw new Error('No leading or content')
      await expect(boxOf(leading).width).toBe(32)
      await expect(boxOf(leading).height).toBe(32)
      await expect(Math.round(boxOf(content).left - boxOf(leading).right)).toBe(
        12,
      )
      const trailing = row.querySelector('[data-slot="activity-item-trailing"]')
      if (trailing) {
        await expect(boxOf(trailing).top).toBe(boxOf(row).top)
        await expect(boxOf(trailing).height).toBe(32)
      }
    }
  },
}

export const CardCommentPutsActionsInTheHeader: Story = {
  args: {
    commentVariant: 'card',
    entries: entries.slice(0, 3),
  },
  play: async ({ canvas }) => {
    const comment = canvas.getByRole('article', { name: 'Marina Alves' })
    await expect(
      within(comment).getByRole('button', { name: 'Mais ações' }),
    ).toBeVisible()
    await expect(
      within(comment).getByRole('button', { name: 'Responder' }),
    ).toBeVisible()
  },
}

export const DetailTruncatesAndKeepsTheFullText: Story = {
  args: { entries: entries.slice(1, 2) },
  decorators: [NarrowActivityCanvas],
  play: async ({ canvas }) => {
    const detail = canvas.getByTitle(longDetail)
    await expect(detail).toBeVisible()
    await expect(detail.scrollWidth).toBeGreaterThan(detail.clientWidth)
  },
}

export const SameDayTimeReadsRelative: Story = {
  play: async ({ canvas }) => {
    const today = canvas.getByText('há 12 minutos')
    await expect(today).toBeVisible()
    await expect(today.getAttribute('title')).toContain('6 de dezembro')
    const yesterday = canvas.getByText('18:20')
    await expect(yesterday).toBeVisible()
    await expect(yesterday.getAttribute('title')).toContain('5 de dezembro')
  },
}

export const UnlabeledGroupShowsTheDayOfAnotherDay: Story = {
  render: () => (
    <ActivityGroup>
      <ActivityItem kind="action">
        <ActivityTime
          locale="pt-BR"
          at="2026-12-06T17:48:00.000Z"
          now={now}
          timeZone={timeZone}
        />
      </ActivityItem>
      <ActivityItem kind="action">
        <ActivityTime
          locale="pt-BR"
          at="2026-12-05T21:20:00.000Z"
          now={now}
          timeZone={timeZone}
        />
      </ActivityItem>
    </ActivityGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('há 12 minutos')).toBeVisible()
    await expect(canvas.getByText(/5 de dez/)).toBeVisible()
    await expect(canvas.getByText(/18:20/)).toBeVisible()
  },
}

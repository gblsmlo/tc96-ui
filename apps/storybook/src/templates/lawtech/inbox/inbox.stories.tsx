import { ScalesIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type InboxCategory,
  type InboxKind,
  inboxKindsByCategory,
} from '@tc96/ui/blocks/data/inbox'
import { expect, fn, within } from 'storybook/test'
import {
  entries,
  originColors,
  pageSize,
  readInbox,
} from '../../../blocks/data/inbox/fixtures/inbox.ts'
import { InboxTemplate } from './inbox-template'

const { items, total } = readInbox(entries)

const countOf = (kinds: readonly InboxKind[]) =>
  entries.filter((entry) => kinds.includes(entry.kind)).length

const unreadOf = (kinds: readonly InboxKind[]) =>
  entries.filter((entry) => !entry.read && kinds.includes(entry.kind)).length

const counts = {
  all: entries.length,
  ...Object.fromEntries(
    Object.entries(inboxKindsByCategory).map(([category, kinds]) => [
      category,
      countOf(kinds),
    ]),
  ),
} as Partial<Record<'all' | InboxCategory, number>>

const meta = {
  args: {
    inbox: {
      counts,
      entries: items,
      onCategoryChange: fn(),
      onKindFilterChange: fn(),
      onMarkRead: fn(),
      onOpen: fn(),
      onPageChange: fn(),
      onReadChange: fn(),
      onReadFilterChange: fn(),
      onReceivedFilterChange: fn(),
      onSelectedIdsChange: fn(),
      onSortChange: fn(),
      originColors,
      page: 1,
      pageCount: Math.ceil(total / pageSize),
      pageSize,
      sort: 'newest',
      total,
    },
    shell: {
      notifications: [
        {
          description: 'Prazo fatal da contestação vence hoje.',
          id: 'fatal-deadline',
          time: 'há 18 min',
          title: 'Prazo fatal',
          unread: true,
        },
        {
          description: 'Nova publicação no DJE para o processo 0812345-67.',
          id: 'publication',
          time: 'há 1 h',
          title: 'Publicação recebida',
          unread: true,
        },
      ],
      onMarkAllRead: fn(),
      onNotificationSelect: fn(),
      onSignOut: fn(),
      onWorkspaceChange: fn(),
      user: { email: 'helena@escritorio.example', name: 'Helena Prado' },
      workspaceId: 'office',
      workspaces: [
        {
          description: 'Contencioso cível',
          id: 'office',
          logo: <ScalesIcon aria-hidden="true" />,
          name: 'Prado Advocacia',
        },
      ],
    },
    previousPeriod: 'semana anterior',
    stats: {
      deadlinesAtRisk: {
        change: -0.33,
        value: countOf(['deadline-at-risk', 'deadline-stalled']),
      },
      fatalDeadlines: { change: 1, value: countOf(['deadline-fatal']) },
      unread: {
        change: 0.14,
        value: entries.filter((entry) => !entry.read).length,
      },
      unreadPublications: { change: 0, value: unreadOf(['publication']) },
    },
  },
  component: InboxTemplate,
  parameters: { layout: 'fullscreen' },
  title: 'Templates/LawTech/Inbox',
} satisfies Meta<typeof InboxTemplate>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Inbox',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByRole('heading', {
        level: 1,
        name: 'Caixa de entrada',
      }),
    ).toHaveClass('sr-only')
    await expect(canvas.getByRole('list', { name: 'Resumo' })).toBeVisible()
    const fatal = canvas.getByRole('region', { name: 'Prazos fatais' })
    await expect(fatal).toHaveAttribute('data-compact')
    await expect(within(fatal).getByText(/Alta de/)).toBeInTheDocument()
    await expect(within(fatal).getByText('vs. semana anterior')).toBeVisible()
    const atRisk = canvas.getByRole('region', { name: 'Prazos em risco' })
    await expect(within(atRisk).getByText(/Queda de/)).toBeInTheDocument()
    const [firstEntry] = await canvas.findAllByText(items[0].title)
    await expect(firstEntry).toBeVisible()
  },
}

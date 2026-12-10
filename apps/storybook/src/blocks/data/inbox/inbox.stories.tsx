import type { Meta, StoryObj } from '@storybook/react-vite'
import { Inbox } from '@tc96/ui/blocks/data/inbox'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import { entries, originColors, pageSize, readInbox } from './fixtures/inbox.ts'

const { items, total } = readInbox(entries)

const meta = {
  args: {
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
  component: Inbox,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Inbox',
} satisfies Meta<typeof Inbox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Inbox',
}

const closeMenu = async () => {
  while (screen.queryAllByRole('menu').length > 0) {
    const open = screen.queryAllByRole('menu').length
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryAllByRole('menu').length).toBeLessThan(open),
    )
  }
}

export const DisplayMenuFiltersByReadState: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Exibição' }))
    const menu = within(await screen.findByRole('menu'))
    await expect(menu.getByText('Organizado por')).toBeVisible()
    await expect(menu.getByText('Filtrado por')).toBeVisible()
    await userEvent.click(menu.getByRole('menuitem', { name: /^Leitura/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Não lidas' }),
    )
    await expect(args.onReadFilterChange).toHaveBeenLastCalledWith('unread')
    await closeMenu()

    await userEvent.click(canvas.getByRole('button', { name: 'Exibição (1)' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await expect(args.onReadFilterChange).toHaveBeenLastCalledWith(null)
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

const [firstEntry] = items

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { pending: true, selectedIds: [firstEntry.id] },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstEntry.title,
      'Carregando entradas',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações das entradas selecionadas',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

const unreadEntry = items.find((entry) => !entry.read) ?? firstEntry
const readEntry = items.find((entry) => entry.read) ?? firstEntry
const secondUnreadEntry =
  items.find((entry) => !entry.read && entry.id !== unreadEntry.id) ??
  firstEntry

const selectEntry = (canvas: ReturnType<typeof within>, title: string) =>
  userEvent.click(canvas.getByRole('checkbox', { name: `Selecionar ${title}` }))

const openDisplayItem = async (
  canvasElement: HTMLElement,
  triggerName: string,
  itemName: RegExp,
) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: triggerName }),
  )
  const menu = within(await screen.findByRole('menu'))
  await userEvent.click(menu.getByRole('menuitem', { name: itemName }))
}

export const RowReadButtonTogglesReadState: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', {
        name: `Marcar ${unreadEntry.title} como lida`,
      }),
    )
    await expect(args.onReadChange).toHaveBeenLastCalledWith(
      unreadEntry.id,
      true,
    )
    await userEvent.click(
      canvas.getByRole('button', {
        name: `Marcar ${readEntry.title} como não lida`,
      }),
    )
    await expect(args.onReadChange).toHaveBeenLastCalledWith(
      readEntry.id,
      false,
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const MarkReadActionSendsOnlyUnreadIds: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await selectEntry(canvas, readEntry.title)
    const actions = within(
      await canvas.findByRole('toolbar', {
        name: 'Ações das entradas selecionadas',
      }),
    )
    await expect(
      actions.getByRole('button', { name: 'Marcar como lida' }),
    ).toBeDisabled()
    await selectEntry(canvas, unreadEntry.title)
    await selectEntry(canvas, secondUnreadEntry.title)
    await userEvent.click(
      actions.getByRole('button', { name: 'Marcar como lida' }),
    )
    await expect(args.onMarkRead).toHaveBeenCalledWith([
      unreadEntry.id,
      secondUnreadEntry.id,
    ])
  },
  tags: ['!dev', '!autodocs'],
}

export const OpenActionNeedsExactlyOneRow: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await selectEntry(canvas, unreadEntry.title)
    const actions = within(
      await canvas.findByRole('toolbar', {
        name: 'Ações das entradas selecionadas',
      }),
    )
    await expect(actions.getByRole('button', { name: 'Abrir' })).toBeEnabled()
    await selectEntry(canvas, readEntry.title)
    await expect(actions.getByRole('button', { name: 'Abrir' })).toBeDisabled()
    await selectEntry(canvas, readEntry.title)
    await userEvent.click(actions.getByRole('button', { name: 'Abrir' }))
    await expect(args.onOpen).toHaveBeenCalledWith(unreadEntry.id)
  },
  tags: ['!dev', '!autodocs'],
}

export const RowTriggerOpensEntry: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: `Abrir ${firstEntry.title}`,
      }),
    )
    await expect(args.onOpen).toHaveBeenLastCalledWith(firstEntry.id)
  },
  tags: ['!dev', '!autodocs'],
}

export const SelectingRowsReportsIds: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await selectEntry(canvas, firstEntry.title)
    await expect(args.onSelectedIdsChange).toHaveBeenLastCalledWith([
      firstEntry.id,
    ])
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Selecionar todas as entradas' }),
    )
    await expect(args.onSelectedIdsChange).toHaveBeenLastCalledWith(
      items.map((entry) => entry.id),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const CategorySwitcherReportsCategory: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Todos' }))
    const list = within(await screen.findByRole('dialog', { name: 'Todos' }))
    await userEvent.click(list.getByRole('button', { name: 'Prazos' }))
    await expect(args.onCategoryChange).toHaveBeenLastCalledWith('deadlines')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

    await userEvent.click(canvas.getByRole('button', { name: 'Prazos' }))
    const reopened = within(
      await screen.findByRole('dialog', { name: 'Prazos' }),
    )
    await userEvent.click(reopened.getByRole('button', { name: 'Todos' }))
    await expect(args.onCategoryChange).toHaveBeenLastCalledWith(null)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuFiltersByKind: Story = {
  play: async ({ args, canvasElement }) => {
    await openDisplayItem(canvasElement, 'Exibição', /^Motivo/)
    await expect(
      await screen.findByRole('menuitemradio', { name: 'Todos' }),
    ).toBeVisible()
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Nova publicação' }),
    )
    await expect(args.onKindFilterChange).toHaveBeenLastCalledWith(
      'publication',
    )
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuFiltersByReceivedTime: Story = {
  play: async ({ args, canvasElement }) => {
    await openDisplayItem(canvasElement, 'Exibição', /^Recebida/)
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Hoje' }),
    )
    await expect(args.onReceivedFilterChange).toHaveBeenLastCalledWith('today')
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuSortsEntries: Story = {
  play: async ({ args, canvasElement }) => {
    await openDisplayItem(canvasElement, 'Exibição', /^Ordenação/)
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Mais antigas' }),
    )
    await expect(args.onSortChange).toHaveBeenLastCalledWith('oldest')
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const PaginationGoesToNextPage: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Próxima página' }),
    )
    await expect(args.onPageChange).toHaveBeenLastCalledWith(2)
  },
  tags: ['!dev', '!autodocs'],
}

export const ReceivedTimeExposesHint: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getAllByRole('button', {
      name: firstEntry.received,
    })[0]
    await expect(trigger).toHaveAccessibleDescription(
      firstEntry.receivedHint ?? '',
    )
  },
  tags: ['!dev', '!autodocs'],
}

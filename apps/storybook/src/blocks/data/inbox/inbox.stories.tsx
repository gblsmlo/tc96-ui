import type { Meta, StoryObj } from '@storybook/react-vite'
import { Inbox } from '@tc96/ui/blocks/data/inbox'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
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

export const MountsOnceInTheTable: Story = {
  ...mountsOnce(
    { pending: true, entries: [], total: 0 },
    {
      footer: true,
      mode: 'table',
      recordText: firstEntry.title,
    },
  ),
}

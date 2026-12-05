import type { Meta, StoryObj } from '@storybook/react-vite'
import { Inbox } from '@tc96/ui/blocks/data/inbox'
import { fn } from 'storybook/test'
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

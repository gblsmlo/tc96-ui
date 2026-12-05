import type { Meta, StoryObj } from '@storybook/react-vite'
import { Documents } from '@tc96/ui/blocks/data/documents'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  expectSkeletonWhilePending,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import {
  countDocuments,
  people,
  records,
  savedViews,
  typeColors,
  uploads,
} from './fixtures/documents.ts'

const meta = {
  args: {
    counts: countDocuments(records),
    mode: 'table',
    onBulkDelete: fn(),
    onBulkDownload: fn(),
    onBulkPinnedChange: fn(),
    onCollapsedGroupIdsChange: fn(),
    onCreateLink: fn(),
    onCreateNote: fn(),
    onCreatePage: fn(),
    onCreatorFilterChange: fn(),
    onDelete: fn(),
    onDownload: fn(),
    onGroupByChange: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onPageChange: fn(),
    onPinnedChange: fn(),
    onRename: fn(),
    onSavedViewSelect: fn(),
    onSelectedIdsChange: fn(),
    onShare: fn(),
    onSortChange: fn(),
    onTypeFilterChange: fn(),
    onUpload: fn(),
    onViewChange: fn(),
    page: 1,
    pageCount: 1,
    pageSize: 25,
    people,
    pinnedRecords: records.filter((record) => record.pinned),
    records,
    savedViews,
    total: records.length,
    typeColors,
  },
  component: Documents,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Documents',
} satisfies Meta<typeof Documents>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Documents',
}

export const List: Story = {
  args: { mode: 'list' },
}

export const Gallery: Story = {
  args: { mode: 'gallery' },
}

export const Uploading: Story = {
  args: {
    pinnedRecords: [],
    records: [...uploads, ...records],
    total: uploads.length + records.length,
  },
}

export const ListSelection: Story = {
  args: { mode: 'list' },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const pinned = canvas.getByRole('region', { name: 'Fixados' })
    await expect(
      within(pinned).getByRole('button', {
        name: 'Desafixar Pauta da reunião com a Moinho Santa Clara',
      }),
    ).toBeVisible()

    await userEvent.click(
      canvas.getByRole('checkbox', {
        name: 'Selecionar Contrato de fornecimento assinado.pdf',
      }),
    )
    await expect(args.onSelectedIdsChange).toHaveBeenLastCalledWith(['doc-201'])
    await expect(canvas.getByText('1 selecionado')).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Baixar' }))
    await expect(args.onBulkDownload).toHaveBeenCalledWith(['doc-201'])
  },
  tags: ['!dev', '!autodocs'],
}

const [firstRecord] = records

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { pending: true, selectedIds: [firstRecord.id] },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstRecord.name,
      'Carregando documentos',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações dos documentos selecionados',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const PendingShowsSkeleton: Story = {
  args: { pending: true, pinnedRecords: [], records: [], total: 0 },
  play: async ({ canvasElement }) => {
    await expectSkeletonWhilePending(canvasElement)
  },
  tags: ['!dev', '!autodocs'],
}

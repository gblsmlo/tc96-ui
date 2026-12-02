import type { Meta, StoryObj } from '@storybook/react-vite'
import { Documents2 } from '@tc96/ui/blocks/data/documents/documents-2'
import { fn } from 'storybook/test'
import {
  documents2Labels,
  people,
  records,
  savedViews,
  typeColors,
} from '../fixtures/documents-2.ts'

const meta = {
  args: {
    labels: {
      ...documents2Labels,
      create: 'Novo',
      title: 'Todos os documentos',
    },
    mode: 'list',
    onBulkDelete: fn(),
    onBulkDownload: fn(),
    onBulkPinnedChange: fn(),
    onCreateLink: fn(),
    onCreateNote: fn(),
    onDelete: fn(),
    onDownload: fn(),
    onGroupByChange: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onOwnerFilterChange: fn(),
    onPinnedChange: fn(),
    onSavedViewSelect: fn(),
    onSelectedIdsChange: fn(),
    onSortChange: fn(),
    onTypeFilterChange: fn(),
    onUpload: fn(),
    people,
    pinnedRecords: records.filter((record) => record.pinned),
    records: [...records].sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt),
    ),
    savedViews,
    sort: 'updated',
    typeColors,
  },
  component: Documents2,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/My Documents/Documents2',
} satisfies Meta<typeof Documents2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Documents2',
}

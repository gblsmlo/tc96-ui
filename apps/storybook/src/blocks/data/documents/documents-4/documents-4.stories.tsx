import type { Meta, StoryObj } from '@storybook/react-vite'
import { Documents4 } from '@tc96/ui/blocks/data/documents/documents-4'
import { fn } from 'storybook/test'
import {
  documents4Labels,
  people,
  records,
  savedViews,
  typeColors,
} from '../fixtures/documents-4.ts'

const meta = {
  args: {
    labels: {
      ...documents4Labels,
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
    records: [...records].sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt),
    ),
    savedViews,
    sort: 'updated',
    typeColors,
  },
  component: Documents4,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/My Documents/Documents4',
} satisfies Meta<typeof Documents4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Documents4',
}

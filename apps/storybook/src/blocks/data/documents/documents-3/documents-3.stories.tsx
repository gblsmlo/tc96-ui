import type { Meta, StoryObj } from '@storybook/react-vite'
import { Documents3 } from '@tc96/ui/blocks/data/documents/documents-3'
import { fn } from 'storybook/test'
import {
  countDocuments,
  people,
  records,
  typeColors,
} from '../fixtures/documents-3.ts'

const meta = {
  args: {
    counts: countDocuments(records),
    labels: { title: 'Documentos' },
    mode: 'gallery',
    onCollapsedGroupIdsChange: fn(),
    onCreateLink: fn(),
    onCreateNote: fn(),
    onCreatePage: fn(),
    onDelete: fn(),
    onDownload: fn(),
    onGroupByChange: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onPinnedChange: fn(),
    onRename: fn(),
    onSearchChange: fn(),
    onShare: fn(),
    onSortChange: fn(),
    onTypeFilterChange: fn(),
    onUpload: fn(),
    onViewChange: fn(),
    people,
    records,
    typeColors,
  },
  component: Documents3,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/My Documents/Documents3',
} satisfies Meta<typeof Documents3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Documents3',
}

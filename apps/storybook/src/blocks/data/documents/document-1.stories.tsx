import type { Meta, StoryObj } from '@storybook/react-vite'
import { Document1, type Document1Props } from '@tc96/blocks/data/document-1'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  countDocuments,
  people,
  records,
  savedViews,
} from './fixtures/documents.ts'

const meta = {
  args: {
    catalogs: { people },
    counts: countDocuments(records),
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    pageSize: 25,
    pinnedRecords: records.filter((record) => record.pinned),
    records,
    savedViews,
    total: records.length,
  },
  component: metaComponent<Document1Props>(Document1),
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  render: (args) => <Document1 {...args} />,
  title: 'Blocks/Data/Documents/Document1',
} satisfies Meta<Document1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Gallery: Story = {
  args: { defaultState: { layout: 'gallery' } },
}

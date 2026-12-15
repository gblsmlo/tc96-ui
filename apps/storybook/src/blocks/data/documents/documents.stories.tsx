import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Document1 as Document1Block,
  type Document1Props,
} from '@tc96/blocks/data/document-1'
import {
  Document2 as Document2Block,
  type Document2Props,
} from '@tc96/blocks/data/document-2'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  countDocuments,
  people,
  records,
  savedViews,
} from './fixtures/documents.ts'

const pageSize = 12

const meta = {
  args: {
    catalogs: { people },
    counts: countDocuments(records),
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(records.length / pageSize),
    pinnedRecords: records.filter((record) => record.pinned),
    records: records.slice(0, pageSize),
    savedViews,
    total: records.length,
  },
  component: metaComponent<Document1Props>(Document1Block),
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  render: (args) => <Document1Block {...args} />,
  subcomponents: { Document2: metaComponent<Document2Props>(Document2Block) },
  title: 'Blocks/Data/Documents',
} satisfies Meta<Document1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Document1: Story = { name: 'Document1' }

export const Document2: Story = {
  name: 'Document2',
  render: (args) => <Document2Block {...(args as Document2Props)} />,
}

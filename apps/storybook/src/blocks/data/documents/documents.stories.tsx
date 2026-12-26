import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Documents1 as Documents1Block,
  type Documents1Props,
} from '@tc96/blocks/data/documents/documents-1'
import {
  Documents2 as Documents2Block,
  type Documents2Props,
} from '@tc96/blocks/data/documents/documents-2'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  countDocuments,
  people,
  records,
  savedViews,
} from './fixtures/documents.ts'
import { documents1DefinitionPtBr } from './fixtures/documents-1-definition-texts.ts'
import { documents2DefinitionPtBr } from './fixtures/documents-2-definition-texts.ts'

const pageSize = 20
const galleryPageSize = 12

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
  component: metaComponent<Documents1Props>(Documents1Block),
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  render: (args) => (
    <Documents1Block
      definition={documents1DefinitionPtBr}
      locale="pt-BR"
      {...args}
    />
  ),
  subcomponents: {
    Documents2: metaComponent<Documents2Props>(Documents2Block),
  },
  title: 'Blocks/Data/Documents',
} satisfies Meta<Documents1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Documents1: Story = { name: 'Documents1' }

export const Documents2: Story = {
  args: {
    pageCount: Math.ceil(records.length / galleryPageSize),
    records: records.slice(0, galleryPageSize),
  },
  name: 'Documents2',
  render: (args) => (
    <Documents2Block
      definition={documents2DefinitionPtBr}
      locale="pt-BR"
      {...(args as Documents2Props)}
    />
  ),
}

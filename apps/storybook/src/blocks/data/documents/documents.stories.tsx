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
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import {
  documentsGalleryResource,
  documentsTableResource,
} from './fixtures/documents-api.ts'

const pageSize = 20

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
  subcomponents: {
    Documents2: metaComponent<Documents2Props>(Documents2Block),
  },
  title: 'Blocks/Data/Documents',
} satisfies Meta<Documents1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Documents1: Story = {
  ...storedStory(documentsTableResource),
  name: 'Documents1',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Documents1Block}
      resource={documentsTableResource}
    />
  ),
}

export const Documents2: Story = {
  ...storedStory(documentsGalleryResource),
  name: 'Documents2',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Documents2Block}
      resource={documentsGalleryResource}
    />
  ),
}

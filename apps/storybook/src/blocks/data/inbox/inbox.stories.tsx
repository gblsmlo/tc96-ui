import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import {
  Inbox1 as Inbox1Block,
  type Inbox1Props,
} from '@tc96/blocks/data/inbox/inbox-1'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { entries, pageSize, readInbox } from './fixtures/inbox.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { inboxResource } from './fixtures/inbox-api.ts'

import { inbox1Definition } from '@tc96/blocks/data/inbox/inbox-1'
import { withTexts } from '@tc96/core/texts'
import { inbox1Texts } from '@tc96/locales/pt-BR/blocks/data/inbox'

const inbox1DefinitionPtBr = withTexts(inbox1Definition, inbox1Texts)
const { items, total } = readInbox(entries)

const inViewport: Decorator = (Story) => (
  <div className="h-[calc(100dvh-2rem)]">
    <Story />
  </div>
)

const meta = {
  args: {
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(total / pageSize),
    records: items,
    total,
  },
  component: metaComponent<Inbox1Props>(Inbox1Block),
  parameters: {
    docs: {
      usage: `
import { ScalesIcon } from '@phosphor-icons/react'
import {
  Inbox1,
  inbox1Definition,
  inbox1Parts,
  inboxCategoryIcons,
} from '@tc96/blocks/data/inbox/inbox-1'
import { extendCollection, defineCollectionParts } from '@tc96/patterns/collection/index'

const view = extendCollection(inbox1Definition, {
  change: {
    columns: { entry: { size: 520 } },
    labels: { views: { court: 'Tribunais' } },
    texts: { title: 'Caixa de entrada' },
  },
})

const parts = defineCollectionParts(view, {
  ...inbox1Parts,
  options: {
    ...inbox1Parts.options,
    categoryIcons: { ...inboxCategoryIcons, court: ScalesIcon },
  },
})

export function InboxScreen({ records }) {
  return <Inbox1 definition={view} parts={parts} records={records} />
}
`,
    },
    layout: 'padded',
  },
  render: (args) => (
    <Inbox1Block definition={inbox1DefinitionPtBr} locale="pt-BR" {...args} />
  ),
  title: 'Blocks/Data/Inbox',
} satisfies Meta<Inbox1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Inbox1: Story = {
  ...storedStory(inboxResource),
  decorators: [inViewport],
  name: 'Inbox1',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Inbox1Block}
      resource={inboxResource}
    />
  ),
}

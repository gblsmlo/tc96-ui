import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Support1 as Support1Block,
  type Support1Props,
} from '@tc96/blocks/data/support/support-1'
import {
  Support2 as Support2Block,
  type Support2Props,
} from '@tc96/blocks/data/support/support-2'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { owners, rules, tickets } from './fixtures/support.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { rulesResource, ticketsResource } from './fixtures/support-api.ts'

import { support2Definition } from '@tc96/blocks/data/support/support-2'
import { withTexts } from '@tc96/core/texts'
import { support2Texts } from '@tc96/locales/pt-BR/blocks/data/support'

const support2DefinitionPtBr = withTexts(support2Definition, support2Texts)
const pageSize = 20

const meta = {
  args: {
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    owners,
    pageCount: Math.ceil(tickets.length / pageSize),
    records: tickets.slice(0, pageSize),
    search: '',
    total: tickets.length,
  },
  component: metaComponent<Support1Props>(Support1Block),
  parameters: {
    docs: {
      usage: `
import { Support1 } from '@tc96/blocks/data/support/support-1'

export function SupportQueue({ page, state, onStateChange, onAction }) {
  return (
    <Support1
      onAction={onAction}
      onStateChange={onStateChange}
      pageCount={page.pageCount}
      records={page.tickets}
      state={state}
      total={page.total}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  subcomponents: { Support2: metaComponent<Support2Props>(Support2Block) },
  title: 'Blocks/Data/Support',
} satisfies Meta<Support1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Support1: Story = {
  ...storedStory(ticketsResource),
  name: 'Support1',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Support1Block}
      resource={ticketsResource}
    />
  ),
}

type RulesStory = StoryObj<Support2Props>

const routingRules = {
  args: { pageCount: 1, records: rules, total: rules.length },
  render: (args) => (
    <Support2Block
      definition={support2DefinitionPtBr}
      locale="pt-BR"
      {...args}
    />
  ),
} satisfies RulesStory

export const Support2: RulesStory = {
  ...storedStory(rulesResource),
  args: routingRules.args,
  name: 'Support2',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Support2Block}
      resource={rulesResource}
    />
  ),
}

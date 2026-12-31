import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Revenue1 as Revenue1Block,
  type Revenue1Props,
} from '@tc96/blocks/data/revenue/revenue-1'
import {
  Revenue2 as Revenue2Block,
  type Revenue2Props,
} from '@tc96/blocks/data/revenue/revenue-2'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { accounts, regions, renewals, savedViews } from './fixtures/revenue.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { regionsResource, renewalsResource } from './fixtures/revenue-api.ts'

import { revenue2Definition } from '@tc96/blocks/data/revenue/revenue-2'
import { withTexts } from '@tc96/core/texts'
import { revenue2Texts } from '@tc96/locales/pt-BR/blocks/data/revenue'

const revenue2DefinitionPtBr = withTexts(revenue2Definition, revenue2Texts)
const pageSize = 20

const meta = {
  args: {
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(renewals.length / pageSize),
    records: renewals.slice(0, pageSize),
    savedViews,
    total: renewals.length,
  },
  component: metaComponent<Revenue1Props>(Revenue1Block),
  parameters: {
    docs: {
      usage: `
import { Revenue2 } from '@tc96/blocks/data/revenue/revenue-2'

export function RegionsScreen({ accounts, regions, state, onStateChange, onAction }) {
  return (
    <Revenue2
      onAction={onAction}
      onStateChange={onStateChange}
      records={accounts}
      regions={regions}
      state={state}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  subcomponents: { Revenue2: metaComponent<Revenue2Props>(Revenue2Block) },
  title: 'Blocks/Data/Revenue',
} satisfies Meta<Revenue1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Revenue1: Story = {
  ...storedStory(renewalsResource),
  name: 'Revenue1',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Revenue1Block}
      resource={renewalsResource}
    />
  ),
}

type RegionsStory = StoryObj<Revenue2Props>

const byRegion = {
  args: {
    pageCount: undefined,
    records: accounts,
    regions,
    savedViews: undefined,
    search: '',
    total: undefined,
  },
  render: (args) => (
    <Revenue2Block
      definition={revenue2DefinitionPtBr}
      locale="pt-BR"
      {...args}
    />
  ),
} satisfies RegionsStory

export const Revenue2: RegionsStory = {
  ...storedStory(regionsResource),
  args: byRegion.args,
  name: 'Revenue2',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Revenue2Block}
      resource={regionsResource}
    />
  ),
}

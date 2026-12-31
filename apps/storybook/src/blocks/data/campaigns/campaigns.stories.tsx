import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Campaigns1,
  type Campaigns1Props,
} from '@tc96/blocks/data/campaigns/campaigns-1'
import {
  Campaigns2 as Campaigns2Block,
  type Campaigns2Props,
} from '@tc96/blocks/data/campaigns/campaigns-2'
import {
  Campaigns3 as Campaigns3Block,
  type Campaigns3Props,
} from '@tc96/blocks/data/campaigns/campaigns-3'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { campaigns, pageSize } from './fixtures/campaigns.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { metaCampaigns } from './fixtures/campaigns-2.ts'
import { marketingCampaigns } from './fixtures/campaigns-3.ts'
import { Campaigns3Screen } from './fixtures/campaigns-3-screen.tsx'
import {
  campaignsResource,
  marketingCampaignsResource,
  metaCampaignsResource,
} from './fixtures/campaigns-api.ts'

import { campaigns1Definition } from '@tc96/blocks/data/campaigns/campaigns-1'
import { withTexts } from '@tc96/core/texts'
import { campaigns1Texts } from '@tc96/locales/pt-BR/blocks/data/campaigns'

const campaigns1DefinitionPtBr = withTexts(
  campaigns1Definition,
  campaigns1Texts,
)
const meta = {
  args: {
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(campaigns.length / pageSize),
    records: campaigns.slice(0, pageSize),
    total: campaigns.length,
  },
  component: metaComponent<Campaigns1Props>(Campaigns1),
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      usage: `
import { Campaigns1 } from '@tc96/blocks/data/campaigns/campaigns-1'

export function CampaignsScreen({ campaigns, page, state, onStateChange, onAction }) {
  return (
    <Campaigns1
      onAction={onAction}
      onStateChange={onStateChange}
      pageCount={page.count}
      records={campaigns}
      state={state}
      total={page.total}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => (
    <Campaigns1
      definition={campaigns1DefinitionPtBr}
      locale="pt-BR"
      {...args}
    />
  ),
  subcomponents: {
    Campaigns2: metaComponent<Campaigns2Props>(Campaigns2Block),
    Campaigns3: metaComponent<Campaigns3Props>(Campaigns3Block),
  },
  title: 'Blocks/Data/Campaigns',
} satisfies Meta<Campaigns1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  ...storedStory(campaignsResource),
  name: 'Campaigns1',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Campaigns1}
      resource={campaignsResource}
    />
  ),
}

export const Campaigns2: StoryObj<Campaigns2Props> = {
  ...storedStory(metaCampaignsResource),
  args: {
    onAction: fn(),
    onStateChange: fn(),
    records: metaCampaigns,
  },
  name: 'Campaigns2',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Campaigns2Block}
      expandedIds={['m1', 'm1-1']}
      locale="pt-BR"
      resource={metaCampaignsResource}
    />
  ),
}

export const Campaigns3: StoryObj<Campaigns3Props> = {
  ...storedStory(marketingCampaignsResource),
  args: {
    onAction: fn(),
    onStateChange: fn(),
    records: marketingCampaigns,
  },
  name: 'Campaigns3',
  render: ({ onAction, onStateChange }) => (
    <Campaigns3Screen onAction={onAction} onStateChange={onStateChange} />
  ),
}

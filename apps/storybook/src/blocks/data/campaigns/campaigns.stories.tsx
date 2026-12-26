import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Campaigns1,
  type Campaigns1Props,
} from '@tc96/blocks/data/campaigns/campaigns-1'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { campaigns, pageSize } from './fixtures/campaigns.ts'
import { campaigns1DefinitionPtBr } from './fixtures/campaigns-1-definition-texts.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { campaignsResource } from './fixtures/campaigns-api.ts'

const meta = {
  args: {
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(campaigns.length / pageSize),
    records: campaigns.slice(0, pageSize),
    search: '',
    total: campaigns.length,
  },
  component: metaComponent<Campaigns1Props>(Campaigns1),
  parameters: {
    docs: {
      usage: `
import { Campaigns1 } from '@tc96/blocks/data/campaigns/campaigns-1'

export function CampaignsScreen({ campaigns, search, page, state, onStateChange, onAction }) {
  return (
    <Campaigns1
      onAction={onAction}
      onStateChange={onStateChange}
      pageCount={page.count}
      records={campaigns}
      search={search}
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

export const Loading: Story = {
  args: { pending: true, records: [] },
  tags: ['!dev'],
}

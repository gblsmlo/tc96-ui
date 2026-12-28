import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { Crm1 as Crm1Block, type Crm1Props } from '@tc96/blocks/data/crm/crm-1'
import { Crm2 as Crm2Block, type Crm2Props } from '@tc96/blocks/data/crm/crm-2'
import { Crm4 as Crm4Block, type Crm4Props } from '@tc96/blocks/data/crm/crm-4'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  boardLeads,
  leadCounts,
  leadSavedViews,
  leadTags,
  owners,
  savedViews,
  stages,
  stageValues,
  tags,
} from './fixtures/crm.ts'
import {
  companiesResource,
  leadsResource,
  peopleResource,
} from './fixtures/crm-api.ts'
import { companies, sectors } from './fixtures/crm-companies.ts'
import { people } from './fixtures/crm-people.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'

const inViewport: Decorator = (Story) => (
  <div className="h-[calc(100dvh-2rem)]">
    <Story />
  </div>
)

const meta = {
  args: {
    counts: { all: people.length },
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    records: people,
    savedViews,
    tags,
    total: people.length,
  },
  component: metaComponent<Crm1Props>(Crm1Block),
  parameters: {
    docs: {
      usage: `
import { Crm2 } from '@tc96/blocks/data/crm/crm-2'

export function LeadsScreen({ leads, stages, owners, tags, state, onStateChange, onAction }) {
  return (
    <Crm2
      onAction={onAction}
      onStateChange={onStateChange}
      owners={owners}
      records={leads}
      stages={stages}
      state={state}
      tags={tags}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  subcomponents: {
    Crm2: metaComponent<Crm2Props>(Crm2Block),
    Crm4: metaComponent<Crm4Props>(Crm4Block),
  },
  title: 'Blocks/Data/CRM',
} satisfies Meta<Crm1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Crm1: Story = {
  ...storedStory(peopleResource),
  decorators: [inViewport],
  name: 'Crm1',
  render: (args) => (
    <CollectionScreen {...args} block={Crm1Block} resource={peopleResource} />
  ),
}

type LeadsStory = StoryObj<Crm2Props>

export const Crm2: LeadsStory = {
  args: {
    counts: leadCounts,
    owners,
    records: boardLeads,
    savedViews: leadSavedViews,
    stageValues,
    stages,
    tags: leadTags,
  },
  ...storedStory(leadsResource),
  decorators: [inViewport],
  name: 'Crm2',
  render: (args) => (
    <CollectionScreen {...args} block={Crm2Block} resource={leadsResource} />
  ),
}

export const Crm4: StoryObj<Crm4Props> = {
  args: {
    counts: { all: companies.length },
    owners,
    records: companies,
    sectors,
    total: companies.length,
  },
  ...storedStory(companiesResource),
  decorators: [inViewport],
  name: 'Crm4',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Crm4Block}
      resource={companiesResource}
    />
  ),
}

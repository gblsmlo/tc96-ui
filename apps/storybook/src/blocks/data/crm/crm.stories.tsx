import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { Crm1 as Crm1Block, type Crm1Props } from '@tc96/blocks/data/crm/crm-1'
import { Crm2 as Crm2Block, type Crm2Props } from '@tc96/blocks/data/crm/crm-2'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  boardLeads,
  leadCounts,
  leadSavedViews,
  leadTags,
  savedViews,
  stages,
  stageValues,
} from './fixtures/crm.ts'
import {
  contactCountsOf,
  contactOwners,
  contactStages,
  contactTags,
  contacts,
} from './fixtures/crm-1-contacts.ts'
import { contactsResource, leadsResource } from './fixtures/crm-api.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'

const inViewport: Decorator = (Story) => (
  <div className="h-[calc(100dvh-2rem)]">
    <Story />
  </div>
)

const meta = {
  args: {
    counts: contactCountsOf(contacts),
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    records: contacts,
    savedViews,
    owners: contactOwners,
    stages: contactStages,
    tags: contactTags,
    total: contacts.length,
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
  },
  title: 'Blocks/Data/CRM',
} satisfies Meta<Crm1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Crm1: Story = {
  ...storedStory(contactsResource),
  decorators: [inViewport],
  name: 'Crm1',
  render: (args) => (
    <CollectionScreen {...args} block={Crm1Block} resource={contactsResource} />
  ),
}

type LeadsStory = StoryObj<Crm2Props>

export const Crm2: LeadsStory = {
  args: {
    counts: leadCounts,
    owners: contactOwners,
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

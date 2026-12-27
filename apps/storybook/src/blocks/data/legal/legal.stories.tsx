import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Legal1 as Legal1Block,
  type Legal1Props,
} from '@tc96/blocks/data/legal/legal-1'
import {
  Legal2 as Legal2Block,
  type Legal2Props,
} from '@tc96/blocks/data/legal/legal-2'
import {
  Legal3 as Legal3Block,
  type Legal3Props,
} from '@tc96/blocks/data/legal/legal-3'
import {
  Legal4 as Legal4Block,
  type Legal4Props,
} from '@tc96/blocks/data/legal/legal-4'
import {
  Legal5 as Legal5Block,
  type Legal5Props,
} from '@tc96/blocks/data/legal/legal-5'
import {
  Legal6 as Legal6Block,
  type Legal6Props,
} from '@tc96/blocks/data/legal/legal-6'
import {
  Legal7 as Legal7Block,
  type Legal7Props,
} from '@tc96/blocks/data/legal/legal-7'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  clients,
  contracts,
  deadlineCounts,
  deadlines,
  fees,
  firmClients,
  matterCounts,
  matterStats,
  matters,
  monitoringCounts,
  monitorings,
  owners,
  phases,
  publications,
  tags,
} from './fixtures/legal.ts'
import { Legal1Screen } from './fixtures/legal-1-screen.tsx'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import {
  mattersResource,
  deadlinesResource,
  publicationsResource,
  monitoringsResource,
  contractsResource,
  feesResource,
  firmClientsResource,
} from './fixtures/legal-api.ts'

const meta = {
  args: {
    catalogs: { clients, people: owners, phases, tags },
    counts: matterCounts,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    records: matters,
    total: matters.length,
  },
  component: metaComponent<Legal1Props>(Legal1Block),
  parameters: { layout: 'padded' },
  subcomponents: {
    Legal2: metaComponent<Legal2Props>(Legal2Block),
    Legal3: metaComponent<Legal3Props>(Legal3Block),
    Legal4: metaComponent<Legal4Props>(Legal4Block),
    Legal5: metaComponent<Legal5Props>(Legal5Block),
    Legal6: metaComponent<Legal6Props>(Legal6Block),
    Legal7: metaComponent<Legal7Props>(Legal7Block),
  },
  title: 'Blocks/Data/Legal',
} satisfies Meta<Legal1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Legal1: Story = {
  ...storedStory(mattersResource),
  args: { stats: matterStats },
  name: 'Legal1',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal1Screen}
      resource={mattersResource}
    />
  ),
}

export const Legal2: StoryObj<Legal2Props> = {
  ...storedStory(deadlinesResource),
  args: {
    counts: deadlineCounts,
    records: deadlines,
    total: deadlines.length,
  },
  name: 'Legal2',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal2Block}
      resource={deadlinesResource}
    />
  ),
}

export const Legal3: StoryObj<Legal3Props> = {
  ...storedStory(publicationsResource),
  args: {
    counts: undefined,
    records: publications,
    total: publications.length,
  },
  name: 'Legal3',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal3Block}
      resource={publicationsResource}
    />
  ),
}

export const Legal4: StoryObj<Legal4Props> = {
  ...storedStory(monitoringsResource),
  args: {
    counts: monitoringCounts,
    records: monitorings,
    total: monitorings.length,
  },
  name: 'Legal4',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal4Block}
      resource={monitoringsResource}
    />
  ),
}

export const Legal5: StoryObj<Legal5Props> = {
  ...storedStory(contractsResource),
  args: {
    counts: undefined,
    records: contracts,
    total: contracts.length,
  },
  name: 'Legal5',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal5Block}
      resource={contractsResource}
    />
  ),
}

export const Legal6: StoryObj<Legal6Props> = {
  ...storedStory(feesResource),
  args: {
    counts: undefined,
    records: fees,
    total: fees.length,
  },
  name: 'Legal6',
  render: (args) => (
    <CollectionScreen {...args} block={Legal6Block} resource={feesResource} />
  ),
}

export const Legal7: StoryObj<Legal7Props> = {
  ...storedStory(firmClientsResource),
  args: {
    counts: undefined,
    records: firmClients,
    total: firmClients.length,
  },
  name: 'Legal7',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Legal7Block}
      resource={firmClientsResource}
    />
  ),
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  agentCatalogsOf,
  Agents1 as Agents1Block,
  type Agents1Props,
} from '@tc96/blocks/data/agents/agents-1'
import {
  Agents2 as Agents2Block,
  type Agents2Props,
} from '@tc96/blocks/data/agents/agents-2'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { agentsResource, myAgentsResource } from './fixtures/agents-api.ts'
import { agents, myAgents } from './fixtures/agents.ts'

const meta = {
  args: {
    catalogs: agentCatalogsOf(agents),
    onAction: fn(),
    onStateChange: fn(),
    records: agents,
  },
  component: metaComponent<Agents1Props>(Agents1Block),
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
import { agentCatalogsOf, Agents1 } from '@tc96/blocks/data/agents/agents-1'

export function AgentsScreen({ agents, state, onStateChange, onAction }) {
  return (
    <Agents1
      catalogs={agentCatalogsOf(agents.all)}
      onAction={onAction}
      onStateChange={onStateChange}
      pageCount={Math.ceil(agents.total / state.pageSize)}
      records={agents.page}
      state={state}
      total={agents.total}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  subcomponents: { Agents2: metaComponent<Agents2Props>(Agents2Block) },
  title: 'Blocks/Data/Agents',
} satisfies Meta<Agents1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Agents1: Story = {
  ...storedStory(agentsResource),
  name: 'Agents1',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Agents1Block}
      resource={agentsResource}
    />
  ),
}

export const Agents2: StoryObj<Agents2Props> = {
  ...storedStory(myAgentsResource),
  args: {
    catalogs: {},
    onAction: fn(),
    onStateChange: fn(),
    records: myAgents,
  },
  name: 'Agents2',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Agents2Block}
      resource={myAgentsResource}
    />
  ),
}

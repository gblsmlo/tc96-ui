import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { Flow1 as Flow1Block } from '@tc96/blocks/application/flow/flow-1'
import { fn } from 'storybook/test'
import {
  leadRoutingConnections,
  leadRoutingIcons,
  leadRoutingLogs,
  leadRoutingOwners,
  leadRoutingStats,
  leadRoutingSteps,
  leadRoutingStepTypes,
  leadRoutingSuggestions,
} from './fixtures/lead-routing'
import { Flow2 as Flow2Block } from '@tc96/blocks/application/flow/flow-2'
import {
  collectionsConnections,
  collectionsIcons,
  collectionsLogs,
  collectionsStats,
  collectionsSteps,
  collectionsStepTypes,
  collectionsSuggestions,
} from './fixtures/collections-agent'
import { Flow3 as Flow3Block } from '@tc96/blocks/application/flow/flow-3'
import { connections, steps } from './fixtures/flow-3.ts'
import { Flow4 as Flow4Block } from '@tc96/blocks/application/flow/flow-4'
import { links, nodes } from './fixtures/flow-4.ts'
import { flow1PtBr } from '../../../vocabulary/pt-br/blocks/application/flow/flow-1.ts'
import { flow2PtBr } from '../../../vocabulary/pt-br/blocks/application/flow/flow-2.ts'
import { flow3PtBr } from '../../../vocabulary/pt-br/blocks/application/flow/flow-3.ts'
import { flow4PtBr } from '../../../vocabulary/pt-br/blocks/application/flow/flow-4.ts'

const meta = {
  component: Flow1Block,
  subcomponents: { Flow2: Flow2Block, Flow3: Flow3Block, Flow4: Flow4Block },
  title: 'Blocks/Application/Flow',
} satisfies Meta<typeof Flow1Block>

export default meta

const withFullHeight: Decorator = (Story) => (
  <div className="flex h-dvh flex-col">
    <Story />
  </div>
)

type Flow1Story = StoryObj<typeof Flow1Block>

const flow1Story = {
  args: {
    ...flow1PtBr,
    assistant: {
      description: 'Li o workflow, a última execução e o que você anexar.',
      greeting: 'Oi, Marina',
      messages: [],
      onSend: fn(),
      onSuggestion: fn(),
      suggestions: leadRoutingSuggestions,
    },
    connections: leadRoutingConnections,
    icons: leadRoutingIcons,
    logs: leadRoutingLogs,
    name: 'Roteamento de leads',
    onConnect: fn(),
    onCopyJson: fn(),
    onRun: fn(),
    onStepAdd: fn(),
    onStepChange: fn(),
    onStepDelete: fn(),
    onStepDuplicate: fn(),
    onStepsChange: fn(),
    onUndo: fn(),
    owners: leadRoutingOwners,
    stepStats: leadRoutingStats,
    stepTypes: leadRoutingStepTypes,
    steps: leadRoutingSteps,
  },
  decorators: [withFullHeight],
  globals: { viewport: { isRotated: false, value: 'desktop' } },
  parameters: {
    docs: { story: { height: '48rem', inline: false } },
    layout: 'fullscreen',
  },
} satisfies Flow1Story

export const Flow1: Flow1Story = {
  ...flow1Story,
  name: 'Flow1',
}

export const Flow1Mobile: Flow1Story = {
  ...flow1Story,
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  tags: ['!dev'],
}

type Flow2Story = StoryObj<typeof Flow2Block>

const flow2Story = {
  args: {
    assistant: {
      description: 'Li o agente, a última execução e o que você anexar.',
      greeting: 'Oi, Marina',
      messages: [],
      onSend: fn(),
      onSuggestion: fn(),
      suggestions: collectionsSuggestions,
    },
    className: 'rounded-none border-0',
    connections: collectionsConnections,
    icons: collectionsIcons,
    logs: collectionsLogs,
    name: 'Agente de cobrança',
    onClearResults: fn(),
    onConnect: fn(),
    onCopyJson: fn(),
    onRestoreExample: fn(),
    onRun: fn(),
    onStepAdd: fn(),
    onStepChange: fn(),
    onStepDelete: fn(),
    onStepDuplicate: fn(),
    onStepsChange: fn(),
    stepStats: collectionsStats,
    stepTypes: collectionsStepTypes,
    steps: collectionsSteps,
  },
  decorators: [withFullHeight],
  globals: { viewport: { isRotated: false, value: 'desktop' } },
  parameters: {
    docs: { story: { height: '56rem', inline: false } },
    layout: 'fullscreen',
  },
  render: (args) => <Flow2Block {...flow2PtBr} {...args} />,
} satisfies Flow2Story

export const Flow2: Flow2Story = {
  ...flow2Story,
  name: 'Flow2',
}

export const Flow2Mobile: Flow2Story = {
  ...flow2Story,
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  tags: ['!dev'],
}

export const Flow3: StoryObj<typeof Flow3Block> = {
  args: {
    connections,
    onApprove: fn(),
    onReject: fn(),
    onReplay: fn(),
    onRetry: fn(),
    steps,
  },
  name: 'Flow3',
  parameters: { layout: 'padded' },
  render: (args) => <Flow3Block {...flow3PtBr} {...args} />,
}

export const Flow4: StoryObj<typeof Flow4Block> = {
  args: {
    links,
    nodes,
    onNodeSelect: fn(),
    onRetry: fn(),
    selectedId: 'onboarding',
  },
  name: 'Flow4',
  parameters: { layout: 'padded' },
  render: (args) => <Flow4Block {...flow4PtBr} {...args} />,
}

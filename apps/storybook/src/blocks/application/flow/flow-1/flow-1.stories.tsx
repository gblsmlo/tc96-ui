import type { Meta, StoryObj } from '@storybook/react-vite'
import { Flow1 } from '@tc96/ui/blocks/application/flow/flow-1'
import { fn } from 'storybook/test'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import {
  leadRoutingConnections,
  leadRoutingIcons,
  leadRoutingLogs,
  leadRoutingOwners,
  leadRoutingStats,
  leadRoutingSteps,
  leadRoutingStepTypes,
  leadRoutingSuggestions,
} from '../fixtures/lead-routing'

const meta = {
  args: {
    assistant: {
      description: 'Li o workflow, a última execução e o que você anexar.',
      greeting: 'Oi, Marina',
      messages: [],
      onSend: fn(),
      onSuggestion: fn(),
      suggestions: leadRoutingSuggestions,
    },
    breadcrumbs: [{ href: '/workflows', label: 'Workflows' }],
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
  component: Flow1,
  decorators: [
    withAppShell({
      breadcrumbs: [{ label: 'Workflows' }],
      href: '/workflows',
    }),
  ],
  globals: { viewport: { isRotated: false, value: 'desktop' } },
  parameters: {
    docs: { story: { height: '48rem', inline: false } },
    layout: 'fullscreen',
  },
  title: 'Blocks/Application/Flow/Flow1',
} satisfies Meta<typeof Flow1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Flow1',
}

export const Mobile: Story = {
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
}

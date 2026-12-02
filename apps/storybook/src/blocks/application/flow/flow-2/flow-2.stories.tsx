import type { Meta, StoryObj } from '@storybook/react-vite'
import { Flow2 } from '@tc96/ui/blocks/application/flow/flow-2'
import { fn } from 'storybook/test'
import { withAppShell } from '../../../../templates/fixtures/app-shell'
import {
  collectionsConnections,
  collectionsIcons,
  collectionsLogs,
  collectionsStats,
  collectionsSteps,
  collectionsStepTypes,
  collectionsSuggestions,
} from '../fixtures/collections-agent'

const meta = {
  args: {
    assistant: {
      description: 'Li o agente, a última execução e o que você anexar.',
      greeting: 'Oi, Marina',
      messages: [],
      onSend: fn(),
      onSuggestion: fn(),
      suggestions: collectionsSuggestions,
    },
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
  component: Flow2,
  decorators: [
    withAppShell({
      actionsArg: 'actionsContainer',
      breadcrumbs: [
        { href: '/agents', label: 'Agentes' },
        { label: 'Agente de cobrança' },
      ],
      href: '/agents',
      padded: false,
      root: false,
    }),
  ],
  globals: { viewport: { isRotated: false, value: 'desktop' } },
  parameters: {
    docs: { story: { height: '56rem', inline: false } },
    layout: 'fullscreen',
  },
  title: 'Blocks/Application/Flow/Flow2',
} satisfies Meta<typeof Flow2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Flow2',
}

export const Mobile: Story = {
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
}

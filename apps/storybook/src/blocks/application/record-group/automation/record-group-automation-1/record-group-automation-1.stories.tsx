import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupAutomation1 } from '@tc96/ui/blocks/application/record-group/automation/record-group-automation-1'
import { fn } from 'storybook/test'
import { shellDecorators } from '../../fixtures/shell.tsx'
import { recordTriggers, triggerLabels } from '../../fixtures/triggers.ts'

const meta = {
  args: {
    labels: triggerLabels,
    onRun: fn(),
    triggers: recordTriggers,
  },
  component: RecordGroupAutomation1,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Automation/RecordGroupAutomation1',
} satisfies Meta<typeof RecordGroupAutomation1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupAutomation1',
}

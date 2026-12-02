import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupIndicators1 } from '@tc96/ui/blocks/application/record-group/indicators/record-group-indicators-1'
import { shellDecorators } from '../../fixtures/shell.tsx'
import { signals, signalsLabels } from '../../fixtures/signals.ts'

const meta = {
  args: {
    indicators: signals,
    labels: signalsLabels,
  },
  component: RecordGroupIndicators1,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Indicators/RecordGroupIndicators1',
} satisfies Meta<typeof RecordGroupIndicators1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupIndicators1',
}

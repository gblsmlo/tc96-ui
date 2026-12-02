import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupMetrics1 } from '@tc96/ui/blocks/application/record-group/metrics/record-group-metrics-1'
import { indicatorLabels, pipelineMetrics } from '../../fixtures/indicators.ts'
import { shellDecorators } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    labels: indicatorLabels,
    metrics: pipelineMetrics,
  },
  component: RecordGroupMetrics1,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Metrics/RecordGroupMetrics1',
} satisfies Meta<typeof RecordGroupMetrics1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupMetrics1',
}

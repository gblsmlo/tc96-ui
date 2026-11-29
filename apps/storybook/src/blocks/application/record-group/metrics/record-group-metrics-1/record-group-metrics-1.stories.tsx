import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupMetrics1 as RecordGroupMetrics1Block } from '@tc96/ui/blocks/application/record-group/metrics/record-group-metrics-1'
import { expect, within } from 'storybook/test'
import { indicatorLabels, pipelineMetrics } from '../../fixtures/indicators.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
} from '../../fixtures/shell.tsx'

function PipelineIndicators(controls: Readonly<ShellControls>) {
  return (
    <RecordGroupMetrics1Block
      labels={indicatorLabels}
      metrics={controls.empty || controls.loading ? [] : pipelineMetrics}
      {...shellProps(controls, undefined)}
    />
  )
}

const meta = {
  args: { ...shellArgs, add: false, filter: false, viewAll: false },
  argTypes: {
    ...shellArgTypes,
    filter: { table: { disable: true } },
  },
  component: PipelineIndicators,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Metrics/RecordGroupMetrics1',
} satisfies Meta<typeof PipelineIndicators>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupMetrics1: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The numbers of a campaign pipeline in a property group with no count, as tiles in two columns: each metric (id, label, value, icon and an optional target text and progress with a value and a max) renders read-only, and a progress shows as a meter. The consumer computes and formats every number. The header actions are off here and each comes back with its prop; the controls also switch the variant and the loading, empty and error states.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const indicators = within(
      within(canvasElement).getByRole('region', { name: 'Indicadores' }),
    )
    const terms = indicators
      .getAllByRole('term')
      .map((term) => term.textContent)

    await expect(terms).toEqual([
      'Leads',
      'Conversão',
      'Sucesso',
      'Em negociação',
    ])
    await expect(indicators.getByText('de 120 planejados')).toBeVisible()
    await expect(
      indicators.getByRole('meter', { name: 'Leads' }),
    ).toHaveAttribute('aria-valuenow', '70')
    for (const label of terms) {
      const text = indicators.getByText(label as string)
      await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth)
    }
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { KpiWidget1 as KpiWidget1Block } from '@tc96/blocks/widgets/kpi-widget/kpi-widget-1'
import { fn } from 'storybook/test'
import { kpiWidget1PtBr } from './fixtures/kpi-widget-1-texts.ts'
import { metrics } from './fixtures/kpi-widget-1.ts'

const meta = {
  component: KpiWidget1Block,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Widgets/KPI Widget',
} satisfies Meta<typeof KpiWidget1Block>

export default meta

export const KpiWidget1: StoryObj<typeof KpiWidget1Block> = {
  args: {
    metrics,
    onRetry: fn(),
  },
  name: 'KpiWidget1',
  render: (args) => (
    <KpiWidget1Block {...kpiWidget1PtBr} locale="pt-BR" {...args} />
  ),
}

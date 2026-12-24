import { LineChart, type LineChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Month, revenueArgs } from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/LineChart/States',
  component: LineChart as ComponentType<LineChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: revenueArgs,
})

/** Nothing to read yet; the axis keeps the space of the chart. */
export const Empty = meta.story({ args: { data: [] } })

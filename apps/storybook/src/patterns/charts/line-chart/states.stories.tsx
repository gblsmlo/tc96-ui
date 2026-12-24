import { LineChart, type LineChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Month, monthsWithGap, revenueArgs } from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/LineChart/States',
  component: LineChart as ComponentType<LineChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: revenueArgs,
})

/** A month without a value breaks the line instead of dropping to zero. */
export const MissingValue = meta.story({ args: { data: monthsWithGap } })

/** Nothing to read yet; the axis keeps the space of the chart. */
export const Empty = meta.story({ args: { data: [] } })

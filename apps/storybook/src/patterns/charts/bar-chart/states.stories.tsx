import { BarChart, type BarChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { isOpenMonth, type Month, revenueArgs } from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/BarChart/States',
  component: BarChart as ComponentType<BarChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: revenueArgs,
})

/** The months not closed yet are faded with a dashed outline. */
export const ProjectedMonths = meta.story({
  args: { isProjected: isOpenMonth },
})

/** Nothing to compare yet; the axis keeps the space of the chart. */
export const Empty = meta.story({ args: { data: [] } })

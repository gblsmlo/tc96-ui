import { BarChart, type BarChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Month, revenueArgs, singleSeries } from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/BarChart/Layouts',
  component: BarChart as ComponentType<BarChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: revenueArgs,
})

/** To compare the total of each month and still see its parts. */
export const Stacked = meta.story({ args: { stacked: true } })

/** For one measure per month; no legend is needed. */
export const OneSeries = meta.story({ args: { series: singleSeries } })

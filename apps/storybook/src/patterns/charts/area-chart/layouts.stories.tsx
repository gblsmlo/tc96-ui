import { AreaChart, type AreaChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Month, revenueArgs, singleSeries } from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/AreaChart/Layouts',
  component: AreaChart as ComponentType<AreaChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: { ...revenueArgs, series: singleSeries },
})

/** To read the total of a month and the part of each channel. */
export const Stacked = meta.story({
  args: { series: revenueArgs.series, stacked: true },
})

/** To show the change of a number the card already writes. */
export const StartsAtTheSmallestValue = meta.story({
  args: { baseline: 'data', height: 160, showValueAxis: false },
})

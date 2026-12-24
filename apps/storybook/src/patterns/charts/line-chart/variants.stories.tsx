import { LineChart, type LineChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import {
  type Month,
  onlineSeries,
  planSeries,
  revenueArgs,
} from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/LineChart/Variants',
  component: LineChart as ComponentType<LineChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: revenueArgs,
})

/** For a plan or a forecast beside what happened. */
export const DashedPlan = meta.story({
  args: { series: [onlineSeries, { ...planSeries, dashed: true }] },
})

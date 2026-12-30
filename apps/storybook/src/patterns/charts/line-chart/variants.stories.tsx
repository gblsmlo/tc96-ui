import { LineChart, type LineChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import {
  formatRevenue,
  formatRevenueAxis,
  type Month,
  monthLabel,
  months,
  onlineSeries,
  storeSeries,
  planSeries,
} from '../fixtures/months'
import { lineChartControls } from './line-chart-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/LineChart/Variants',
  component: LineChart as ComponentType<LineChartProps<Month>>,
  parameters: { controls: lineChartControls, layout: 'padded' },
  tags: ['!autodocs'],
  args: {
    ariaLabel: 'Revenue by month and channel',
    data: months,
    formatAxisValue: formatRevenueAxis,
    formatValue: formatRevenue,
    series: [onlineSeries, storeSeries],
    x: monthLabel,
  },
})

/** For a plan or a forecast beside what happened. */
export const Dashed = meta.story({
  args: { series: [onlineSeries, { ...planSeries, dashed: true }] },
})

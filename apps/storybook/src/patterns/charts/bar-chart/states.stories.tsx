import { BarChart, type BarChartProps } from '@tc96/patterns'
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
} from '../fixtures/months'
import { barChartControls } from './bar-chart-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/BarChart/States',
  component: BarChart as ComponentType<BarChartProps<Month>>,
  parameters: { controls: barChartControls, layout: 'padded' },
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

/** Nothing to compare yet; the axis keeps the space of the chart. */
export const Empty = meta.story({ args: { data: [] } })

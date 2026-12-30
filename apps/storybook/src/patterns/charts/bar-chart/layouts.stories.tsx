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
  title: 'Patterns/Charts/BarChart/Layouts',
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

/** To compare the total of each month and still see its parts. */
export const Stacked = meta.story({ args: { stacked: true } })

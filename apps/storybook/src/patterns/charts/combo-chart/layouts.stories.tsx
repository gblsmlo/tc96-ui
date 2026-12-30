import { ComboChart, type ComboChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import {
  formatRevenue,
  formatRevenueAxis,
  type Month,
  monthLabel,
  months,
  onlineSeries,
  planSeries,
  storeSeries,
} from '../fixtures/months'
import { comboChartControls } from './combo-chart-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/ComboChart/Layouts',
  component: ComboChart as ComponentType<ComboChartProps<Month>>,
  parameters: { controls: comboChartControls, layout: 'padded' },
  tags: ['!autodocs'],
  args: {
    ariaLabel: 'Revenue by month against the plan',
    data: months,
    formatAxisValue: formatRevenueAxis,
    formatValue: formatRevenue,
    series: [
      { ...onlineSeries, mark: 'bar' },
      { ...planSeries, dashed: true, mark: 'line' },
    ],
    x: monthLabel,
  },
})

/** To read the total of the channels against its plan. */
export const Stacked = meta.story({
  args: {
    series: [
      { ...onlineSeries, mark: 'area' },
      { ...storeSeries, mark: 'area' },
      { ...planSeries, dashed: true, mark: 'line' },
    ],
    stacked: true,
  },
})

import { AreaChart, type AreaChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import {
  formatRevenue,
  formatRevenueAxis,
  type Month,
  monthLabel,
  months,
  singleSeries,
} from '../fixtures/months'
import { areaChartControls } from './area-chart-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/AreaChart',
  component: AreaChart as ComponentType<AreaChartProps<Month>>,
  parameters: { controls: areaChartControls, layout: 'padded' },
  tags: ['autodocs'],
  args: {
    ariaLabel: 'Revenue by month and channel',
    data: months,
    formatAxisValue: formatRevenueAxis,
    formatValue: formatRevenue,
    series: singleSeries,
    x: monthLabel,
  },
})

export const Default = meta.story()

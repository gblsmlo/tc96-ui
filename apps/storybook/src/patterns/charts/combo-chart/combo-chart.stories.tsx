import { ComboChart, type ComboChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import {
  type Month,
  onlineSeries,
  planSeries,
  revenueArgs,
} from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/ComboChart',
  component: ComboChart as ComponentType<ComboChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    ...revenueArgs,
    ariaLabel: 'Revenue by month against the plan',
    series: [
      { ...onlineSeries, mark: 'bar' },
      { ...planSeries, dashed: true, mark: 'line' },
    ],
  },
})

export const Default = meta.story()

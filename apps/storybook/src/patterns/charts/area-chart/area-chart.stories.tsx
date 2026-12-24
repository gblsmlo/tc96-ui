import { AreaChart, type AreaChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Month, revenueArgs, singleSeries } from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/AreaChart',
  component: AreaChart as ComponentType<AreaChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { ...revenueArgs, series: singleSeries },
})

export const Default = meta.story()

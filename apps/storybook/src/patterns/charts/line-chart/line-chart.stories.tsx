import { LineChart, type LineChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Month, revenueArgs } from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/LineChart',
  component: LineChart as ComponentType<LineChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: revenueArgs,
})

export const Default = meta.story()

import { BarChart, type BarChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { isOpenMonth, type Month, revenueArgs } from '../fixtures/months'

const meta = preview.meta({
  title: 'Patterns/Charts/BarChart/Variants',
  component: BarChart as ComponentType<BarChartProps<Month>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: revenueArgs,
})

/** For the periods that are a forecast beside the ones that happened. */
export const Projected = meta.story({ args: { isProjected: isOpenMonth } })

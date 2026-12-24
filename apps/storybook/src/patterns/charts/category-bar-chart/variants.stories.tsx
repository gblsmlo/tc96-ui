import {
  CategoryBarChart,
  type CategoryBarChartProps,
  chartColor,
} from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Channel, channelsArgs } from '../fixtures/channels'

const meta = preview.meta({
  title: 'Patterns/Charts/CategoryBarChart/Variants',
  component: CategoryBarChart as ComponentType<CategoryBarChartProps<Channel>>,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: channelsArgs,
})

/** When the same colors name the categories in another chart of the screen. */
export const ColorPerCategory = meta.story({
  args: { color: (_, index) => chartColor(index) },
})

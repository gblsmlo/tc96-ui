import { CategoryBarChart, type CategoryBarChartProps } from '@tc96/patterns'
import type { ComponentType } from 'react'
import preview from '../../../../.storybook/preview'
import { type Channel, channelsArgs } from '../fixtures/channels'

const meta = preview.meta({
  title: 'Patterns/Charts/CategoryBarChart',
  component: CategoryBarChart as ComponentType<CategoryBarChartProps<Channel>>,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: channelsArgs,
})

export const Default = meta.story()

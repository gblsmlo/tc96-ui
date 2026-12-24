import { MetricWidget } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { StatsCanvas, statsArgs } from './stats-fixtures.tsx'

const meta = preview.meta({
  args: statsArgs,
  component: MetricWidget,
  decorators: [StatsCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Stats',
})

export const Default = meta.story()

import { MetricWidget } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { StatsCanvas, statsArgs } from './stats-fixtures.tsx'

const meta = preview.meta({
  args: statsArgs,
  component: MetricWidget,
  decorators: [StatsCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Stats/Sizes',
})

export const Small = meta.story({ args: { size: 'sm' } })

export const DensityCompact = meta.story({ args: { density: 'compact' } })

export const DensityComfortable = meta.story({
  args: { density: 'comfortable' },
})

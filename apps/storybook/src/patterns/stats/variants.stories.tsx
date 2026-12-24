import { MetricWidget } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { StatsCanvas, statsArgs } from './stats-fixtures.tsx'

const meta = preview.meta({
  args: statsArgs,
  component: MetricWidget,
  decorators: [StatsCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Stats/Variants',
})

/** For the one card of a row that has to stand out. */
export const Inverted = meta.story({ args: { tone: 'inverted' } })

/** For a number that should go down, such as a cost: its rise reads as bad. */
export const LowerIsBetter = meta.story({ args: { lowerIsBetter: true } })

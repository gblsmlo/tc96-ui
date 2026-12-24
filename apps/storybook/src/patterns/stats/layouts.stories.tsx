import { MetricWidget } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { StatsCanvas, statsArgs } from './stats-fixtures.tsx'

const meta = preview.meta({
  args: statsArgs,
  component: MetricWidget,
  decorators: [StatsCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Stats/Layouts',
})

/** For a dense row of cards, where the value and the label share one line. */
export const Row = meta.story({ args: { layout: 'row' } })

import { Sparkline } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { sparklineArgs } from './sparkline-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/Sparkline/Variants',
  component: Sparkline,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: sparklineArgs,
})

/** For a wider card, where the area gives the trend more weight. */
export const Filled = meta.story({ args: { filled: true } })

import { Sparkline } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { sparklineArgs } from './sparkline-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/Sparkline/States',
  component: Sparkline,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: sparklineArgs,
})

/** Every value is the same, so the line sits in the middle. */
export const Flat = meta.story({ args: { points: [50, 50, 50, 50] } })

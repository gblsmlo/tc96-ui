import { Sparkline } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { sparklineControls, trend } from './sparkline-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/Sparkline/Variants',
  component: Sparkline,
  parameters: { controls: sparklineControls, layout: 'padded' },
  tags: ['!autodocs'],
  args: { className: 'w-40', points: trend },
})

/** For a wider card, where the area gives the trend more weight. */
export const Filled = meta.story({ args: { filled: true } })

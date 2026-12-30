import { Sparkline } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { sparklineControls, trend } from './sparkline-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/Sparkline',
  component: Sparkline,
  parameters: { controls: sparklineControls, layout: 'padded' },
  tags: ['autodocs'],
  args: { className: 'w-40', points: trend },
})

export const Default = meta.story()

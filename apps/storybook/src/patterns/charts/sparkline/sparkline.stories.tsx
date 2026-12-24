import { Sparkline } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { sparklineArgs } from './sparkline-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/Sparkline',
  component: Sparkline,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: sparklineArgs,
})

export const Default = meta.story()

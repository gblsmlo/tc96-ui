import { Sparkline } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { sparklineArgs } from './sparkline-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/Sparkline/Behaviors',
  component: Sparkline,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  args: sparklineArgs,
})

export const IsSkippedByTab = meta.story({
  render: (args) => (
    <div className="grid gap-2">
      <Sparkline {...args} />
      <button type="button">Next</button>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

import { Command } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  type CommandStoryArgs,
  ComposedCommand,
  commandArgs,
} from './command-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: CommandStoryArgs }>().meta({
  args: { ...commandArgs, onOpenChange: fn(), onRun: fn() },
  component: Command,
  render: (args) => <ComposedCommand {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Command/States',
})

/** The user can reach Billing with the arrow keys, but cannot run it. */
export const DisabledItem = meta.story({
  args: { disabledItem: true },
})

/** The query matches nothing; the user reads the message and changes the query. */
export const NoResult = meta.story({
  args: { query: 'weather' },
})

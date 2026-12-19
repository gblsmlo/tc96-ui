import type { Meta, StoryObj } from '@storybook/react-vite'
import { Command } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  type CommandStoryArgs,
  ComposedCommand,
  commandArgs,
} from './command-fixtures'

const meta = {
  args: { ...commandArgs, onOpenChange: fn(), onRun: fn() },
  component: Command,
  render: (args) => <ComposedCommand {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Command/States',
} satisfies Meta<CommandStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** Billing stays listed and cannot be run. */
export const DisabledItem: Story = {
  args: { disabledItem: true },
}

/** The list already shows only the commands that match the query. */
export const Filtered: Story = {
  args: { query: 'cal' },
}

/** The query matches nothing, so the empty message replaces the list. */
export const Empty: Story = {
  args: { query: 'weather' },
}

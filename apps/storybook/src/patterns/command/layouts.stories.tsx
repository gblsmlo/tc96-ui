import type { Meta, StoryObj } from '@storybook/react-vite'
import { Command } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  type CommandStoryArgs,
  ComposedCommand,
  commandArgs,
  DetachedTriggerCommand,
  ShortcutCommand,
} from './command-fixtures'

const meta = {
  args: { ...commandArgs, onOpenChange: fn(), onRun: fn() },
  component: Command,
  render: (args) => <ComposedCommand {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Command/Layouts',
} satisfies Meta<CommandStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** Lists every command in one sequence, with no group heading. */
export const WithoutGroups: Story = {
  args: { groups: false },
}

/** Drops the rule between groups. */
export const WithoutSeparators: Story = {
  args: { separators: false },
}

/** Leaves the keyboard hint off each command. */
export const WithoutShortcuts: Story = {
  args: { shortcuts: false },
}

/** Places the list directly under the search field, with no panel frame. */
export const WithoutPanel: Story = {
  args: { panel: false },
}

/** Leaves the navigation hints off the bottom of the palette. */
export const WithoutFooter: Story = {
  args: { footer: false },
}

/** Shows the list on the page, with no dialog around it. */
export const Inline: Story = {
  args: { dialog: false },
}

/** Opens the dialog from a trigger that is not a child of the dialog root. */
export const DetachedTrigger: Story = {
  render: () => <DetachedTriggerCommand />,
}

/** Opens and closes the palette with Control or Command and K. */
export const ShortcutOnTrigger: Story = {
  render: () => <ShortcutCommand />,
}

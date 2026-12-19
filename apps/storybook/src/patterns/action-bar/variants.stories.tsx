import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionBar } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { fn } from 'storybook/test'
import {
  ActionBarCanvas,
  type ActionBarStoryArgs,
  actionBarArgs,
  ComposedActionBar,
} from './action-bar-fixtures'

const meta = {
  args: {
    ...actionBarArgs,
    onAction: fn(),
    onClearSelection: fn(),
  },
  component: ActionBar as ComponentType<ActionBarStoryArgs>,
  decorators: [ActionBarCanvas],
  render: (args) => <ComposedActionBar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ActionBar/Variants',
} satisfies Meta<ActionBarStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** For the main action of the selection. */
export const Primary: Story = {
  args: { firstActionVariant: 'primary' },
}

/** For an action that deletes or cannot be undone. */
export const Destructive: Story = {
  args: { firstActionVariant: 'destructive' },
}

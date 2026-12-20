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
    movable: false,
    onAction: fn(),
    onClearSelection: fn(),
  },
  component: ActionBar as ComponentType<ActionBarStoryArgs>,
  decorators: [ActionBarCanvas],
  render: (args) => <ComposedActionBar {...args} />,
  tags: ['autodocs'],
  title: 'Patterns/ActionBar',
} satisfies Meta<ActionBarStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

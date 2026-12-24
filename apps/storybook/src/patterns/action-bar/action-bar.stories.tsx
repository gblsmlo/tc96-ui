import { ActionBar } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { fn } from 'storybook/test'
import {
  ActionBarCanvas,
  type ActionBarStoryArgs,
  actionBarArgs,
  ComposedActionBar,
} from './action-bar-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ActionBarStoryArgs }>().meta({
  args: {
    ...actionBarArgs,
    onAction: fn(),
    onClearSelection: fn(),
  },
  component: ActionBar as ComponentType<ActionBarStoryArgs>,
  decorators: [ActionBarCanvas],
  render: (args) => <ComposedActionBar {...args} />,
  tags: ['autodocs'],
  title: 'Patterns/ActionBar',
})

export const Default = meta.story()

import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionBar } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { fn } from 'storybook/test'
import {
  ActionBarCanvas,
  type ActionBarStoryArgs,
  actionBarArgs,
  actionsWithGroupLabels,
  actionsWithNestedSubmenu,
  actionsWithoutIcons,
  actionsWithoutSubmenu,
  actionsWithShortcuts,
  ComposedActionBar,
  mixedNotice,
  positionKey,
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
  title: 'Patterns/ActionBar/Layouts',
} satisfies Meta<ActionBarStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** Leaves the overflow menu off, so every action stays on the bar. */
export const WithoutSubmenu: Story = {
  args: { actions: actionsWithoutSubmenu },
}

/** Leaves the clear button off when the caller does not pass a handler. */
export const WithoutClearButton: Story = {
  args: { onClearSelection: undefined },
}

/** Leaves the icons off every action. */
export const WithoutIcons: Story = {
  args: { actions: actionsWithoutIcons },
}

/** Places a keyboard hint after each action label. */
export const ShortcutsAfterLabels: Story = {
  args: { actions: actionsWithShortcuts },
}

/** Places a status message above the bar. */
export const NoticeAboveTheBar: Story = {
  args: { notice: mixedNotice },
}

/** Shows the move handle. */
export const MoveHandle: Story = {
  args: { movable: true, storageKey: positionKey },
  beforeEach: () => {
    window.localStorage.removeItem(positionKey)
    return () => window.localStorage.removeItem(positionKey)
  },
}

/** Opens a nested menu to the side of a submenu row. */
export const NestedSubmenu: Story = {
  args: { actions: actionsWithNestedSubmenu },
}

/** Shows group titles only inside the submenu. */
export const GroupLabelsInTheSubmenu: Story = {
  args: { actions: actionsWithGroupLabels },
}

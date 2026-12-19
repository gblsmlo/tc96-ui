import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionBar } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { fn } from 'storybook/test'
import {
  ActionBarCanvas,
  type ActionBarStoryArgs,
  actionBarArgs,
  actionsWithDisabledMore,
  actionsWithDisabledMove,
  actionsWithDisabledSend,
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
  title: 'Patterns/ActionBar/States',
} satisfies Meta<ActionBarStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** The bar is gone; the user sees no selection actions. */
export const Empty: Story = {
  args: { selectedCount: 0, selectedRows: [] },
}

/** The first action stays on the bar and cannot be pressed. */
export const DisabledAction: Story = {
  args: { actions: actionsWithDisabledSend },
}

/** The overflow trigger stays on the bar and cannot open the menu. */
export const DisabledSubmenuTrigger: Story = {
  args: { actions: actionsWithDisabledMore },
}

/** The user opens Mais opções to see the disabled row, which cannot be chosen. */
export const DisabledSubmenuItem: Story = {
  args: { actions: actionsWithDisabledMove },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActivityFeed } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ActivityCanvas,
  activityArgs,
  connectorStateEntries,
  FilterableFeed,
} from './activity-fixtures'

const meta = {
  args: { ...activityArgs, onValueChange: fn() },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  render: (args) => <FilterableFeed locale="pt-BR" {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Activity/States',
} satisfies Meta<typeof ActivityFeed>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = {
  args: { entries: connectorStateEntries },
  tags: ['!test', '!manifest'],
}

/** The user reads that the feed has no activity. */
export const Empty: Story = {
  args: { entries: [] },
}

/** The user waits while the entries arrive; placeholder rows stand in. */
export const Loading: Story = {
  args: { entries: [], loading: true },
}

/** The user can hide and show each day from its heading. */
export const Collapsible: Story = {
  args: { collapsibleGroups: true },
}

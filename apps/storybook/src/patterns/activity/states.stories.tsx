import { ActivityFeed } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ActivityCanvas,
  activityArgs,
  FilterableFeed,
} from './activity-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: { ...activityArgs, onValueChange: fn() },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  render: (args) => <FilterableFeed locale="pt-BR" {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Activity/States',
})

/** The user reads that the feed has no activity. */
export const Empty = meta.story({
  args: { entries: [] },
})

/** The user waits while the entries arrive; placeholder rows stand in. */
export const Loading = meta.story({
  args: { entries: [], loading: true },
})

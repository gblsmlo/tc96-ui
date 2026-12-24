import { ActivityFeed } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ActivityCanvas,
  activityArgs,
  FilterableFeed,
  ThreadFeed,
} from './activity-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: { ...activityArgs, onValueChange: fn() },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  render: (args) => <FilterableFeed locale="pt-BR" {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Activity/Compositions',
})

/** For comments the user answers in place, each answer under its comment. */
export const Thread = meta.story({ render: () => <ThreadFeed /> })

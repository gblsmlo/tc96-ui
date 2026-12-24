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
  title: 'Patterns/Activity/Variants',
})

/** For a feed on a panel of its own, apart from the page. */
export const Card = meta.story({
  args: { variant: 'card' },
})

/** For comments that must stand out from the other entries. */
export const CommentCard = meta.story({
  args: { commentVariant: 'card' },
})

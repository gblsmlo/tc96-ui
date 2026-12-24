import {
  Activity,
  ActivityComment,
  ActivityComposer,
  ActivityComposerQuote,
  ActivityConnectorStatus,
  ActivityFeed,
  ActivityFilter,
  ActivityGroup,
  ActivityHeader,
  ActivityItem,
  ActivityReplies,
  ActivitySentence,
  ActivityTime,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ActivityCanvas,
  activityArgs,
  commentComposer,
  FilterableFeed,
} from './activity-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: { ...activityArgs, composer: commentComposer, onValueChange: fn() },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  render: (args) => <FilterableFeed locale="pt-BR" {...args} />,
  subcomponents: {
    Activity,
    ActivityComment,
    ActivityComposer,
    ActivityComposerQuote,
    ActivityConnectorStatus,
    ActivityFilter,
    ActivityGroup,
    ActivityHeader,
    ActivityItem,
    ActivityReplies,
    ActivitySentence,
    ActivityTime,
  },
  tags: ['autodocs'],
  title: 'Patterns/Activity',
})

export const Default = meta.story()

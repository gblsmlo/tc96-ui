import { ActivityFeed } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ActivityCanvas,
  activityControls,
  brands,
  entries,
  now,
  people,
  schema,
  timeZone,
} from './activity-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: {
    brands,
    entries,
    locale: 'pt-BR',
    now,
    onValueChange: fn(),
    people,
    schema,
    timeZone,
  },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  parameters: { controls: activityControls },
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

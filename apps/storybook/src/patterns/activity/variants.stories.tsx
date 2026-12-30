import { ActivityFeed, defaultActivityValue } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  ActivityCanvas,
  activityControls,
  brands,
  entries,
  filterEntries,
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
  parameters: {
    controls: activityControls,
  },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(() => defaultActivityValue(args.schema))
    return (
      <ActivityFeed
        {...args}
        entries={filterEntries(args.entries, value)}
        onValueChange={(next) => {
          setValue(next)
          onValueChange?.(next)
        }}
        value={value}
      />
    )
  },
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

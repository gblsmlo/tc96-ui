import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActivityFeed } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ActivityCanvas,
  activityArgs,
  entries,
  FilterableFeed,
  titled,
  WideActivityCanvas,
} from './activity-fixtures'

const meta = {
  args: { ...activityArgs, onValueChange: fn() },
  component: ActivityFeed,
  decorators: [ActivityCanvas],
  render: (args) => <FilterableFeed locale="pt-BR" {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Activity/Variants',
} satisfies Meta<typeof ActivityFeed>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = {
  decorators: [WideActivityCanvas],
  render: () => (
    <div className="grid grid-cols-2 items-start gap-10">
      <FilterableFeed
        locale="pt-BR"
        entries={entries.slice(0, 5)}
        schema={titled('Atividade plain')}
        variant="plain"
      />
      <FilterableFeed
        locale="pt-BR"
        entries={entries.slice(0, 5)}
        schema={titled('Atividade card')}
        variant="card"
      />
    </div>
  ),
  tags: ['!test', '!manifest'],
}

/** When the feed sits on a muted panel of its own. */
export const Card: Story = {
  args: { variant: 'card' },
}

/** When a comment by a person is a card with its own header. */
export const CardComment: Story = {
  args: { commentVariant: 'card' },
}

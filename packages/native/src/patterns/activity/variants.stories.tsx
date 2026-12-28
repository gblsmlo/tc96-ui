import type { Meta, StoryObj } from '@storybook/react-native'
import { Feed } from './activity-fixtures'

const meta = {
  title: 'Patterns/Activity/Variants',
  component: Feed,
} satisfies Meta<typeof Feed>

export default meta

type Story = StoryObj<typeof meta>

/** When the comments lead the feed: the author and the time go inside the frame. */
export const CardComments: Story = { args: { variant: 'card' } }

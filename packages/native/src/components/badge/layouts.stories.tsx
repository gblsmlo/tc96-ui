import type { Meta, StoryObj } from '@storybook/react-native'
import { Badge } from './badge'
import { badgeArgs } from './badge-fixtures'

const meta = {
  title: 'Primitives/Badge/Layouts',
  component: Badge,
  args: badgeArgs,
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

/** For a count: the badge becomes a circle. */
export const Round: Story = {
  args: { children: '7', className: 'rounded-full' },
}

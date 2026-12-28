import type { Meta, StoryObj } from '@storybook/react-native'
import { Badge } from './badge'
import { badgeArgs } from './badge-fixtures'

const meta = {
  title: 'Primitives/Badge/Sizes',
  component: Badge,
  args: badgeArgs,
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

export const Large: Story = { args: { size: 'large' } }

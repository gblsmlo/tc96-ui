import type { Meta, StoryObj } from '@storybook/react-native'
import { StatusBadge } from './status-badge'
import { statusBadgeArgs } from './status-badge-fixtures'

const meta = {
  title: 'Patterns/StatusBadge',
  component: StatusBadge,
  args: statusBadgeArgs,
} satisfies Meta<typeof StatusBadge>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

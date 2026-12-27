import type { Meta, StoryObj } from '@storybook/react-native'
import { Text } from '../../components/text'
import { StatusBadge } from './status-badge'
import { statusBadgeArgs } from './status-badge-fixtures'

const meta = {
  title: 'Patterns/StatusBadge/Layouts',
  component: StatusBadge,
  args: statusBadgeArgs,
} satisfies Meta<typeof StatusBadge>

export default meta

type Story = StoryObj<typeof meta>

/** When a sign helps to tell statuses apart in a long list. */
export const WithIcon: Story = {
  args: {
    children: 'Running',
    icon: (
      <Text foreground="inherit" size="xs">
        ▶
      </Text>
    ),
    status: 'run',
  },
}

import type { Meta, StoryObj } from '@storybook/react-native'
import { StatusBadge } from './status-badge'
import { statusBadgeArgs } from './status-badge-fixtures'

const meta = {
  title: 'Patterns/StatusBadge/States',
  component: StatusBadge,
  args: statusBadgeArgs,
} satisfies Meta<typeof StatusBadge>

export default meta

type Story = StoryObj<typeof meta>

/** The work is planned and has not started. */
export const Plan: Story = { args: { children: 'Planned', status: 'plan' } }

/** The work is going on. */
export const Run: Story = { args: { children: 'Running', status: 'run' } }

/** The work finished well. */
export const Success: Story = { args: { children: 'Done', status: 'success' } }

/** The work needs attention soon. */
export const Warning: Story = { args: { children: 'Late', status: 'warning' } }

/** The work failed. */
export const ErrorStatus: Story = {
  args: { children: 'Failed', status: 'error' },
}

import type { Meta, StoryObj } from '@storybook/react-native'
import { Badge } from './badge'
import { BadgeVariantRow, badgeArgs } from './badge-fixtures'

const meta = {
  title: 'Primitives/Badge/Variants',
  component: Badge,
  args: badgeArgs,
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = { render: () => <BadgeVariantRow /> }

/** For a label that sits beside a primary badge and should weigh less. */
export const Secondary: Story = { args: { variant: 'secondary' } }

/** For a quiet label on a busy surface. */
export const Outline: Story = { args: { variant: 'outline' } }

/** For a label that warns of something deleted or blocked. */
export const Destructive: Story = { args: { variant: 'destructive' } }

/** For a status that failed. */
export const ErrorVariant: Story = { args: { variant: 'error' } }

/** For a neutral status. */
export const Info: Story = { args: { variant: 'info' } }

/** For a status that finished well. */
export const Success: Story = { args: { variant: 'success' } }

/** For a status that needs attention soon. */
export const Warning: Story = { args: { variant: 'warning' } }

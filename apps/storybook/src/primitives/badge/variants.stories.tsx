import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@tc96/primitives/badge'
import { badgeArgs } from './badge-fixtures.tsx'

const meta = {
  title: 'Primitives/Badge/Variants',
  component: Badge,
  tags: ['!autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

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

/** For a count: the badge becomes a circle. */
export const Round: Story = {
  args: { children: '7', className: 'rounded-full' },
}

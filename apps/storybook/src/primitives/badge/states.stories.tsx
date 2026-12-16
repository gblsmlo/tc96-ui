import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@tc96/primitives/badge'
import { badgeArgs } from './badge-fixtures.tsx'

const meta = {
  title: 'Primitives/Badge/States',
  component: Badge,
  tags: ['!autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

/** A badge rendered as a button that is not available: the user cannot focus or press it. */
export const Disabled: Story = {
  render: (args) => (
    <Badge {...args} render={<button disabled type="button" />} />
  ),
}

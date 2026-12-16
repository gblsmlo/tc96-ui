import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@tc96/primitives/badge'
import { badgeArgs } from './badge-fixtures.tsx'

const meta = {
  title: 'Primitives/Badge/Sizes',
  component: Badge,
  tags: ['!autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

export const Large: Story = { args: { size: 'large' } }

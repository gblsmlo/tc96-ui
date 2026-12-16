import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@tc96/primitives/badge'
import { badgeArgs, LabelWithIcon } from './badge-fixtures.tsx'

const meta = {
  title: 'Primitives/Badge/Layouts',
  component: Badge,
  tags: ['!autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

/** When an icon makes the status quicker to scan. */
export const IconBeforeLabel: Story = { args: { children: <LabelWithIcon /> } }

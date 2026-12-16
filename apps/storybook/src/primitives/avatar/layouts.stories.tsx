import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from '@tc96/primitives/avatar'
import { avatarArgs, initialsOnly } from './avatar-fixtures.tsx'

const meta = {
  title: 'Primitives/Avatar/Layouts',
  component: Avatar,
  tags: ['!autodocs'],
  args: { ...avatarArgs },
  argTypes: { children: { control: false }, render: { control: false } },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

/** When the person has no photo: the initials fill the circle. */
export const WithoutImage: Story = { args: { children: initialsOnly } }

import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { avatarArgs } from './avatar-fixtures.tsx'

const meta = {
  title: 'Primitives/Avatar',
  component: Avatar,
  subcomponents: { AvatarFallback, AvatarImage },
  tags: ['autodocs'],
  args: { ...avatarArgs },
  argTypes: { children: { control: false }, render: { control: false } },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

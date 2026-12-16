import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from '@tc96/primitives/avatar'
import { avatarArgs, avatarSizeClasses } from './avatar-fixtures.tsx'

const meta = {
  title: 'Primitives/Avatar/Sizes',
  component: Avatar,
  tags: ['!autodocs'],
  args: avatarArgs,
  argTypes: { children: { control: false }, render: { control: false } },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const Size16: Story = { args: { className: avatarSizeClasses['16px'] } }

export const Size24: Story = { args: { className: avatarSizeClasses['24px'] } }

export const Size40: Story = { args: { className: avatarSizeClasses['40px'] } }

export const Size48: Story = { args: { className: avatarSizeClasses['48px'] } }

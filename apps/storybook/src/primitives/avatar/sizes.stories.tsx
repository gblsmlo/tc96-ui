import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from '@tc96/primitives/avatar'
import { avatarArgs, avatarSizes } from './avatar-fixtures.tsx'

const meta = {
  title: 'Primitives/Avatar/Sizes',
  component: Avatar,
  tags: ['!autodocs'],
  args: { ...avatarArgs },
  argTypes: { children: { control: false }, render: { control: false } },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

const [size16, size24, size40, size48] = avatarSizes

export const Size16: Story = { args: { className: size16.className } }

export const Size24: Story = { args: { className: size24.className } }

export const Size40: Story = { args: { className: size40.className } }

export const Size48: Story = { args: { className: size48.className } }

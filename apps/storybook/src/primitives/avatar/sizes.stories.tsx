import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from '@tc96/primitives/avatar'
import { avatarArgs } from './avatar-fixtures.tsx'

const meta = {
  title: 'Primitives/Avatar/Sizes',
  component: Avatar,
  tags: ['!autodocs'],
  args: { ...avatarArgs },
  argTypes: { children: { control: false }, render: { control: false } },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const Sm: Story = { args: { size: 'sm' } }

export const Default: Story = { args: { size: 'default' } }

export const Lg: Story = { args: { size: 'lg' } }

export const Xl: Story = { args: { size: 'xl' } }

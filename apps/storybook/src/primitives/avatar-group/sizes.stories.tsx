import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarGroup } from '@tc96/primitives/avatar'
import { avatarGroupArgs } from './avatar-group-fixtures.tsx'

const meta = {
  title: 'Primitives/AvatarGroup/Sizes',
  component: AvatarGroup,
  tags: ['!autodocs'],
  args: { ...avatarGroupArgs },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof AvatarGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Sm: Story = { args: { size: 'sm' } }

export const Default: Story = { args: { size: 'default' } }

export const Lg: Story = { args: { size: 'lg' } }

export const Xl: Story = { args: { size: 'xl' } }

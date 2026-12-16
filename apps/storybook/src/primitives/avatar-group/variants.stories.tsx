import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarGroup } from '@tc96/primitives/avatar'
import { avatarGroupArgs } from './avatar-group-fixtures.tsx'

const meta = {
  title: 'Primitives/AvatarGroup/Variants',
  component: AvatarGroup,
  tags: ['!autodocs'],
  args: { ...avatarGroupArgs },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof AvatarGroup>

export default meta

type Story = StoryObj<typeof meta>

/** When the last person matters most, such as the newest to join. */
export const LastOnTop: Story = { args: { topmost: 'last' } }

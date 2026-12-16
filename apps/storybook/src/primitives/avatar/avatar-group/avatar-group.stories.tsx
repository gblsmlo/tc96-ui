import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarGroup, AvatarGroupCount } from '@tc96/primitives/avatar'
import { avatarGroupArgs } from '../avatar-fixtures.tsx'

const meta = {
  title: 'Primitives/Avatar/AvatarGroup',
  component: AvatarGroup,
  subcomponents: { AvatarGroupCount },
  args: avatarGroupArgs,
  argTypes: { children: { control: false } },
} satisfies Meta<typeof AvatarGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

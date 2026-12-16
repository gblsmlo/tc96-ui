import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarGroup } from '@tc96/primitives/avatar'
import { avatarGroupArgs } from '../avatar-fixtures.tsx'

const meta = {
  title: 'Primitives/Avatar/AvatarGroup/Variants',
  component: AvatarGroup,
  tags: ['!autodocs'],
  args: avatarGroupArgs,
  argTypes: { children: { control: false } },
} satisfies Meta<typeof AvatarGroup>

export default meta

type Story = StoryObj<typeof meta>

export const LastOnTop: Story = {
  args: { topmost: 'last' },
  parameters: {
    docs: {
      description: {
        story:
          'The last avatar stays whole and each earlier one is cut under its neighbor. Choose it when the row reads from right to left or the newest person comes last.',
      },
    },
  },
}

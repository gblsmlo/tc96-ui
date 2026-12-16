import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarGroup } from '@tc96/primitives/avatar'
import { avatarGroupArgs, GroupAvatars } from './avatar-group-fixtures.tsx'

const meta = {
  title: 'Primitives/AvatarGroup/Layouts',
  component: AvatarGroup,
  tags: ['!autodocs'],
  args: { ...avatarGroupArgs },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof AvatarGroup>

export default meta

type Story = StoryObj<typeof meta>

/** When more people take part than the row shows. */
export const WithCount: Story = {
  args: {
    'aria-label': 'Ana Souza, Bruno Lima, Carla Mendes and 3 more',
    children: <GroupAvatars count />,
  },
}

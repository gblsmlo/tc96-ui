import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarGroup } from '@tc96/primitives/avatar'
import { avatarGroupWithCountArgs } from '../avatar-fixtures.tsx'

const meta = {
  title: 'Primitives/Avatar/AvatarGroup/Layouts',
  component: AvatarGroup,
  tags: ['!autodocs'],
  argTypes: { children: { control: false } },
} satisfies Meta<typeof AvatarGroup>

export default meta

type Story = StoryObj<typeof meta>

export const CountAtTheEnd: Story = {
  args: avatarGroupWithCountArgs,
  parameters: {
    docs: {
      description: {
        story:
          'The +N circle closes the row, after the last avatar. Choose it when more people belong to the group than the row shows.',
      },
    },
  },
}

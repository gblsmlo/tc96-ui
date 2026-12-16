import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarGroup } from '@tc96/primitives/avatar'
import { expect } from 'storybook/test'
import { avatarGroupArgs, GroupAvatars } from './avatar-group-fixtures.tsx'

const meta = {
  title: 'Primitives/AvatarGroup/Behaviors',
  component: AvatarGroup,
  tags: ['!autodocs'],
  args: { ...avatarGroupArgs },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof AvatarGroup>

export default meta

type Story = StoryObj<typeof meta>

export const EachAvatarOverlapsThePreviousByThirtyPercent: Story = {
  play: async ({ canvas }) => {
    const group = canvas.getByRole('group', {
      name: avatarGroupArgs['aria-label'],
    })
    const [first, second, third] = [...group.children].map((avatar) =>
      avatar.getBoundingClientRect(),
    )
    await expect((first?.right ?? 0) - (second?.left ?? 0)).toBeCloseTo(9.6, 1)
    await expect((second?.right ?? 0) - (third?.left ?? 0)).toBeCloseTo(9.6, 1)
  },
}

export const CountMatchesTheAvatarSize: Story = {
  args: {
    'aria-label': 'Ana Souza, Bruno Lima, Carla Mendes and 3 more',
    children: <GroupAvatars count />,
  },
  play: async ({ canvas }) => {
    const group = canvas.getByRole('group', {
      name: 'Ana Souza, Bruno Lima, Carla Mendes and 3 more',
    })
    const avatars = [...group.children]
    const count = avatars.at(-1)?.getBoundingClientRect()
    const first = avatars[0]?.getBoundingClientRect()
    await expect(count?.height).toBe(first?.height)
    await expect(count?.width).toBe(first?.width)
  },
}

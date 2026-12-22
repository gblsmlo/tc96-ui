import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from '@tc96/primitives/avatar'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ana, bruno, carla } from '../avatar/avatar-fixtures.tsx'
import { avatarGroupArgs, GroupAvatars } from './avatar-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/AvatarGroup/Behaviors',
  component: AvatarGroup,
  tags: ['!autodocs'],
  args: { ...avatarGroupArgs },
  argTypes: { children: { control: false } },
})

export const EachAvatarOverlapsThePreviousByThirtyPercent = meta.story({
  play: async ({ canvas }) => {
    const [first, second, third] = canvas
      .getAllByTestId('avatar')
      .map((avatar) => avatar.getBoundingClientRect())
    const overlap = (first?.width ?? 0) * 0.3
    await expect((first?.right ?? 0) - (second?.left ?? 0)).toBeCloseTo(
      overlap,
      1,
    )
    await expect((second?.right ?? 0) - (third?.left ?? 0)).toBeCloseTo(
      overlap,
      1,
    )
  },
})

export const CountMatchesTheAvatarSize = meta.story({
  args: {
    'aria-label': 'Ana Souza, Bruno Lima, Carla Mendes and 3 more',
    children: <GroupAvatars count />,
  },
  play: async ({ canvas }) => {
    const avatars = canvas.getAllByTestId('avatar')
    const count = avatars.at(-1)?.getBoundingClientRect()
    const first = avatars[0]?.getBoundingClientRect()
    await expect(count?.height).toBe(first?.height)
    await expect(count?.width).toBe(first?.width)
  },
})

export const SizeReachesEveryAvatarWithoutItsOwn = meta.story({
  args: {
    'aria-label': 'Ana Souza, Bruno Lima, Carla Mendes and 3 more',
    children: (
      <>
        <Avatar aria-hidden="true" data-testid="avatar">
          <AvatarFallback>{ana.initials}</AvatarFallback>
        </Avatar>
        <Avatar aria-hidden="true" data-testid="avatar" size="default">
          <AvatarFallback>{bruno.initials}</AvatarFallback>
        </Avatar>
        <Avatar aria-hidden="true" data-testid="avatar">
          <AvatarFallback>{carla.initials}</AvatarFallback>
        </Avatar>
        <AvatarGroupCount aria-hidden="true" data-testid="avatar">
          +3
        </AvatarGroupCount>
      </>
    ),
    size: 'sm',
  },
  play: async ({ canvas }) => {
    const sizes = canvas.getAllByTestId('avatar').map((avatar) => {
      const { height, width } = avatar.getBoundingClientRect()
      return [width, height]
    })
    await expect(sizes).toEqual([
      [24, 24],
      [32, 32],
      [24, 24],
      [24, 24],
    ])
  },
})

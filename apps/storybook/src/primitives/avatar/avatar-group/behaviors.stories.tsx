import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarGroup } from '@tc96/primitives/avatar'
import { expect } from 'storybook/test'
import {
  avatarGroupArgs,
  avatarGroupWithCountArgs,
} from '../avatar-fixtures.tsx'

const meta = {
  title: 'Primitives/Avatar/AvatarGroup/Behaviors',
  component: AvatarGroup,
  tags: ['!autodocs'],
  args: avatarGroupArgs,
  argTypes: { children: { control: false } },
} satisfies Meta<typeof AvatarGroup>

export default meta

type Story = StoryObj<typeof meta>

export const OverlapsNeighboringAvatars: Story = {
  play: async ({ canvas }) => {
    const [first, second, third] = (await canvas.findAllByRole('img')).map(
      (image) => image.getBoundingClientRect(),
    )
    await expect((first?.right ?? 0) - (second?.left ?? 0)).toBeCloseTo(9.6, 1)
    await expect((second?.right ?? 0) - (third?.left ?? 0)).toBeCloseTo(9.6, 1)
  },
}

export const ShowsTheCountAtTheSizeOfTheAvatars: Story = {
  args: avatarGroupWithCountArgs,
  play: async ({ canvas }) => {
    const [first] = await canvas.findAllByRole('img')
    const count = canvas.getByText('+3')
    await expect(count).toBeVisible()
    await expect(count.getBoundingClientRect().width).toBe(
      first?.getBoundingClientRect().width,
    )
    await expect(count.getBoundingClientRect().height).toBe(
      first?.getBoundingClientRect().height,
    )
  },
}

import { IconFrame, iconFrameSizes } from '@tc96/primitives/icon-frame'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  IconFrameSizeRow,
  iconFrameArgs,
  largerIcon,
  namedIcon,
} from './icon-frame-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/IconFrame/Behaviors',
  component: IconFrame,
  tags: ['!autodocs'],
  args: iconFrameArgs,
  argTypes: { children: { control: false } },
})

export const HidesItsIconFromAssistiveTechnology = meta.story({
  args: { children: namedIcon },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('img', { hidden: true, name: 'Bitcoin' }),
    ).toBeVisible()
    await expect(canvas.queryByRole('img')).toBeNull()
  },
})

export const GrowsWithItsIconAtEachSize = meta.story({
  render: (args) => <IconFrameSizeRow {...args} />,
  play: async ({ canvas }) => {
    const frames = iconFrameSizes.map((size) => canvas.getByTestId(size))
    const sides = frames.map((frame) => frame.getBoundingClientRect().height)
    const icons = frames.map(
      (frame) => frame.querySelector('svg')?.getBoundingClientRect().width ?? 0,
    )
    await expect(sides).toEqual([...new Set(sides)].sort((a, b) => a - b))
    await expect(icons).toEqual([...new Set(icons)].sort((a, b) => a - b))
  },
})

export const LetsTheIconKeepItsOwnSize = meta.story({
  args: { children: largerIcon, size: 'sm' },
  play: async ({ canvas }) => {
    const icon = canvas.getByRole('img', { hidden: true, name: 'Diamond' })
    await expect(icon.getBoundingClientRect().width).toBe(20)
  },
})

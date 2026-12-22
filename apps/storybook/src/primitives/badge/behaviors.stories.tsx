import { Badge } from '@tc96/primitives/badge'
import type { ComponentProps } from 'react'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  BadgeSizeRow,
  badgeArgs,
  badgeLabel,
  badgeSizeRows,
  DisabledBadgeBeforeButton,
} from './badge-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Badge/Behaviors',
  component: Badge,
  tags: ['!autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
})

const linkArgs = {
  render: (props: ComponentProps<'a'>) => <a {...props} href="#badge" />,
}

export const HeightFollowsTheSize = meta.story({
  render: () => <BadgeSizeRow />,
  play: async ({ canvas }) => {
    const heights = badgeSizeRows.map(
      ({ size }) => canvas.getByTestId(size).getBoundingClientRect().height,
    )
    await expect(heights).toEqual(badgeSizeRows.map(({ height }) => height))
  },
})

export const IconFollowsTheSize = meta.story({
  render: () => <BadgeSizeRow icon />,
  play: async ({ canvas }) => {
    const boxes = badgeSizeRows.map(({ size }) => {
      const { height, width } = canvas
        .getByTestId(`${size}-icon`)
        .getBoundingClientRect()
      return [width, height]
    })
    await expect(boxes).toEqual(badgeSizeRows.map(({ icon }) => [icon, icon]))
  },
})

export const RoundCountIsACircle = meta.story({
  args: { children: '7', className: 'rounded-full' },
  play: async ({ canvas }) => {
    const { height, width } = canvas.getByText('7').getBoundingClientRect()
    await expect(width).toBeCloseTo(height, 0)
  },
})

export const RendersALinkWhenGivenOne = meta.story({
  args: linkArgs,
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: badgeLabel })
    await userEvent.tab()
    await expect(link).toHaveFocus()
  },
})

export const ShowsFocusRingFromKeyboard = meta.story({
  args: linkArgs,
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: badgeLabel })
    await userEvent.tab()
    await expect(link).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(link).boxShadow).not.toBe('none'),
    )
  },
})

export const ShowsPointerCursorOnALink = meta.story({
  args: linkArgs,
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: badgeLabel })
    await expect(getComputedStyle(link).cursor).toBe('pointer')
  },
})

export const RenderedAsButtonCallsOnClick = meta.story({
  args: { onClick: fn(), render: <button type="button" /> },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: badgeLabel }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const DisabledIsSkippedByTab = meta.story({
  render: () => <DisabledBadgeBeforeButton />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

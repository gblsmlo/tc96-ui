import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@tc96/primitives/badge'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import {
  BadgeSizeRow,
  badgeArgs,
  badgeLabel,
  DisabledBadgeBeforeButton,
} from './badge-fixtures.tsx'

const meta = {
  title: 'Primitives/Badge/Behaviors',
  component: Badge,
  tags: ['!autodocs'],
  args: { ...badgeArgs },
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

const pixelBoxes = (canvasElement: HTMLElement, selector: string) =>
  [...canvasElement.querySelectorAll<HTMLElement>('[data-pixels]')].map(
    (badge) => {
      const target =
        selector === 'svg' ? (badge.querySelector('svg') as Element) : badge
      return {
        box: target.getBoundingClientRect(),
        pixels: Number(badge.dataset.pixels),
      }
    },
  )

export const HeightFollowsTheSize: Story = {
  render: () => <BadgeSizeRow />,
  play: async ({ canvasElement }) => {
    const boxes = pixelBoxes(canvasElement, 'badge')
    await expect(boxes).toHaveLength(2)
    for (const { box, pixels } of boxes) await expect(box.height).toBe(pixels)
  },
}

export const IconFollowsTheSize: Story = {
  render: () => <BadgeSizeRow icon />,
  play: async ({ canvasElement }) => {
    const boxes = pixelBoxes(canvasElement, 'svg')
    await expect(boxes).toHaveLength(2)
    for (const { box, pixels } of boxes) {
      await expect(box.height).toBe(pixels)
      await expect(box.width).toBe(pixels)
    }
  },
}

export const RoundCountIsACircle: Story = {
  args: { children: '7', className: 'rounded-full' },
  play: async ({ canvas }) => {
    const { height, width } = canvas.getByText('7').getBoundingClientRect()
    await expect(width).toBeCloseTo(height, 0)
  },
}

export const AsLink: Story = {
  args: { render: (props) => <a {...props} href="#badge" /> },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: badgeLabel })
    await expect(link).toHaveAttribute('data-slot', 'badge')
    await expect(getComputedStyle(link).cursor).toBe('pointer')
    await userEvent.tab()
    await expect(link).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(link).boxShadow).not.toBe('none'),
    )
  },
}

export const RenderedAsButtonCallsOnClick: Story = {
  args: { onClick: fn(), render: <button type="button" /> },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: badgeLabel }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const DisabledIsSkippedByTab: Story = {
  render: () => <DisabledBadgeBeforeButton />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
}

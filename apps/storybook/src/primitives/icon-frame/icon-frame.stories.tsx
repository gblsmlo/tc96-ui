import { CurrencyBtcIcon, DiamondIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  IconFrame,
  iconFrameShapes,
  iconFrameSizes,
  iconFrameVariantNames,
} from '@tc96/primitives/icon-frame'
import { expect, within } from 'storybook/test'

const meta = {
  args: {
    children: <CurrencyBtcIcon aria-hidden="true" />,
    color: '#f7931a',
  },
  argTypes: { children: { control: false } },
  component: IconFrame,
  parameters: { layout: 'centered' },
  title: 'Primitives/IconFrame',
} satisfies Meta<typeof IconFrame>

export default meta

type Story = StoryObj<typeof meta>

const framesIn = (canvasElement: HTMLElement, testId: string) =>
  [
    ...within(canvasElement)
      .getByTestId(testId)
      .querySelectorAll('[data-slot="icon-frame"]'),
  ] as HTMLElement[]

const frameIn = (canvasElement: HTMLElement) => {
  const frame = canvasElement.querySelector('[data-slot="icon-frame"]')
  if (!(frame instanceof HTMLElement))
    throw new Error('The icon frame did not render.')
  return frame
}

const frameSizes = {
  default: [36, 18],
  lg: [44, 20],
  sm: [32, 16],
  xl: [56, 24],
  xs: [24, 16],
} as const

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const frame = frameIn(canvasElement)
    await expect(frame.tagName).toBe('SPAN')
    await expect(frame).toHaveAttribute('aria-hidden', 'true')
    await expect(frame).toHaveAttribute('data-size', 'default')
    await expect(frame).toHaveAttribute('data-shape', 'circle')
    await expect(frame).toHaveAttribute('data-variant', 'color')
    await expect(frame).toHaveStyle({ color: '#f7931a' })
    await expect(getComputedStyle(frame).backgroundColor).not.toBe(
      'rgba(0, 0, 0, 0)',
    )
  },
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-end gap-4" data-testid="sizes">
      {iconFrameSizes.map((size) => (
        <IconFrame {...args} key={size} size={size} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const frames = framesIn(canvasElement, 'sizes')
    await expect(frames).toHaveLength(iconFrameSizes.length)
    for (const [index, size] of iconFrameSizes.entries()) {
      const frame = frames[index]
      const [box, icon] = frameSizes[size]
      await expect(frame).toHaveAttribute('data-size', size)
      await expect(frame?.getBoundingClientRect().width).toBe(box)
      await expect(frame?.getBoundingClientRect().height).toBe(box)
      await expect(
        frame?.querySelector('svg')?.getBoundingClientRect().width,
      ).toBe(icon)
    }
  },
}

export const Shapes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4" data-testid="shapes">
      {iconFrameShapes.map((shape) => (
        <IconFrame {...args} key={shape} shape={shape} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const frames = framesIn(canvasElement, 'shapes')
    await expect(frames[0]).toHaveAttribute('data-shape', 'circle')
    await expect(frames[0]).toHaveClass('rounded-full')
    await expect(frames[1]).toHaveAttribute('data-shape', 'rounded')
    await expect(frames[1]).toHaveClass('rounded-lg')
  },
}

export const Variants: Story = {
  render: (args) => (
    <div className="flex items-center gap-4" data-testid="variants">
      {iconFrameVariantNames.map((variant) => (
        <IconFrame {...args} key={variant} variant={variant} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const frames = framesIn(canvasElement, 'variants')
    await expect(frames[0]).toHaveAttribute('data-variant', 'color')
    await expect(frames[1]).toHaveAttribute('data-variant', 'plain')
  },
}

export const Plain: Story = {
  args: { variant: 'plain' },
  play: async ({ canvasElement }) => {
    const frame = frameIn(canvasElement)
    await expect(frame).toHaveAttribute('data-variant', 'plain')
    await expect(frame).toHaveStyle({ color: '#f7931a' })
    await expect(getComputedStyle(frame).backgroundColor).toBe(
      'rgba(0, 0, 0, 0)',
    )
  },
}

export const WithoutColor: Story = {
  args: { color: undefined },
  play: async ({ canvasElement }) => {
    const frame = frameIn(canvasElement)
    await expect(frame).toHaveClass('bg-muted', 'text-foreground')
    await expect(frame.style.backgroundColor).toBe('')
    await expect(frame.style.color).toBe('')
  },
}

export const AsDiv: Story = {
  args: { render: <div />, variant: 'plain' },
  render: (args) => (
    <div data-testid="frames">
      <IconFrame {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [frame] = framesIn(canvasElement, 'frames')
    await expect(frame?.tagName).toBe('DIV')
    await expect(frame).toHaveAttribute('aria-hidden', 'true')
    await expect(frame).toHaveAttribute('data-variant', 'plain')
  },
}

export const ExplicitIconSize: Story = {
  args: {
    children: <DiamondIcon aria-hidden="true" className="size-5" />,
    size: 'xs',
  },
  play: async ({ canvasElement }) => {
    const icon = frameIn(canvasElement).querySelector('svg')
    await expect(icon?.getBoundingClientRect().width).toBe(20)
  },
}

export const ClassNameWins: Story = {
  args: { className: 'rounded-sm', shape: 'circle' },
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const frame = frameIn(canvasElement)
    await expect(frame).toHaveClass('rounded-sm')
    await expect(frame).not.toHaveClass('rounded-full')
  },
}

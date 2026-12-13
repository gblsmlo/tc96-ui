import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from '@tc96/primitives/skeleton'
import { expect } from 'storybook/test'

const meta = {
  args: { className: 'h-4 w-48' },
  component: Skeleton,
  parameters: { layout: 'centered' },
  title: 'Primitives/Skeleton',
} satisfies Meta<typeof Skeleton>

export default meta

type Story = StoryObj<typeof meta>

const skeletonsIn = (canvasElement: HTMLElement) =>
  Array.from(
    canvasElement.querySelectorAll<HTMLElement>('[data-slot="skeleton"]'),
  )

const skeletonIn = (canvasElement: HTMLElement) => {
  const [skeleton] = skeletonsIn(canvasElement)
  if (!skeleton) throw new Error('The skeleton did not render.')
  return skeleton
}

const resolvedColor = (
  host: HTMLElement,
  property: 'backgroundColor' | 'color',
  value: string,
) => {
  const probe = document.createElement('span')
  probe.style[property] = value
  host.append(probe)
  const color = getComputedStyle(probe)[property]
  probe.remove()
  return color
}

const corners = (element: HTMLElement) => {
  const style = getComputedStyle(element)
  return {
    bottomLeft: style.borderBottomLeftRadius,
    bottomRight: style.borderBottomRightRadius,
    topLeft: style.borderTopLeftRadius,
    topRight: style.borderTopRightRadius,
  }
}

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const skeleton = skeletonIn(canvasElement)
    await expect(skeleton.tagName).toBe('DIV')
    await expect(skeleton).not.toHaveAttribute('role')
    await expect(skeleton).not.toHaveAttribute('aria-label')
    await expect(skeleton.childNodes).toHaveLength(0)
    await expect(corners(skeleton)).toEqual({
      bottomLeft: '6px',
      bottomRight: '6px',
      topLeft: '6px',
      topRight: '6px',
    })
    await expect(getComputedStyle(skeleton).backgroundColor).toBe(
      resolvedColor(canvasElement, 'backgroundColor', 'var(--color-muted)'),
    )
  },
}

export const Circle: Story = {
  args: { className: 'size-10 rounded-full' },
  render: (args) => (
    <div className="flex items-center gap-4">
      <Skeleton {...args} />
      <Skeleton className="h-10 w-24 rounded-t-lg" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [circle, topRounded] = skeletonsIn(canvasElement)
    if (!(circle && topRounded))
      throw new Error('The skeletons did not render.')
    for (const radius of Object.values(corners(circle)))
      await expect(Number.parseFloat(radius)).toBeGreaterThanOrEqual(20)
    await expect(corners(topRounded)).toEqual({
      bottomLeft: '6px',
      bottomRight: '6px',
      topLeft: '10px',
      topRight: '10px',
    })
  },
}

export const Block: Story = {
  args: { className: 'h-24 w-48' },
}

export const TextLines: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-2">
      <Skeleton className="h-4 w-48" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  ),
}

export const ProfileRow: Story = {
  render: () => (
    <div className="flex w-80 max-w-full items-center gap-4">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-1 flex-col gap-1">
        <Skeleton className="my-0.5 h-4 max-w-40" />
        <Skeleton className="my-0.5 h-4 w-1/2" />
      </div>
      <Skeleton className="h-6 w-17" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const skeletons = skeletonsIn(canvasElement)
    await expect(skeletons.length).toBeGreaterThan(1)
    for (const skeleton of skeletons)
      await expect(getComputedStyle(skeleton).backgroundAttachment).toBe(
        'fixed',
      )
  },
}

export const MediaCard: Story = {
  render: () => (
    <div className="flex w-48 flex-col gap-3">
      <Skeleton className="h-24 w-48" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  ),
}

export const NoSizeOfItsOwn: Story = {
  args: { className: undefined },
  render: (args) => (
    <div className="w-60">
      <Skeleton {...args} />
    </div>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await expect(skeletonIn(canvasElement).getBoundingClientRect().height).toBe(
      0,
    )
  },
}

export const HighlightSweeps: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(skeletonIn(canvasElement))
    await expect(style.backgroundImage).toContain('linear-gradient(120deg')
    await expect(style.animationName).toBe('skeleton')
    await expect(style.animationDuration).toBe('2s')
    await expect(style.animationIterationCount).toBe('infinite')
    await expect(style.animationTimingFunction).toBe('linear')
  },
}

export const HighlightFollowsTheme: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const skeleton = skeletonIn(canvasElement)
    const dark = document.documentElement.classList.contains('dark')
    const highlight = resolvedColor(
      skeleton,
      'color',
      'var(--skeleton-highlight)',
    )
    const white = (alpha: string) =>
      resolvedColor(
        canvasElement,
        'color',
        `color-mix(in oklab, #fff ${alpha}, transparent)`,
      )
    await expect(white('4%')).not.toBe(white('64%'))
    await expect(highlight).toBe(dark ? white('4%') : white('64%'))
  },
}

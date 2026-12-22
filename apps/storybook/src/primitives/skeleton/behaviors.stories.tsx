import { Skeleton } from '@tc96/primitives/skeleton'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SkeletonInBox, skeletonArgs } from './skeleton-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Skeleton/Behaviors',
  component: Skeleton,
  tags: ['!autodocs'],
  args: skeletonArgs,
})

const skeletonIn = (canvasElement: HTMLElement) => {
  const skeleton = canvasElement.querySelector('[data-slot="skeleton"]')
  if (!skeleton) throw new Error('The skeleton did not render.')
  return skeleton
}

export const AddsNoRoleOrText = meta.story({
  play: async ({ canvasElement }) => {
    const skeleton = skeletonIn(canvasElement)
    await expect(skeleton).toHaveTextContent('')
    await expect(skeleton).not.toHaveAttribute('role')
  },
})

export const HasNoHeightOfItsOwn = meta.story({
  args: { className: undefined },
  render: (args) => <SkeletonInBox {...args} />,
  play: async ({ canvasElement }) => {
    const box = skeletonIn(canvasElement).getBoundingClientRect()
    await expect(box.width).toBeGreaterThan(0)
    await expect(box.height).toBe(0)
  },
})

export const KeepsItsHighlightMoving = meta.story({
  play: async ({ canvasElement }) => {
    const iterations = skeletonIn(canvasElement)
      .getAnimations()
      .map((motion) => motion.effect?.getTiming().iterations)
    await expect(iterations).toEqual([Infinity])
  },
})

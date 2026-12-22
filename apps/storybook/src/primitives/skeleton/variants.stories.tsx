import { Skeleton } from '@tc96/primitives/skeleton'
import preview from '../../../.storybook/preview'
import { skeletonArgs } from './skeleton-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Skeleton/Variants',
  component: Skeleton,
  tags: ['!autodocs'],
  args: skeletonArgs,
})

/** When the content to come is round, such as an avatar. */
export const Circle = meta.story({
  args: { className: 'size-10 rounded-full' },
})

/** When the content to come is rounded on top only, such as a tab. */
export const RoundedTop = meta.story({
  args: { className: 'h-10 w-24 rounded-t-lg' },
})

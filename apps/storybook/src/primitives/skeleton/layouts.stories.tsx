import { Skeleton } from '@tc96/primitives/skeleton'
import preview from '../../../.storybook/preview'
import {
  SkeletonAvatarBesideLines,
  SkeletonBlockAboveLines,
  StackedSkeletonLines,
  skeletonArgs,
} from './skeleton-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Skeleton/Layouts',
  component: Skeleton,
  tags: ['!autodocs'],
  args: skeletonArgs,
})

/** When a paragraph is loading. */
export const StackedLines = meta.story({
  render: () => <StackedSkeletonLines />,
})

/** When a row with a picture, two lines and an action is loading. */
export const AvatarBesideLines = meta.story({
  render: () => <SkeletonAvatarBesideLines />,
})

/** When a card with a picture and a caption is loading. */
export const BlockAboveLines = meta.story({
  render: () => <SkeletonBlockAboveLines />,
})

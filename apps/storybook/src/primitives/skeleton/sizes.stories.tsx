import { Skeleton } from '@tc96/primitives/skeleton'
import preview from '../../../.storybook/preview'
import { skeletonArgs } from './skeleton-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Skeleton/Sizes',
  component: Skeleton,
  tags: ['!autodocs'],
  args: skeletonArgs,
})

export const Block = meta.story({ args: { className: 'h-24 w-48' } })

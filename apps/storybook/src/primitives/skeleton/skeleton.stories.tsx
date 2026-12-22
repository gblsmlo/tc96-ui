import { Skeleton } from '@tc96/primitives/skeleton'
import preview from '../../../.storybook/preview'
import { skeletonArgs } from './skeleton-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  args: skeletonArgs,
})

export const Default = meta.story()

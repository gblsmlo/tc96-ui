import { Skeleton } from '@tc96/primitives/skeleton'
import type { ComponentProps } from 'react'

export const skeletonArgs = { className: 'h-4 w-48' }

export const StackedSkeletonLines = () => (
  <div className="flex w-64 flex-col gap-2">
    <Skeleton className="h-4 w-48" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-2/3" />
  </div>
)

export const SkeletonAvatarBesideLines = () => (
  <div className="flex w-80 max-w-full items-center gap-4">
    <Skeleton className="size-10 rounded-full" />
    <div className="flex flex-1 flex-col gap-1">
      <Skeleton className="my-0.5 h-4 max-w-40" />
      <Skeleton className="my-0.5 h-4 w-1/2" />
    </div>
    <Skeleton className="h-6 w-17" />
  </div>
)

export const SkeletonBlockAboveLines = () => (
  <div className="flex w-48 flex-col gap-3">
    <Skeleton className="h-24 w-48" />
    <div className="flex flex-col gap-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  </div>
)

export const SkeletonInBox = (props: ComponentProps<typeof Skeleton>) => (
  <div className="w-60">
    <Skeleton {...props} />
  </div>
)

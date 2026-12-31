import { Card, CardFooter, CardHeader } from '@tc96/primitives/card'
import { useVocabulary } from '@tc96/primitives/lib/locale'
import { Separator } from '@tc96/primitives/separator'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { skeletonKeys } from '../../layout-shared/lib/skeleton-keys'
import type { CollectionDensity } from '../../layout-shared/types/density'
import type { GalleryRowSkeletonAnatomy } from '../../layout-shared/types/gallery-skeleton'

export type { CollectionDensity, GalleryRowSkeletonAnatomy }

/** Props of `GalleryRowSkeleton`: the anatomy plus its accessible name. */
export interface GalleryRowSkeletonProps extends GalleryRowSkeletonAnatomy {
  /** Accessible name of the skeleton. Defaults to `viewStatusLabels.loadingItem`. */
  label?: string
}

const titleWidths = ['w-1/2', 'w-1/3'] as const
const descriptionWidths = ['w-full', 'w-11/12', 'w-4/5', 'w-2/3'] as const

/** Card-shaped placeholder for a gallery item while data loads, announced as busy. */
export function GalleryRowSkeleton({
  action = false,
  density = 'comfortable',
  descriptionLines = 1,
  eyebrow = true,
  footer = true,
  footerSeparator = true,
  label: labelProp,
  media = false,
  titleLines = 1,
}: GalleryRowSkeletonProps): ReactElement {
  const { viewStatus: viewStatusLabels } = useVocabulary()
  const label = labelProp ?? viewStatusLabels.loadingItem
  return (
    <output
      aria-busy="true"
      aria-label={label}
      className="contents"
      data-density={density}
      data-description-lines={descriptionLines}
    >
      <Card
        aria-hidden="true"
        className="min-h-52 pointer-events-none select-none overflow-hidden"
        density={density}
        render={<article />}
      >
        {media ? (
          <Skeleton className="aspect-video shrink-0 rounded-none" />
        ) : null}
        <CardHeader>
          {eyebrow || action ? (
            <div className="flex items-center justify-between gap-2">
              <Skeleton
                className={cn('my-0.5 h-3 w-1/3', !eyebrow && 'invisible')}
              />
              {action ? (
                <Skeleton className="size-7 rounded-md sm:size-6" />
              ) : null}
            </div>
          ) : null}
          <div className="flex flex-col">
            {skeletonKeys('title', titleLines).map((key, position) => (
              <Skeleton
                className={cn(
                  'my-px h-4',
                  titleWidths[position % titleWidths.length],
                )}
                key={key}
              />
            ))}
          </div>
          {descriptionLines > 0 ? (
            <div className="flex flex-col">
              {skeletonKeys('description', descriptionLines).map(
                (key, position) => (
                  <Skeleton
                    className={cn(
                      'my-0.75 h-3.5',
                      descriptionWidths[position % descriptionWidths.length],
                    )}
                    key={key}
                  />
                ),
              )}
            </div>
          ) : null}
        </CardHeader>
        {footer ? (
          <>
            {footerSeparator ? <Separator className="mt-auto" /> : null}
            <CardFooter
              className={cn(
                'justify-between gap-3',
                density === 'compact' && 'px-4 py-3',
                !footerSeparator && 'mt-auto pt-0 pb-(--card-space)',
              )}
            >
              <Skeleton className="my-1 h-3 w-28" />
              <Skeleton
                className={cn(
                  'rounded-full',
                  footerSeparator ? 'size-6' : 'size-5',
                )}
              />
            </CardFooter>
          </>
        ) : null}
      </Card>
    </output>
  )
}

import { useVocabulary } from '@tc96/primitives/lib/locale'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { skeletonKeys } from '../../layout-shared/lib/skeleton-keys'
import { useDataListColumnStyle } from './data-list-column-sizing'
import {
  DataListRow,
  DataListRowBody,
  DataListRowField,
  DataListRowLeading,
  DataListRowTrailing,
} from './data-list-row'

/** Leading placeholder of the skeleton row. */
export type DataListRowSkeletonMedia = 'avatar' | 'checkbox' | 'icon' | 'none'

interface DataListRowSkeletonField {
  readonly className?: string
  readonly columnId?: string
  readonly width?: number
}

/** The parts of the row the skeleton mirrors. */
export interface DataListRowSkeletonAnatomy {
  /** Draws the action placeholder. */
  action?: boolean
  /** One or two text lines. */
  lines?: 1 | 2
  /** Leading placeholder: avatar, icon or none. */
  media?: DataListRowSkeletonMedia
  /** Number of field placeholders. */
  pills?: number
  /** Width of each column field, a class or pixels, the width of its header cell; when set they replace `pills` and draw in the row's field area. With `columnId` the field follows its column when it is resized. */
  fields?: readonly DataListRowSkeletonField[]
}

/** Props of `DataListRowSkeleton`. */
export interface DataListRowSkeletonProps extends DataListRowSkeletonAnatomy {
  /** Accessible name of the busy skeleton. */
  label?: string
}

const mediaClassName = {
  avatar: 'size-8 rounded-full',
  checkbox: 'me-3 size-4 rounded-sm',
  icon: 'size-9 rounded-lg',
} as const

const pillWidths = ['w-20', 'w-16', 'w-24'] as const

function SkeletonField({
  className,
  columnId,
  width,
}: DataListRowSkeletonField): ReactElement {
  const columnStyle = useDataListColumnStyle(columnId)

  return (
    <span
      className={cn('flex shrink-0', className)}
      style={{ width, ...columnStyle }}
    >
      <Skeleton className="h-5 w-3/4 rounded-full" />
    </span>
  )
}

/** A loading placeholder with the height of the loaded row. */
export function DataListRowSkeleton({
  action = true,
  label: labelProp,
  fields,
  lines = 2,
  media = 'icon',
  pills = 3,
}: DataListRowSkeletonProps): ReactElement {
  const { viewStatus: viewStatusLabels } = useVocabulary()
  const label = labelProp ?? viewStatusLabels.loadingItem
  // `article` não pode ser `status`: um `output`, que já é status, envolve
  // o item sem caixa própria, e o item fica oculto da tecnologia assistiva.
  return (
    <output
      aria-busy="true"
      aria-label={label}
      className="contents"
      data-lines={lines}
      data-media={media}
      data-pills={pills}
    >
      <DataListRow aria-hidden="true">
        {media === 'none' ? null : (
          <DataListRowLeading aria-hidden="true">
            <Skeleton className={mediaClassName[media]} />
          </DataListRowLeading>
        )}
        <DataListRowBody aria-hidden="true">
          <Skeleton className="my-0.5 h-4 w-1/3" />
          {lines === 2 ? <Skeleton className="my-0.5 h-4 w-1/2" /> : null}
        </DataListRowBody>
        {fields === undefined ? null : (
          <DataListRowTrailing aria-hidden="true">
            <DataListRowField always columns>
              {skeletonKeys('field', fields.length).map((key, position) => (
                <SkeletonField key={key} {...fields[position]} />
              ))}
            </DataListRowField>
          </DataListRowTrailing>
        )}
        {fields === undefined && (pills > 0 || action) ? (
          <DataListRowTrailing aria-hidden="true">
            {pills > 0 ? (
              <div className="hidden items-center gap-2 md:flex">
                {skeletonKeys('pill', pills).map((key, position) => (
                  <Skeleton
                    className={cn(
                      'h-6 rounded-full',
                      pillWidths[position % pillWidths.length],
                    )}
                    key={key}
                  />
                ))}
              </div>
            ) : null}
            {action ? <Skeleton className="-me-1.5 size-7 rounded-md" /> : null}
          </DataListRowTrailing>
        ) : null}
      </DataListRow>
    </output>
  )
}

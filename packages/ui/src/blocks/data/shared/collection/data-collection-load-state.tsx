import { Button } from '@tc96/ui/button'
import type { ActionBarGroup } from '@tc96/ui/patterns/action-bar/components/action-bar'
import {
  CollectionLayoutReloading,
  isCollectionReloading,
} from '@tc96/ui/patterns/collection/composition/collection-layout-reloading'
import { StateSurface } from '@tc96/ui/patterns/surfaces/state/composition/state-surface/state-surface'
import type { ReactNode } from 'react'
import type { DataCollectionLoadLabels, DataCollectionLoadProps } from './types'

/** The error surface of a data collection, or `null` when it has no error. Loading is never a state of its own: the block hands `pending` to `DataCollection` as `loading`, so the collection stays mounted and only its rows change. */
export function dataCollectionErrorState({
  error,
  labels,
  onRetry,
}: Readonly<
  Pick<DataCollectionLoadProps, 'error' | 'onRetry'> & {
    labels: DataCollectionLoadLabels
  }
>): ReactNode {
  if (error)
    return (
      <StateSurface
        actions={
          onRetry ? (
            <Button onClick={onRetry} size="sm" variant="outline">
              {labels.retry}
            </Button>
          ) : undefined
        }
        description={labels.errorDescription}
        kind="error"
        title={labels.errorTitle}
      />
    )
  return null
}

/** Whether a collection is reloading: data is being read while records are already on screen. The collection pattern applies the same rule itself; a block uses this only for what sits outside the collection. */
export const isDataCollectionReloading = isCollectionReloading

/** The reload wrapper of the collection pattern, for a block that draws its own content (`ProjectsQueue`). */
export const DataCollectionReloading = CollectionLayoutReloading

/** The bulk actions of a selection, every one disabled while the collection reloads. */
export const disableWhileReloading = <TData,>(
  groups: ActionBarGroup<TData>[],
  reloading: boolean,
): ActionBarGroup<TData>[] =>
  reloading
    ? groups.map((group) => ({
        ...group,
        items: group.items.map((item) => ({ ...item, disabled: true })),
      }))
    : groups

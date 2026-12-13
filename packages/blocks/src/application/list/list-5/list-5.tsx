import { PlusIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { List } from '@tc96/patterns/list/composition/list/list'
import { cn } from '@tc96/utils'
import { listLoadState } from '../shared/list-load-state'
import { defaultList5Labels } from './labels'
import { List5Skeleton } from './list-5-skeleton'
import type { List5Props } from './types'

/** Catalog of modules a person can add: one `List` row per module with an icon button, and an optional browse-more button under the list. Composes `List` and `Button`. It never adds anything: the app handles the callbacks. Loading and error are its own; an empty list renders no rows. */
export function List5({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  modules,
  onAdd,
  onBrowseMore,
}: Readonly<List5Props>) {
  const labels = { ...defaultList5Labels, ...labelsProp }
  const loadState = listLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <List5Skeleton label={labels.loading} />,
  })

  return (
    <div className={cn('grid gap-3', className)}>
      {loadState ?? (
        <ul aria-label={labels.title} className="grid gap-2">
          {modules.map((module) => {
            const ModuleIcon = module.icon

            return (
              <List
                actions={
                  onAdd ? (
                    <Button
                      aria-label={labels.add(module.name)}
                      onClick={() => onAdd(module.id)}
                      size="icon-sm"
                      variant="outline"
                    >
                      <PlusIcon aria-hidden="true" />
                    </Button>
                  ) : null
                }
                description={module.description}
                icon={<ModuleIcon aria-hidden="true" />}
                key={module.id}
                render={<li data-module={module.id} />}
                title={module.name}
              />
            )
          })}
        </ul>
      )}
      {onBrowseMore ? (
        <Button onClick={onBrowseMore} size="sm" variant="outline">
          {labels.browseMore}
        </Button>
      ) : null}
    </div>
  )
}

import { PlusIcon } from '@phosphor-icons/react'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Button } from '@tc96/primitives/button'
import { List } from '@tc96/patterns/list/composition/list/list'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsModule1Labels } from './labels'
import { SettingsModule1Skeleton } from './settings-module-1-skeleton'
import type { SettingsModule1Props } from './types'

/** Catalog of modules a person can add: one `List` row per module with an icon button, and an optional browse-more button under the list. Composes `List`, `Button` and `StateSurface`. It never adds anything: the app handles the callbacks. Loading, error and empty are its own; the precedence is `pending`, then `error`, then empty. */
export function SettingsModule1({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  modules,
  onAdd,
  onBrowseMore,
}: Readonly<SettingsModule1Props>) {
  const labels = { ...defaultSettingsModule1Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsModule1Skeleton />,
  })

  return (
    <div className={cn('grid gap-3', className)}>
      {loadState ??
        (modules.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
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
        ))}
      {onBrowseMore ? (
        <Button onClick={onBrowseMore} size="sm" variant="outline">
          {labels.browseMore}
        </Button>
      ) : null}
    </div>
  )
}

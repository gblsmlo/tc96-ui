import { PlusIcon } from '@phosphor-icons/react'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsModule1Labels } from './labels'
import { SettingsModule1Skeleton } from './settings-module-1-skeleton'
import type { SettingsModule1Props } from './types'

/**
 * Modules section: one row per module a person can add, with its icon and an
 * add button, and an optional browse button in the header. Composes
 * `SettingsSection`, `SettingsRow`, `IconFrame` and `StateSurface`. It takes
 * prepared data, calls the handlers and never fetches, filters or stores
 * anything.
 */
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
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader
          actions={
            onBrowseMore ? (
              <Button onClick={onBrowseMore} size="sm" variant="secondary">
                {labels.browseMore}
              </Button>
            ) : undefined
          }
        >
          <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
        </SettingsSectionHeader>
      }
    >
      {loadState ??
        (modules.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          modules.map((module) => {
            const ModuleIcon = module.icon

            return (
              <SettingsRow
                description={module.description}
                key={module.id}
                leading={
                  <IconFrame shape="rounded">
                    <ModuleIcon aria-hidden="true" />
                  </IconFrame>
                }
                title={module.name}
                trailing={
                  onAdd ? (
                    <Button
                      aria-label={labels.add(module.name)}
                      onClick={() => onAdd(module.id)}
                      size="icon-sm"
                      variant="outline"
                    >
                      <PlusIcon aria-hidden="true" />
                    </Button>
                  ) : undefined
                }
              />
            )
          })
        ))}
    </SettingsSection>
  )
}

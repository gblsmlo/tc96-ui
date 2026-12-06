import { SettingsFields } from '@tc96/ui/patterns/surfaces/settings/composition/settings-fields/settings-fields'
import { SettingsSection } from '@tc96/ui/patterns/surfaces/settings/composition/settings-section/settings-section'
import {
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/ui/patterns/surfaces/settings/composition/settings-section/settings-section-header'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsCatalog2Labels } from './labels'
import { SettingsCatalog2Skeleton } from './settings-catalog-2-skeleton'
import type { SettingsCatalog2Props } from './types'

/**
 * SLA section: one row with a switch that turns SLAs on or off, built from a
 * settings schema. Composes `SettingsSection` and `SettingsFields`. It takes
 * prepared data, calls the handlers and never fetches, filters or stores
 * anything.
 */
export function SettingsCatalog2({
  error,
  onRetry,
  pending,
  className,
  enabled = false,
  labels: labelsProp,
  onEnabledChange,
}: Readonly<SettingsCatalog2Props>) {
  const labels = { ...defaultSettingsCatalog2Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsCatalog2Skeleton />,
  })
  const schema = {
    defaults: { enabled },
    fields: [
      {
        control: 'switch',
        description: labels.description,
        id: 'enabled',
        title: labels.enable,
      },
    ],
  } as const

  return (
    <SettingsSection
      className={cn('mx-auto w-full max-w-2xl', className)}
      header={
        <SettingsSectionHeader>
          <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
        </SettingsSectionHeader>
      }
    >
      {loadState ?? (
        <SettingsFields
          onValueChange={(next) => onEnabledChange?.(next.enabled)}
          schema={schema}
          value={schema.defaults}
        />
      )}
    </SettingsSection>
  )
}

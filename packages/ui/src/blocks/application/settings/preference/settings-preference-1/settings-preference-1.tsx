import { SettingsFields } from '@tc96/ui/patterns/surfaces/settings/composition/settings-fields/settings-fields'
import { SettingsSection } from '@tc96/ui/patterns/surfaces/settings/composition/settings-section/settings-section'
import {
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/ui/patterns/surfaces/settings/composition/settings-section/settings-section-header'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsPreference1Labels } from './labels'
import { SettingsPreference1Skeleton } from './settings-preference-1-skeleton'
import type { SettingsPreference1Props } from './types'

/**
 * Interface preferences section: selects for theme, font size and display names
 * and a switch that underlines links, built from a settings schema. Composes
 * `SettingsSection` and `SettingsFields`. It takes prepared data, calls the
 * handlers and never fetches, filters or stores anything.
 */
export function SettingsPreference1({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  onValueChange,
  options,
  values,
}: Readonly<SettingsPreference1Props>) {
  const labels = { ...defaultSettingsPreference1Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsPreference1Skeleton />,
  })
  const generalSchema = {
    defaults: { displayNames: values.displayNames },
    fields: [
      {
        control: 'select',
        description: labels.displayNamesDescription,
        id: 'displayNames',
        options: options.displayNames,
        title: labels.displayNames,
      },
    ],
  } as const
  const interfaceSchema = {
    defaults: {
      fontSize: values.fontSize,
      theme: values.theme,
      underlineLinks: values.underlineLinks,
    },
    fields: [
      {
        control: 'select',
        description: labels.fontSizeDescription,
        id: 'fontSize',
        options: options.fontSize,
        title: labels.fontSize,
      },
      {
        control: 'switch',
        description: labels.underlineLinksDescription,
        id: 'underlineLinks',
        title: labels.underlineLinks,
      },
      {
        control: 'select',
        description: labels.themeDescription,
        id: 'theme',
        options: options.theme,
        title: labels.theme,
      },
    ],
  } as const

  return (
    <div
      className={cn('mx-auto flex w-full max-w-2xl flex-col gap-8', className)}
    >
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>{labels.generalTitle}</SettingsSectionTitle>
          </SettingsSectionHeader>
        }
      >
        {loadState ?? (
          <SettingsFields
            onValueChange={(next, { id }) => onValueChange?.(id, next[id])}
            schema={generalSchema}
            value={generalSchema.defaults}
          />
        )}
      </SettingsSection>
      {loadState ? null : (
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>
                {labels.interfaceTitle}
              </SettingsSectionTitle>
            </SettingsSectionHeader>
          }
        >
          <SettingsFields
            onValueChange={(next, { id }) => onValueChange?.(id, next[id])}
            schema={interfaceSchema}
            value={interfaceSchema.defaults}
          />
        </SettingsSection>
      )}
    </div>
  )
}

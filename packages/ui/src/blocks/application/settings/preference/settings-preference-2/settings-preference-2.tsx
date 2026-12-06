import { BellIcon, TextTIcon, TranslateIcon } from '@phosphor-icons/react'
import { SettingsFields } from '@tc96/ui/patterns/surfaces/settings/composition/settings-fields/settings-fields'
import { SettingsSection } from '@tc96/ui/patterns/surfaces/settings/composition/settings-section/settings-section'
import {
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/ui/patterns/surfaces/settings/composition/settings-section/settings-section-header'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsPreference2Labels } from './labels'
import { SettingsPreference2Skeleton } from './settings-preference-2-skeleton'
import type { SettingsPreference2Props } from './types'

const icons = {
  emailNotifications: BellIcon,
  fontSize: TextTIcon,
  language: TranslateIcon,
}

/**
 * Language and interface section: selects for language and font size and a
 * switch for the e-mail summary, built from a settings schema. Composes
 * `SettingsSection` and `SettingsFields`. It takes prepared data, calls the handlers and never fetches,
 * filters or stores anything.
 */
export function SettingsPreference2({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  onValueChange,
  options,
  values,
}: Readonly<SettingsPreference2Props>) {
  const labels = { ...defaultSettingsPreference2Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsPreference2Skeleton />,
  })

  const schema = {
    defaults: {
      emailNotifications: values.emailNotifications,
      fontSize: values.fontSize,
      language: values.language,
    },
    fields: [
      {
        control: 'select',
        description: labels.fontSizeDescription,
        icon: 'fontSize',
        id: 'fontSize',
        options: options.fontSize,
        title: labels.fontSize,
      },
      {
        control: 'select',
        description: labels.languageDescription,
        icon: 'language',
        id: 'language',
        options: options.language,
        title: labels.language,
      },
      {
        control: 'switch',
        description: labels.emailNotificationsDescription,
        icon: 'emailNotifications',
        id: 'emailNotifications',
        title: labels.emailNotifications,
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
          icons={icons}
          onValueChange={(next, { id }) => onValueChange?.(id, next[id])}
          schema={schema}
          value={schema.defaults}
        />
      )}
    </SettingsSection>
  )
}

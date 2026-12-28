import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Switch } from '@tc96/primitives/switch'
import { cn } from '@tc96/utils'
import { SettingsAppLogo } from '../../shared/settings-app-logo'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsAgentChoiceRow } from '../shared/settings-agent-choice-row'
import { defaultSettingsAgent9Labels } from './labels'
import { SettingsAgent9Skeleton } from './settings-agent-9-skeleton'
import type { SettingsAgent9Props } from './types'

/**
 * Apps an agent may use: one row per app already connected to the workspace,
 * with its logo, a switch, and while it is on, a select with the permission
 * level. Composes `SettingsSection`, `SettingsRow` and `StateSurface` with
 * `Select` and `Switch`. It takes prepared data, calls the handlers and never
 * fetches, filters or stores anything.
 */
export function SettingsAgent9({
  error,
  onRetry,
  pending,
  apps,
  className,
  labels: labelsProp,
  onEnabledChange,
  onPermissionChange,
  permissions,
}: Readonly<SettingsAgent9Props>) {
  const labels = { ...defaultSettingsAgent9Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAgent9Skeleton />,
  })

  return (
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader>
          <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
          <SettingsSectionDescription>
            {labels.description}
          </SettingsSectionDescription>
        </SettingsSectionHeader>
      }
    >
      {loadState ??
        (apps.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          apps.map(({ description, enabled, id, logo, name, permission }) => (
            <SettingsAgentChoiceRow
              choice={
                enabled
                  ? {
                      ariaLabel: labels.permission(name),
                      items: permissions,
                      onValueChange: onPermissionChange
                        ? (next) => onPermissionChange(id, next)
                        : undefined,
                      value: permission,
                    }
                  : undefined
              }
              key={id}
              leading="logo"
              toggle={
                <Switch
                  aria-label={name}
                  checked={enabled}
                  disabled={!onEnabledChange}
                  onCheckedChange={(next) => onEnabledChange?.(id, next)}
                />
              }
            >
              <SettingsRow
                description={description}
                leading={<SettingsAppLogo logo={logo} name={name} />}
                title={name}
              />
            </SettingsAgentChoiceRow>
          ))
        ))}
    </SettingsSection>
  )
}

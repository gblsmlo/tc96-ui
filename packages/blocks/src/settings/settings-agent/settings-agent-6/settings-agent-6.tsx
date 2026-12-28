import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Switch } from '@tc96/primitives/switch'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsAgentChoiceRow } from '../shared/settings-agent-choice-row'
import { defaultSettingsAgent6Labels } from './labels'
import { SettingsAgent6Skeleton } from './settings-agent-6-skeleton'
import type { SettingsAgent6Props } from './types'

/**
 * Capabilities of an agent: one row per capability with a switch, and while it
 * is on, a select with its approval mode. Composes `SettingsSection`,
 * `SettingsRow` and `StateSurface` with `IconFrame`, `Select` and `Switch`. It
 * takes prepared data, calls the handlers and never fetches, filters or stores
 * anything.
 */
export function SettingsAgent6({
  error,
  onRetry,
  pending,
  approvals,
  capabilities,
  className,
  labels: labelsProp,
  onApprovalChange,
  onEnabledChange,
}: Readonly<SettingsAgent6Props>) {
  const labels = { ...defaultSettingsAgent6Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAgent6Skeleton />,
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
        (capabilities.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          capabilities.map(
            ({ approval, description, enabled, icon: Icon, id, title }) => (
              <SettingsAgentChoiceRow
                choice={
                  enabled
                    ? {
                        ariaLabel: labels.approval(title),
                        items: approvals,
                        onValueChange: onApprovalChange
                          ? (next) => onApprovalChange(id, next)
                          : undefined,
                        value: approval,
                      }
                    : undefined
                }
                key={id}
                leading={Icon ? 'icon' : 'none'}
                toggle={
                  <Switch
                    aria-label={title}
                    checked={enabled}
                    disabled={!onEnabledChange}
                    onCheckedChange={(next) => onEnabledChange?.(id, next)}
                  />
                }
              >
                <SettingsRow
                  description={description}
                  leading={
                    Icon ? (
                      <IconFrame size="sm">
                        <Icon aria-hidden="true" />
                      </IconFrame>
                    ) : undefined
                  }
                  title={title}
                />
              </SettingsAgentChoiceRow>
            ),
          )
        ))}
    </SettingsSection>
  )
}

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
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsSelect } from '../../shared/settings-select'
import { defaultSettingsRolePermission1Labels } from './labels'
import { SettingsRolePermission1Skeleton } from './settings-role-permission-1-skeleton'
import type { SettingsRolePermission1Props } from './types'

/**
 * Permissions section: a role select in the header and one row per capability
 * with a switch. Composes `SettingsSection`, `SettingsRow`, `Switch` and
 * `StateSurface`. It takes prepared data, calls the handlers and never fetches,
 * filters or stores anything.
 */
export function SettingsRolePermission1({
  error,
  onRetry,
  pending,
  capabilities,
  className,
  labels: labelsProp,
  onCapabilityChange,
  onRoleChange,
  roles,
  selectedRole,
}: Readonly<SettingsRolePermission1Props>) {
  const labels = { ...defaultSettingsRolePermission1Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsRolePermission1Skeleton />,
  })

  return (
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader
          actions={
            <SettingsSelect
              ariaLabel={labels.role}
              items={roles}
              onValueChange={onRoleChange}
              value={selectedRole}
            />
          }
        >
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
          capabilities.map((capability) => (
            <SettingsRow
              description={capability.description}
              key={capability.id}
              title={capability.title}
              trailing={
                <Switch
                  aria-label={capability.title}
                  checked={capability.checked}
                  onCheckedChange={(next) =>
                    onCapabilityChange?.(capability.id, next)
                  }
                />
              }
            />
          ))
        ))}
    </SettingsSection>
  )
}

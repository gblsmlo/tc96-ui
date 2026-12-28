import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Button } from '@tc96/primitives/button'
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
import { SettingsRowActions } from '../../shared/settings-row-actions'
import { defaultSettingsIntegration9Labels } from './labels'
import { SettingsIntegration9Skeleton } from './settings-integration-9-skeleton'
import type {
  SettingsIntegration9Action,
  SettingsIntegration9App,
  SettingsIntegration9Labels,
  SettingsIntegration9Props,
  SettingsIntegration9Status,
} from './types'

const statusTypes = {
  error: 'error',
  review: 'warning',
} as const satisfies Record<SettingsIntegration9Status, string>

interface AppRowProps {
  app: SettingsIntegration9App
  labels: SettingsIntegration9Labels
  onAction?: SettingsIntegration9Props['onAction']
  onConnectedChange?: SettingsIntegration9Props['onConnectedChange']
}

function AppRow({
  app,
  labels,
  onAction,
  onConnectedChange,
}: Readonly<AppRowProps>) {
  return (
    <SettingsRow
      description={app.description}
      trailing={
        <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-3">
          {app.status ? (
            <StatusBadge status={statusTypes[app.status]}>
              {labels[app.status]}
            </StatusBadge>
          ) : null}
          <div className="flex items-center gap-3">
            <Switch
              aria-label={labels.connection(app.name)}
              checked={app.connected}
              disabled={!onConnectedChange}
              onCheckedChange={(connected) =>
                onConnectedChange?.(app.id, connected)
              }
            />
            {onAction ? (
              <SettingsRowActions
                actions={[
                  { id: 'sync', label: labels.sync },
                  { id: 'manage', label: labels.manage },
                ]}
                label={labels.actions(app.name)}
                onAction={(action) =>
                  onAction(app.id, action as SettingsIntegration9Action)
                }
              />
            ) : null}
          </div>
        </div>
      }
      leading={<SettingsAppLogo logo={app.logo} name={app.name} />}
      title={app.name}
    />
  )
}

/**
 * Connections section: apps grouped by type, each with a switch that connects
 * it, a row menu and a badge only when the connection needs review or failed.
 * Composes `SettingsSection`, `SettingsRow`, `Switch` and `Badge`. It takes
 * prepared data, calls the handlers and never fetches, filters or stores
 * anything.
 */
export function SettingsIntegration9({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  onAction,
  onConnectedChange,
  onCreate,
  sections,
}: Readonly<SettingsIntegration9Props>) {
  const labels = { ...defaultSettingsIntegration9Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsIntegration9Skeleton />,
  })
  const visible = sections.filter((section) => section.apps.length > 0)

  return (
    <div className={cn('flex w-full flex-col gap-6', className)}>
      <SettingsSectionHeader
        actions={
          onCreate ? (
            <Button onClick={onCreate} size="sm">
              {labels.newConnection}
            </Button>
          ) : undefined
        }
      >
        <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
        <SettingsSectionDescription>
          {labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
      {loadState ??
        (visible.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          visible.map((section) => (
            <SettingsSection
              header={
                <SettingsSectionHeader>
                  <SettingsSectionTitle level={3}>
                    {section.title}
                  </SettingsSectionTitle>
                </SettingsSectionHeader>
              }
              key={section.id}
            >
              {section.apps.map((app) => (
                <AppRow
                  app={app}
                  key={app.id}
                  labels={labels}
                  onAction={onAction}
                  onConnectedChange={onConnectedChange}
                />
              ))}
            </SettingsSection>
          ))
        ))}
    </div>
  )
}

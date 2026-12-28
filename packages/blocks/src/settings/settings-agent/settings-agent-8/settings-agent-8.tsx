import { GlobeIcon, TerminalWindowIcon } from '@phosphor-icons/react'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Switch } from '@tc96/primitives/switch'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsRowActions } from '../../shared/settings-row-actions'
import { defaultSettingsAgent8Labels } from './labels'
import { SettingsAgent8Skeleton } from './settings-agent-8-skeleton'
import type {
  SettingsAgent8Action,
  SettingsAgent8Labels,
  SettingsAgent8Props,
  SettingsAgent8Server,
  SettingsAgent8Status,
  SettingsAgent8Transport,
} from './types'

const statusType = {
  failed: 'error',
  offline: 'default',
  online: 'success',
} as const satisfies Record<SettingsAgent8Status, string>

const transportIcon = {
  http: GlobeIcon,
  stdio: TerminalWindowIcon,
} as const satisfies Record<SettingsAgent8Transport, unknown>

interface ServerRowProps {
  labels: SettingsAgent8Labels
  onEnabledChange?: SettingsAgent8Props['onEnabledChange']
  onServerAction?: SettingsAgent8Props['onServerAction']
  server: SettingsAgent8Server
}

function ServerRow({
  labels,
  onEnabledChange,
  onServerAction,
  server,
}: Readonly<ServerRowProps>) {
  const { enabled, id, name, status, tools, transport } = server
  const TransportIcon = transportIcon[transport]

  return (
    <SettingsRow
      description={`${labels.transports[transport]} · ${labels.toolCount(tools)}`}
      leading={
        <IconFrame size="sm">
          <TransportIcon aria-hidden="true" />
        </IconFrame>
      }
      title={<span className="wrap-anywhere">{name}</span>}
      trailing={
        <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-3">
          <StatusBadge status={statusType[status]}>
            {labels.status[status]}
          </StatusBadge>
          <div className="flex items-center gap-2">
            <Switch
              aria-label={name}
              checked={enabled}
              disabled={!onEnabledChange}
              onCheckedChange={(next) => onEnabledChange?.(id, next)}
            />
            {onServerAction ? (
              <SettingsRowActions
                actions={[
                  { id: 'edit', label: labels.edit },
                  { id: 'reconnect', label: labels.reconnect },
                  { destructive: true, id: 'remove', label: labels.remove },
                ]}
                label={labels.actions(name)}
                onAction={(action) =>
                  onServerAction(id, action as SettingsAgent8Action)
                }
              />
            ) : null}
          </div>
        </div>
      }
    />
  )
}

/**
 * MCP servers of an agent: one row per server with its transport, number of
 * tools, connection status, a switch and a row menu that edits, reconnects or
 * removes it. Composes `SettingsSection`, `SettingsRow` and `StateSurface` with
 * `StatusBadge` and `Switch`. It takes prepared data, calls the handlers and
 * never fetches, filters or stores anything.
 */
export function SettingsAgent8({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  onAdd,
  onEnabledChange,
  onServerAction,
  servers,
}: Readonly<SettingsAgent8Props>) {
  const labels = { ...defaultSettingsAgent8Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAgent8Skeleton />,
  })

  return (
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader
          actions={
            onAdd ? (
              <Button onClick={onAdd} size="sm">
                {labels.add}
              </Button>
            ) : undefined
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
        (servers.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          servers.map((server) => (
            <ServerRow
              key={server.id}
              labels={labels}
              onEnabledChange={onEnabledChange}
              onServerAction={onServerAction}
              server={server}
            />
          ))
        ))}
    </SettingsSection>
  )
}

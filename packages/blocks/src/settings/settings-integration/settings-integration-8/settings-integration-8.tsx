import { CopyIcon } from '@phosphor-icons/react'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Button } from '@tc96/primitives/button'
import { Switch } from '@tc96/primitives/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { useId } from 'react'
import { SettingsAppLogo } from '../../shared/settings-app-logo'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsIntegration8Labels } from './labels'
import { SettingsIntegration8Skeleton } from './settings-integration-8-skeleton'
import type { SettingsIntegration8Props } from './types'

/**
 * API integrations section: a table with the key, daily calls and an enable
 * switch of each integration, plus a switch that pauses all. Composes
 * `SettingsSection`, `Table`, `Switch` and `StateSurface`. It takes prepared
 * data, calls the handlers and never fetches, filters or stores anything.
 */
export function SettingsIntegration8({
  allPaused = false,
  className,
  error,
  integrations,
  labels: labelsProp,
  onAllPausedChange,
  onCopyKey,
  onEnabledChange,
  onRetry,
  pending,
}: Readonly<SettingsIntegration8Props>) {
  const labels = { ...defaultSettingsIntegration8Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsIntegration8Skeleton />,
  })
  const pauseId = `settings-integration-8-pause-${useId()}`

  return (
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader
          actions={
            onAllPausedChange && !loadState && integrations.length > 0 ? (
              <div className="flex items-center gap-2">
                <Switch
                  aria-labelledby={pauseId}
                  checked={allPaused}
                  onCheckedChange={(paused) => onAllPausedChange(paused)}
                />
                <Text
                  render={<span id={pauseId}>{labels.pauseAll}</span>}
                  size="sm"
                />
              </div>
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
        (integrations.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{labels.integrationColumn}</TableHead>
                <TableHead>{labels.keyColumn}</TableHead>
                <TableHead>{labels.callsColumn}</TableHead>
                <TableHead className="text-end">
                  {labels.enabledColumn}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {integrations.map((integration) => (
                <TableRow key={integration.id}>
                  <TableCell className="font-medium">
                    <span className="flex items-center gap-3">
                      <SettingsAppLogo
                        logo={integration.logo}
                        name={integration.name}
                      />
                      {integration.name}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1">
                      <code className="font-mono text-muted-foreground text-xs">
                        {integration.keyPreview}
                      </code>
                      {onCopyKey ? (
                        <Button
                          aria-label={labels.copyAction(integration.name)}
                          onClick={() => onCopyKey(integration.id)}
                          size="icon-sm"
                          variant="ghost"
                        >
                          <CopyIcon aria-hidden="true" />
                        </Button>
                      ) : null}
                    </span>
                  </TableCell>
                  <TableCell className="tabular-nums">
                    <Text
                      foreground="muted"
                      render={<span>{integration.callsLabel}</span>}
                      size="sm"
                    />
                  </TableCell>
                  <TableCell className="text-end">
                    <Switch
                      aria-label={labels.enableAction(integration.name)}
                      checked={integration.enabled && !allPaused}
                      disabled={allPaused || !onEnabledChange}
                      onCheckedChange={(enabled) =>
                        onEnabledChange?.(integration.id, enabled)
                      }
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ))}
    </SettingsSection>
  )
}

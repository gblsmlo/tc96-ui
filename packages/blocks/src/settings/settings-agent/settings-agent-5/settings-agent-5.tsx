import { CopyIcon } from '@phosphor-icons/react'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Button } from '@tc96/primitives/button'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsAgentOrderMenu } from '../shared/settings-agent-order-menu'
import { defaultSettingsAgent5Labels } from './labels'
import { SettingsAgent5Skeleton } from './settings-agent-5-skeleton'
import type { SettingsAgent5Props } from './types'

/** A command that wraps between its words, never after the dashes of a flag. */
function CommandLine({ children }: Readonly<{ children: string }>) {
  return (
    <code className="font-mono">
      {children.split(/(\s+)/).map((part, index) =>
        index % 2 === 1 ? (
          part
        ) : (
          <span
            className="inline-block max-w-full wrap-anywhere"
            key={`${index}-${part}`}
          >
            {part}
          </span>
        ),
      )}
    </code>
  )
}

/**
 * Custom arguments of an agent: the arguments in the order the runtime receives
 * them, each with a row menu that edits, moves or removes it, and the resulting
 * command, read-only, with a copy button. Composes `SettingsSection`,
 * `SettingsRow` and `StateSurface`. It takes prepared data, calls the handlers
 * and never fetches, filters or stores anything.
 */
export function SettingsAgent5({
  error,
  onRetry,
  pending,
  args,
  className,
  commandLine,
  labels: labelsProp,
  onAdd,
  onArgumentAction,
  onCopyCommandLine,
}: Readonly<SettingsAgent5Props>) {
  const labels = { ...defaultSettingsAgent5Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAgent5Skeleton />,
  })

  return (
    <div className={cn('flex w-full flex-col gap-8', className)}>
      <SettingsSection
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
          (args.length === 0 ? (
            <StateSurface
              description={labels.emptyDescription}
              kind="empty"
              title={labels.emptyTitle}
            />
          ) : (
            args.map((argument, index) => (
              <SettingsRow
                description={argument.description}
                key={argument.id}
                title={
                  <code className="break-words font-mono">{argument.text}</code>
                }
                trailing={
                  onArgumentAction ? (
                    <SettingsAgentOrderMenu
                      first={index === 0}
                      label={labels.actions(argument.text)}
                      labels={labels}
                      last={index === args.length - 1}
                      onAction={(action) =>
                        onArgumentAction(argument.id, action)
                      }
                    />
                  ) : undefined
                }
              />
            ))
          ))}
      </SettingsSection>
      {loadState ? null : (
        <SettingsSection>
          <SettingsRow
            description={<CommandLine>{commandLine}</CommandLine>}
            title={labels.commandLine}
            trailing={
              onCopyCommandLine ? (
                <Button
                  aria-label={labels.copyCommandLine}
                  onClick={onCopyCommandLine}
                  size="icon-sm"
                  variant="ghost"
                >
                  <CopyIcon aria-hidden="true" />
                </Button>
              ) : undefined
            }
          />
        </SettingsSection>
      )}
    </div>
  )
}

import { CopyIcon, EyeIcon, EyeSlashIcon } from '@phosphor-icons/react'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Button } from '@tc96/primitives/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { cn } from '@tc96/utils'
import { useState } from 'react'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsRowActions } from '../../shared/settings-row-actions'
import { defaultSettingsAgent4Labels } from './labels'
import { SettingsAgent4Skeleton } from './settings-agent-4-skeleton'
import type {
  SettingsAgent4Action,
  SettingsAgent4Labels,
  SettingsAgent4Props,
  SettingsAgent4Variable,
} from './types'

interface VariableRowProps {
  labels: SettingsAgent4Labels
  onCopy?: SettingsAgent4Props['onCopy']
  onReveal?: SettingsAgent4Props['onReveal']
  onVariableAction?: SettingsAgent4Props['onVariableAction']
  variable: SettingsAgent4Variable
}

function VariableRow({
  labels,
  onCopy,
  onReveal,
  onVariableAction,
  variable,
}: Readonly<VariableRowProps>) {
  const [revealed, setRevealed] = useState(false)
  const { id, key, secret = false, value } = variable
  const shown = !secret || (revealed && value !== undefined)
  const revealable = secret && (value !== undefined || onReveal !== undefined)
  const RevealIcon = shown ? EyeSlashIcon : EyeIcon

  return (
    <TableRow>
      <TableCell>
        <code className="font-medium font-mono text-xs">{key}</code>
      </TableCell>
      <TableCell className="w-full">
        <span className="flex min-h-8 items-center gap-1 sm:min-h-7">
          <code className="min-w-0 whitespace-normal break-all font-mono text-muted-foreground text-xs">
            {shown ? (
              value
            ) : (
              <>
                <span aria-hidden="true" className="whitespace-nowrap">
                  ••••••••
                </span>
                <span className="sr-only">{labels.hiddenValue}</span>
              </>
            )}
          </code>
          {revealable ? (
            <Button
              aria-label={shown ? labels.hide(key) : labels.reveal(key)}
              onClick={() => {
                setRevealed(!shown)
                if (!shown && value === undefined) onReveal?.(id)
              }}
              size="icon-sm"
              variant="ghost"
            >
              <RevealIcon aria-hidden="true" />
            </Button>
          ) : null}
          {onCopy ? (
            <Button
              aria-label={labels.copy(key)}
              onClick={() => onCopy(id)}
              size="icon-sm"
              variant="ghost"
            >
              <CopyIcon aria-hidden="true" />
            </Button>
          ) : null}
        </span>
      </TableCell>
      <TableCell className="text-end">
        {onVariableAction ? (
          <SettingsRowActions
            actions={[
              { id: 'edit', label: labels.edit },
              { destructive: true, id: 'remove', label: labels.remove },
            ]}
            label={labels.actions(key)}
            onAction={(action) =>
              onVariableAction(id, action as SettingsAgent4Action)
            }
          />
        ) : null}
      </TableCell>
    </TableRow>
  )
}

/**
 * Environment of an agent: a table of variables with the value, masked when it
 * is a secret, a reveal and a copy button, and a row menu. Composes
 * `SettingsSection`, `Table` and `StateSurface`. It takes prepared data, calls
 * the handlers and never fetches, filters or stores anything; it keeps only
 * which secrets are revealed.
 */
export function SettingsAgent4({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  onAdd,
  onCopy,
  onReveal,
  onVariableAction,
  variables,
}: Readonly<SettingsAgent4Props>) {
  const labels = { ...defaultSettingsAgent4Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAgent4Skeleton />,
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
        (variables.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{labels.columnKey}</TableHead>
                <TableHead>{labels.columnValue}</TableHead>
                <TableHead>
                  <span className="sr-only">{labels.columnActions}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {variables.map((variable) => (
                <VariableRow
                  key={variable.id}
                  labels={labels}
                  onCopy={onCopy}
                  onReveal={onReveal}
                  onVariableAction={onVariableAction}
                  variable={variable}
                />
              ))}
            </TableBody>
          </Table>
        ))}
    </SettingsSection>
  )
}

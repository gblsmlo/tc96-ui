import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { SettingsFields } from '@tc96/patterns/surfaces/settings/composition/settings-fields/settings-fields'
import { SettingsRow } from '@tc96/patterns/surfaces/settings/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/surfaces/settings/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/surfaces/settings/composition/settings-section/settings-section-header'
import { Switch } from '@tc96/primitives/switch'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsSecurity1Labels } from './labels'
import { SettingsSecurity1Skeleton } from './settings-security-1-skeleton'
import type {
  SettingsSecurity1Control,
  SettingsSecurity1Labels,
  SettingsSecurity1Props,
} from './types'

interface ControlRowProps {
  control: SettingsSecurity1Control
  labels: SettingsSecurity1Labels
  onAction?: SettingsSecurity1Props['onAction']
  onCheckedChange?: SettingsSecurity1Props['onCheckedChange']
}

function ControlRow({
  control,
  labels,
  onAction,
  onCheckedChange,
}: Readonly<ControlRowProps>) {
  const isAction = control.actionLabel !== undefined

  return (
    <SettingsRow
      description={control.description}
      trailing={
        <div className="flex items-center gap-3">
          {control.plan ? (
            <Badge variant={control.plan === 'pro' ? 'info' : 'warning'}>
              {labels[control.plan]}
            </Badge>
          ) : null}
          {isAction ? (
            onAction ? (
              <Button
                onClick={() => onAction(control.id)}
                size="sm"
                variant="outline"
              >
                {control.actionLabel}
              </Button>
            ) : null
          ) : (
            <Switch
              aria-label={control.title}
              checked={control.checked ?? false}
              onCheckedChange={(next) => onCheckedChange?.(control.id, next)}
            />
          )}
        </div>
      }
      title={control.title}
    />
  )
}

/**
 * Privacy section: controls rendered as rows, each with a switch or an action button,
 * and an optional Pro or Beta badge. Plain switch rows come from a settings
 * schema; rows with a badge or a button stay as `SettingsRow` slots. Composes
 * `SettingsSection`, `SettingsFields`, `SettingsRow`, `Switch`, `Button` and
 * `Badge`. It takes prepared data, calls the handlers and never fetches, filters
 * or stores anything.
 */
export function SettingsSecurity1({
  error,
  onRetry,
  pending,
  className,
  controls,
  labels: labelsProp,
  onAction,
  onCheckedChange,
}: Readonly<SettingsSecurity1Props>) {
  const labels = { ...defaultSettingsSecurity1Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsSecurity1Skeleton />,
  })
  const isPlainSwitch = (control: SettingsSecurity1Control) =>
    control.actionLabel === undefined && control.plan === undefined
  const schema = {
    defaults: Object.fromEntries(
      controls
        .filter(isPlainSwitch)
        .map((control) => [control.id, control.checked ?? false]),
    ),
    fields: controls.map((control) =>
      isPlainSwitch(control)
        ? ({
            control: 'switch',
            description: control.description,
            id: control.id,
            title: control.title,
          } as const)
        : ({ control: 'slot', id: control.id } as const),
    ),
  }
  const slots = Object.fromEntries(
    controls
      .filter((control) => !isPlainSwitch(control))
      .map((control) => [
        control.id,
        <ControlRow
          control={control}
          key={control.id}
          labels={labels}
          onAction={onAction}
          onCheckedChange={onCheckedChange}
        />,
      ]),
  )

  return (
    <SettingsSection
      className={cn('mx-auto w-full max-w-2xl', className)}
      header={
        <SettingsSectionHeader>
          <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
          <SettingsSectionDescription>
            {labels.description}
          </SettingsSectionDescription>
        </SettingsSectionHeader>
      }
    >
      {loadState ?? (
        <SettingsFields
          onValueChange={(next, { id }) => onCheckedChange?.(id, next[id])}
          schema={schema}
          slots={slots}
          value={schema.defaults}
        />
      )}
    </SettingsSection>
  )
}

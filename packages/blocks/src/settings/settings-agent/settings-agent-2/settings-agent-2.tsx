import { SettingsFields } from '@tc96/patterns/setting-surface/composition/settings-fields/settings-fields'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { cn } from '@tc96/utils'
import { useState } from 'react'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsAgent2Labels } from './labels'
import { SettingsAgent2Skeleton } from './settings-agent-2-skeleton'
import type { SettingsAgent2Props } from './types'

const parseConcurrency = (text: string, max = Number.MAX_SAFE_INTEGER) => {
  const trimmed = text.trim()
  if (!/^\d+$/.test(trimmed)) return null
  const value = Number(trimmed)
  return value >= 1 && value <= max ? value : null
}

/**
 * Execution of an agent: the runtime and the model in selects, and how many
 * tasks run at the same time as a number with its unit, built from a settings
 * schema. Composes `SettingsSection` and `SettingsFields`. It takes prepared
 * data, calls the handlers and never fetches, filters or stores anything; it
 * keeps only whether the typed concurrency was refused.
 */
export function SettingsAgent2({
  error,
  onRetry,
  pending,
  className,
  concurrency,
  errors,
  labels: labelsProp,
  maxConcurrency,
  model,
  models,
  onConcurrencyChange,
  onModelChange,
  onRuntimeChange,
  runtime,
  runtimes,
}: Readonly<SettingsAgent2Props>) {
  const labels = { ...defaultSettingsAgent2Labels, ...labelsProp }
  const [concurrencyRefused, setConcurrencyRefused] = useState(false)
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAgent2Skeleton />,
  })
  const schema = {
    defaults: { concurrency: String(concurrency), model, runtime },
    fields: [
      {
        control: 'select',
        description: labels.runtimeDescription,
        id: 'runtime',
        options: runtimes,
        placeholder: labels.runtimePlaceholder,
        title: labels.runtime,
      },
      {
        control: 'select',
        description: labels.modelDescription,
        id: 'model',
        options: models,
        placeholder: labels.modelPlaceholder,
        title: labels.model,
      },
      {
        control: 'input',
        description: labels.concurrencyDescription,
        id: 'concurrency',
        inputMode: 'numeric',
        title: labels.concurrency,
        unit: labels.concurrencyUnit,
      },
    ],
  } as const
  const disabled = [
    ...(onRuntimeChange ? [] : (['runtime'] as const)),
    ...(onModelChange && models.length > 0 ? [] : (['model'] as const)),
    ...(onConcurrencyChange ? [] : (['concurrency'] as const)),
  ]

  const commitConcurrency = (text: string) => {
    const next = parseConcurrency(text, maxConcurrency)
    setConcurrencyRefused(next === null)
    if (next === null) return
    if (next !== concurrency || errors?.concurrency) onConcurrencyChange?.(next)
  }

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
      {loadState ?? (
        <SettingsFields
          disabled={disabled}
          errors={{
            ...errors,
            concurrency: concurrencyRefused
              ? labels.concurrencyInvalid(maxConcurrency)
              : errors?.concurrency,
          }}
          onValueChange={(next, { id }) => {
            if (id === 'concurrency') commitConcurrency(next.concurrency)
            else if (id === 'runtime' && next.runtime)
              onRuntimeChange?.(next.runtime)
            else if (id === 'model' && next.model) onModelChange?.(next.model)
          }}
          schema={schema}
          value={schema.defaults}
        />
      )}
    </SettingsSection>
  )
}

import { Badge } from '@tc96/ui/badge'
import { PeopleProperty } from '@tc96/ui/patterns/properties/display/people/people-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import {
  DataDate,
  DataOwner,
  DataSelect,
} from '../../shared/properties/data-properties'
import type {
  Legal1FieldContext,
  Legal1StageOption,
} from './contexts/definition'
import type { Legal1RecordBase, Legal1Tone, Legal1ToneText } from './types'

const toneClass: Record<Legal1Tone, string> = {
  danger: 'text-destructive-foreground',
  neutral: 'text-muted-foreground',
  warning: 'text-warning-foreground',
}

interface RecordFieldProps {
  context: Legal1FieldContext
  label: string
  record: Legal1RecordBase
}

export function Legal1StageField({
  context,
  label,
  options = context.stages,
  record,
  value,
}: RecordFieldProps & {
  options?: readonly Legal1StageOption[]
  value: string | null
}) {
  const { onStageChange } = context
  if (value === null) return null
  return (
    <DataSelect<string>
      ariaLabel={label}
      onChange={
        onStageChange && !record.readOnly
          ? (next) => {
              if (next !== value) onStageChange(record.id, next)
            }
          : undefined
      }
      options={options.map((option) => ({
        icon: option.icon,
        label: option.label,
        tone: option.tone,
        value: option.id,
      }))}
      value={value}
      variant="plain"
    />
  )
}

export function Legal1OwnerField({
  context,
  label,
  record,
  value,
}: RecordFieldProps & { value: string | null }) {
  const { labels, onOwnerChange, owners } = context
  return (
    <DataOwner
      ariaLabel={label}
      onChange={
        onOwnerChange && !record.readOnly
          ? (ownerId) => {
              if (ownerId !== value) onOwnerChange(record.id, ownerId)
            }
          : undefined
      }
      owners={owners}
      placeholder={labels.unassigned}
      value={value}
      variant="plain"
    />
  )
}

export function Legal1NumberField({
  context,
  label,
  value,
}: Readonly<{
  context: Legal1FieldContext
  label: string
  value: string | null
}>) {
  const { labels } = context
  return (
    <TextProperty
      ariaLabel={label}
      copyable
      labels={{ copy: labels.copyNumber, fallback: labels.noValue }}
      trailingVisibility="always"
      value={value}
      variant="plain"
    />
  )
}

export function Legal1TextField({
  value,
}: Readonly<{ value: number | string | null }>) {
  if (value === null || value === '') return null
  return (
    <span className="block min-w-0 truncate" title={String(value)}>
      {value}
    </span>
  )
}

export function Legal1ToneTextField({
  value,
}: Readonly<{ value: Legal1ToneText | null }>) {
  if (!value) return null
  return (
    <span
      className={toneClass[value.tone]}
      data-slot="legal-1-tone-text"
      data-tone={value.tone}
    >
      {value.label}
    </span>
  )
}

export function Legal1DateField({
  context,
  label,
  value,
  withTime = false,
}: Readonly<{
  context: Legal1FieldContext
  label: string
  value: string | null
  withTime?: boolean
}>) {
  return (
    <DataDate
      ariaLabel={label}
      fallback={context.labels.noValue}
      locale={context.locale}
      timeZone={context.timeZone}
      value={value}
      variant="plain"
      withTime={withTime}
    />
  )
}

export function Legal1AmountField({
  context,
  value,
}: Readonly<{ context: Legal1FieldContext; value: number | null }>) {
  if (value === null) return null
  return (
    <span className="tabular-nums" data-slot="legal-1-amount">
      {context.formatAmount(value)}
    </span>
  )
}

export function Legal1PeopleField({
  label,
  names,
}: Readonly<{ label: string; names: readonly string[] }>) {
  const unique = [...new Set(names)]
  if (unique.length === 0) return null
  return (
    <PeopleProperty
      ariaLabel={label}
      options={unique.map((name) => ({ label: name, value: name }))}
      readOnly
      value={unique}
      variant="plain"
    />
  )
}

export function Legal1TagsField({
  context,
  record,
  tagIds,
}: Readonly<{
  context: Legal1FieldContext
  record: Legal1RecordBase
  tagIds: readonly string[]
}>) {
  const { labels, onTagsChange, tags, tagsLoading } = context
  if (onTagsChange && !record.readOnly)
    return (
      <TagsProperty
        ariaLabel={labels.tags}
        className="w-auto"
        display="count"
        isLoading={tagsLoading}
        labels={labels.tagPicker}
        onValueChange={(next) => onTagsChange(record.id, [...next])}
        options={tags.map((tag) => ({ label: tag.label, value: tag.id }))}
        placeholder={labels.tagPicker.add}
        value={[...tagIds]}
        variant="badge"
      />
    )
  const options = tags
    .filter((tag) => tagIds.includes(tag.id))
    .map((tag) => ({ label: tag.label, value: tag.id }))
  if (options.length === 0) return null
  return (
    <TagsProperty
      ariaLabel={labels.tags}
      display="count"
      options={options}
      readOnly
      value={options.map((option) => option.value)}
      variant="badge"
    />
  )
}

export function Legal1ArchivedMark({ label }: Readonly<{ label: string }>) {
  return (
    <Badge className="shrink-0" variant="warning">
      {label}
    </Badge>
  )
}

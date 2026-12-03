import { Badge } from '@tc96/ui/badge'
import { PeopleProperty } from '@tc96/ui/patterns/properties/display/people/people-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import {
  DataDate,
  DataOwner,
  DataSelect,
} from '../shared/properties/data-properties'
import type { LegalFieldContext, LegalStageOption } from './contexts/definition'
import type { LegalRecordBase, LegalTone, LegalToneText } from './types'

const toneClass: Record<LegalTone, string> = {
  danger: 'text-destructive-foreground',
  neutral: 'text-muted-foreground',
  warning: 'text-warning-foreground',
}

interface RecordFieldProps {
  context: LegalFieldContext
  label: string
  record: LegalRecordBase
}

/** Renders the stage value of a `Legal` record as a property display. Takes prepared values; it never fetches or edits them. */
export function LegalStageField({
  context,
  label,
  options = context.stages,
  record,
  value,
}: RecordFieldProps & {
  /** Options of the control as `{ id, label }` items. */
  options?: readonly LegalStageOption[]
  /** The current value. */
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

/** Renders the owner value of a `Legal` record as a property display. Takes prepared values; it never fetches or edits them. */
export function LegalOwnerField({
  context,
  label,
  record,
  value,
}: RecordFieldProps & {
  /** The current value. */
  value: string | null
}) {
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

/** Renders the number value of a `Legal` record as a property display. Takes prepared values; it never fetches or edits them. */
export function LegalNumberField({
  context,
  label,
  value,
}: Readonly<{
  /** What the block or part is showing: the context of the record. */
  context: LegalFieldContext
  /** Accessible name of the element. */
  label: string
  /** The current value. */
  value: string | null
}>) {
  const { labels } = context
  return (
    <TextProperty
      ariaLabel={label}
      className="tabular-nums"
      copyable
      labels={{ copy: labels.copyNumber, fallback: labels.noValue }}
      trailingVisibility="always"
      value={value}
      variant="plain"
    />
  )
}

/** Renders the text value of a `Legal` record as a property display. Takes prepared values; it never fetches or edits them. */
export function LegalTextField({
  value,
}: Readonly<{
  /** The current value. */
  value: number | string | null
}>) {
  if (value === null || value === '') return null
  return (
    <span className="block min-w-0 truncate" title={String(value)}>
      {value}
    </span>
  )
}

/** Renders the tone text value of a `Legal` record as a property display. Takes prepared values; it never fetches or edits them. */
export function LegalToneTextField({
  value,
}: Readonly<{
  /** The current value. */
  value: LegalToneText | null
}>) {
  if (!value) return null
  return (
    <span
      className={toneClass[value.tone]}
      data-slot="legal-tone-text"
      data-tone={value.tone}
    >
      {value.label}
    </span>
  )
}

/** Renders the date value of a `Legal` record as a property display. Takes prepared values; it never fetches or edits them. */
export function LegalDateField({
  context,
  label,
  value,
  withTime = false,
}: Readonly<{
  /** What the block or part is showing: the context of the record. */
  context: LegalFieldContext
  /** Accessible name of the element. */
  label: string
  /** The current value. */
  value: string | null
  /** Shows the time after the date. */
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

/** Renders the amount value of a `Legal` record as a property display. Takes prepared values; it never fetches or edits them. */
export function LegalAmountField({
  context,
  value,
}: Readonly<{
  /** What the block or part is showing: the context of the record. */
  context: LegalFieldContext
  /** The current value. */
  value: number | null
}>) {
  if (value === null) return null
  return (
    <span className="tabular-nums" data-slot="legal-amount">
      {context.formatAmount(value)}
    </span>
  )
}

/** Renders the people value of a `Legal` record as a property display. Takes prepared values; it never fetches or edits them. */
export function LegalPeopleField({
  label,
  names,
}: Readonly<{
  /** Accessible name of the element. */
  label: string
  /** Names of the items. */
  names: readonly string[]
}>) {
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

/** Renders the tags value of a `Legal` record as a property display. Takes prepared values; it never fetches or edits them. */
export function LegalTagsField({
  context,
  record,
  tagIds,
}: Readonly<{
  /** What the block or part is showing: the context of the record. */
  context: LegalFieldContext
  /** The record of the row. */
  record: LegalRecordBase
  /** Ids of the tags of the record. */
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

/** Renders the archived mark of a `Legal` record. Takes prepared values and never fetches. */
export function LegalArchivedMark({
  label,
}: Readonly<{
  /** Accessible name of the element. */
  label: string
}>) {
  return (
    <Badge className="shrink-0" variant="warning">
      {label}
    </Badge>
  )
}

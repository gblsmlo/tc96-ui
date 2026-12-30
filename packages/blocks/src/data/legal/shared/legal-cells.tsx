'use client'

import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { createAmountFormatter } from '@tc96/core/helpers/format'
import { CollectionKanbanCard } from '@tc96/patterns/collection/composition/collection-record/collection-kanban-card'
import type {
  CollectionCatalogOption,
  CollectionRecordView,
} from '@tc96/patterns/collection/parts'
import {
  KanbanCardField,
  KanbanCardFieldLabel,
  KanbanCardFieldValue,
} from '@tc96/patterns/kanban-card/components/kanban-card'
import type { PropertyOption } from '@tc96/patterns/properties/core'
import { PeopleProperty } from '@tc96/patterns/properties/display/people/people-property'
import { TagsProperty } from '@tc96/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import { Text } from '@tc96/primitives/text'
import type { ComponentType } from 'react'
import {
  DataDate,
  DataOwner,
  DataSelect,
} from '../../shared/properties/data-properties'
import type {
  LegalPartsOptions,
  LegalRecordBase,
  LegalTone,
  LegalToneText,
} from './types'

const toneClass: Record<LegalTone, string> = {
  danger: 'text-destructive-foreground',
  neutral: 'text-muted-foreground',
  warning: 'text-warning-foreground',
}

const interactiveColumns = new Set([
  'code',
  'number',
  'owner',
  'phase',
  'state',
  'status',
  'tags',
])

type Catalog = readonly CollectionCatalogOption[]

export interface LegalStageOption<T extends string = string> {
  icon?: PropertyOption['icon']
  id: T
  label: string
  tone?: PropertyOption['tone']
}

/** Renders the stage of a legal record as a select; a pick other than the current value calls `onChange`. Read-only without `onChange`. */
export function LegalStageField<T extends string>({
  label,
  onChange,
  options,
  value,
}: Readonly<{
  /** Accessible name of the select. */
  label: string
  /** Called with the stage picked; without it the stage is read-only. */
  onChange?: (value: T) => void
  /** The stages offered, in order. */
  options: readonly LegalStageOption<T>[]
  /** The record's stage; nothing renders without one. */
  value: T | null
}>) {
  if (value === null) return null
  return (
    <DataSelect<T>
      ariaLabel={label}
      onChange={
        onChange
          ? (next) => {
              if (next !== value) onChange(next)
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

/** Renders a value as one truncated line, or nothing when it is empty. */
export function LegalTextField({
  value,
}: Readonly<{
  /** The text; nothing renders when it is empty. */
  value: number | string | null
}>) {
  if (value === null || value === '') return null
  return (
    <Text
      className="block"
      foreground="inherit"
      size="sm"
      truncate
      title={String(value)}
    >
      {value}
    </Text>
  )
}

/** Renders a text in its tone: neutral, warning or danger. */
export function LegalToneTextField({
  value,
}: Readonly<{
  /** The text and its tone; nothing renders without one. */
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

/** Renders an amount in cents in the currency of the parts options. */
export function LegalAmountField({
  currency,
  locale,
  value,
}: Readonly<{
  /** ISO currency code. */
  currency: string
  /** Locale of the number format. */
  locale: string
  /** The amount in cents; nothing renders without one. */
  value: number | null
}>) {
  if (value === null) return null
  return (
    <Text
      className="tabular-nums"
      foreground="inherit"
      size="sm"
      data-slot="legal-amount"
    >
      {createAmountFormatter({ currency, locale }).format(value / 100)}
    </Text>
  )
}

/** Renders a list of names as avatars, each name once. */
export function LegalPeopleField({
  label,
  names,
}: Readonly<{
  /** Accessible name of the list. */
  label: string
  /** The names; a repeated name shows once. */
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

/** Renders the archived badge of a matter. */
export function LegalArchivedMark({
  label,
}: Readonly<{
  /** Text of the badge. */
  label: string
}>) {
  return (
    <StatusBadge className="shrink-0" status="warning">
      {label}
    </StatusBadge>
  )
}

interface LegalCellTexts {
  copyNumber: string
  noValue: string
}

/** Renders the title of a record in the table, with the archived badge when the record is archived. */
export function LegalTitleCell({
  record,
  texts,
}: Readonly<{
  /** The record whose title shows. */
  record: LegalRecordBase & { archived?: boolean }
  /** `archived` is the badge text. */
  texts: { archived: string }
}>) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Text foreground="inherit" size="sm" truncate weight="medium">
        {record.title}
      </Text>
      {record.archived ? <LegalArchivedMark label={texts.archived} /> : null}
    </span>
  )
}

/** Renders the court number of a record, copyable. */
export function LegalNumberCell({
  labels,
  record,
  texts,
}: Readonly<{
  /** `columns.number` names the field. */
  labels: { columns: { number: string } }
  /** The record whose number shows. */
  record: { number: string | null }
  /** The copy button and the empty value texts. */
  texts: LegalCellTexts
}>) {
  return (
    <TextProperty
      ariaLabel={labels.columns.number}
      className="tabular-nums"
      copyable
      labels={{ copy: texts.copyNumber, fallback: texts.noValue }}
      value={record.number}
      variant="plain"
    />
  )
}

/** Renders the clients of a record as avatars. */
export function LegalClientsCell({
  labels,
  record,
}: Readonly<{
  /** `columns.clients` names the list. */
  labels: { columns: { clients: string } }
  /** The record whose clients show. */
  record: { clients: readonly string[] }
}>) {
  return (
    <LegalPeopleField label={labels.columns.clients} names={record.clients} />
  )
}

/** Renders the owner of a record as a person picker; picking another person reports an `edit` of `ownerId`. Read-only when the record is. */
export function LegalOwnerCell({
  catalogs,
  labels,
  record,
  report,
  texts,
}: Readonly<{
  /** `people` holds the owners offered. */
  catalogs: { people?: Catalog }
  /** `columns.owner` names the picker. */
  labels: { columns: { owner: string } }
  /** The record whose owner shows. */
  record: { id: string; ownerId: string | null; readOnly?: boolean }
  /** Reports the `edit` of `ownerId`. */
  report: (action: {
    type: 'edit'
    id: string
    field: 'ownerId'
    value: string
  }) => void
  /** `unassigned` is the placeholder without an owner. */
  texts: { unassigned: string }
}>) {
  return (
    <DataOwner
      ariaLabel={labels.columns.owner}
      onChange={
        record.readOnly
          ? undefined
          : (ownerId) => {
              if (ownerId !== record.ownerId)
                report({
                  field: 'ownerId',
                  id: record.id,
                  type: 'edit',
                  value: ownerId,
                })
            }
      }
      owners={catalogs.people ?? []}
      placeholder={texts.unassigned}
      value={record.ownerId}
      variant="plain"
    />
  )
}

/** Renders a date of a record, with the time when `withTime` is set. */
export function LegalDateField({
  label,
  locale,
  texts,
  timeZone,
  value,
  withTime = false,
}: Readonly<{
  /** Accessible name of the date. */
  label: string
  /** Locale of the date format. */
  locale: string
  /** `noValue` shows without a date. */
  texts: LegalCellTexts
  /** Zone the instant shows in; the viewer's zone without it. */
  timeZone?: string
  /** ISO date or instant. */
  value: string | null
  /** Shows the time with the date. */
  withTime?: boolean
}>) {
  return (
    <DataDate
      ariaLabel={label}
      fallback={texts.noValue}
      locale={locale}
      timeZone={timeZone}
      value={value}
      variant="plain"
      withTime={withTime}
    />
  )
}

/** Renders the tags of a matter as a picker; a change reports an `edit` of `tagIds`. Read-only when the record is. */
export function LegalTagsCell({
  catalogs,
  labels,
  record,
  report,
  texts,
}: Readonly<{
  /** `tags` holds the tags offered. */
  catalogs: { tags?: Catalog }
  /** `columns.tags` names the picker. */
  labels: { columns: { tags: string } }
  /** The record whose tags show. */
  record: { id: string; readOnly?: boolean; tagIds: readonly string[] }
  /** Reports the `edit` of `tagIds`. */
  report: (action: {
    type: 'edit'
    id: string
    field: 'tagIds'
    value: string[]
  }) => void
  /** Texts of the tag picker. */
  texts: {
    tagPicker: {
      add: string
      count: { one: string; other: string }
      empty: string
      loading: string
      remove: string
    }
  }
}>) {
  const tags = catalogs.tags ?? []
  const { tagPicker } = texts
  const pickerLabels = {
    ...tagPicker,
    count: (count: number) =>
      (count === 1 ? tagPicker.count.one : tagPicker.count.other).replace(
        '{count}',
        String(count),
      ),
  }
  if (!record.readOnly)
    return (
      <TagsProperty
        ariaLabel={labels.columns.tags}
        className="w-auto"
        display="count"
        labels={pickerLabels}
        onValueChange={(next) =>
          report({
            field: 'tagIds',
            id: record.id,
            type: 'edit',
            value: [...next],
          })
        }
        options={tags.map((tag) => ({ label: tag.label, value: tag.id }))}
        placeholder={tagPicker.add}
        value={[...record.tagIds]}
        variant="badge"
      />
    )
  const options = tags
    .filter((tag) => record.tagIds.includes(tag.id))
    .map((tag) => ({ label: tag.label, value: tag.id }))
  if (options.length === 0) return null
  return (
    <TagsProperty
      ariaLabel={labels.columns.tags}
      display="count"
      options={options}
      readOnly
      value={options.map((option) => option.value)}
      variant="badge"
    />
  )
}

interface LegalCardProps extends CollectionRecordView {
  groupBy: string | null
  labels: { columns: Readonly<Record<string, string>> }
  options: LegalPartsOptions
  record: LegalRecordBase & { archived?: boolean }
  texts: { archived: string }
  visibleColumns: readonly string[]
}

/** Renders a legal record as a Kanban card: the visible columns except the title and the one the board groups by, and the archived badge of an archived record. */
export function LegalKanbanCard({
  cells,
  groupColumns,
  ...props
}: LegalCardProps & {
  /** The cells of the block, by column id; each gets the card's props. */
  cells: { readonly [id: string]: ComponentType<never> | undefined }
  /** The column each grouping shows, left out of the card while the board groups by it. */
  groupColumns: Readonly<Record<string, string>>
}) {
  const { groupBy, labels, record, texts, visibleColumns } = props
  const grouped = groupBy === null ? undefined : groupColumns[groupBy]
  return (
    <CollectionKanbanCard
      {...props}
      fields={visibleColumns.map((id) => {
        const Cell = cells[id] as ComponentType<LegalCardProps> | undefined
        if (id === 'title' || id === grouped || !Cell) return null
        return (
          <KanbanCardField key={id}>
            <KanbanCardFieldLabel>
              {labels.columns[id] ?? id}
            </KanbanCardFieldLabel>
            <KanbanCardFieldValue interactive={interactiveColumns.has(id)}>
              <Cell {...props} />
            </KanbanCardFieldValue>
          </KanbanCardField>
        )
      })}
      footer={
        record.archived ? <LegalArchivedMark label={texts.archived} /> : null
      }
    />
  )
}

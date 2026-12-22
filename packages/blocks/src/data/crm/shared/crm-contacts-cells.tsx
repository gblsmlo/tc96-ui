'use client'

import { type Icon, IdentificationCardIcon } from '@phosphor-icons/react'
import { CollectionSearchField } from '@tc96/patterns/collection/shared/components/collection-search-field'
import { TagsProperty } from '@tc96/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  DataCollectionListField,
  DataCollectionListRow,
} from '../../shared/collection/data-collection-record-parts'
import type {
  CrmContactsContact,
  CrmContactsOption,
  CrmContactsPartsOptions,
} from './types'

/** What the cells of both contact blocks read, so a cell serves people and companies. */
interface ContactCellProps {
  readonly catalogs: { readonly tags?: readonly CrmContactsOption[] }
  readonly labels: {
    readonly columns: Readonly<Record<'document' | 'phone' | 'tags', string>>
  }
  readonly record: CrmContactsContact
  readonly texts: Readonly<
    Record<'archived' | 'noDocument' | 'noPhone', string>
  >
}

interface ContactRecordProps extends ContactCellProps {
  readonly onSelectedChange?: (selected: boolean) => void
  readonly report: (action: { id: string; type: 'open' }) => void
  readonly selected: boolean
  readonly texts: ContactCellProps['texts'] &
    Readonly<Record<'openRecord' | 'selectRecord', string>>
}

const presentParts = (parts: readonly (string | null | undefined)[]) =>
  parts.filter((part): part is string => Boolean(part))

function CrmContactsArchivedMark({ record, texts }: ContactCellProps) {
  if (!record.archived) return null
  return (
    <span className="shrink-0 text-muted-foreground">{texts.archived}</span>
  )
}

/** Renders the name of a contact, with the archived mark when archived. */
export function CrmContactsNameCell(props: ContactCellProps) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="min-w-0 truncate font-medium">{props.record.name}</span>
      <CrmContactsArchivedMark {...props} />
    </span>
  )
}

/** Renders the phone of a contact, or `texts.noPhone`. */
export function CrmContactsPhoneCell({
  labels,
  record,
  texts,
}: ContactCellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.phone}
      icon={propertyIcons.phone}
      labels={{ fallback: texts.noPhone }}
      value={record.phone}
      variant="plain"
    />
  )
}

/** Renders the CPF or CNPJ of a contact, or `texts.noDocument`. */
export function CrmContactsDocumentCell({
  labels,
  record,
  texts,
}: ContactCellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.document}
      icon={IdentificationCardIcon}
      labels={{ fallback: texts.noDocument }}
      value={record.document}
      variant="plain"
    />
  )
}

/** Renders the tags of a contact as a count badge; nothing without tags. */
export function CrmContactsTagsCell({
  catalogs,
  labels,
  record,
}: ContactCellProps) {
  const options = (catalogs.tags ?? [])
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

/** Renders a contact as a list row: the icon, the name that opens it, the caption, the phone and the tags. */
export function CrmContactsListRow({
  caption,
  icon: RowIcon,
  ...props
}: ContactRecordProps & {
  caption: readonly (string | null | undefined)[]
  icon: Icon
}) {
  const { onSelectedChange, record, report, selected, texts } = props
  return (
    <DataCollectionListRow
      caption={presentParts(caption)}
      fields={
        <>
          <DataCollectionListField className="w-40" columnId="phone">
            <CrmContactsPhoneCell {...props} />
          </DataCollectionListField>
          <DataCollectionListField className="w-20" columnId="tags">
            <CrmContactsTagsCell {...props} />
          </DataCollectionListField>
        </>
      }
      icon={
        <IconFrame shape="rounded" size="sm">
          <RowIcon aria-hidden="true" />
        </IconFrame>
      }
      mark={
        record.archived ? <CrmContactsArchivedMark {...props} /> : undefined
      }
      onOpen={() => report({ id: record.id, type: 'open' })}
      openLabel={texts.openRecord.replace('{label}', record.name)}
      {...(onSelectedChange
        ? {
            selection: {
              checked: selected,
              label: texts.selectRecord.replace('{label}', record.name),
              onCheckedChange: onSelectedChange,
            },
          }
        : {})}
      title={record.name}
    />
  )
}

/** The search field of the toolbar, drawn only when `options.search` is set: it shows that text and reports the `search` event on submit and when emptied. */
export function CrmContactsSearch({
  options,
  report,
  texts,
}: {
  options: CrmContactsPartsOptions
  report: (action: { event: 'search'; payload: string; type: 'event' }) => void
  texts: { readonly search: string }
}) {
  if (options.search === undefined) return null
  return (
    <CollectionSearchField
      label={texts.search}
      onCommit={(search) =>
        report({ event: 'search', payload: search, type: 'event' })
      }
      placeholder={texts.search}
      value={options.search}
    />
  )
}

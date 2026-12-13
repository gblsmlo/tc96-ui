'use client'

import {
  BuildingsIcon,
  type Icon,
  IdentificationCardIcon,
  UserIcon,
} from '@phosphor-icons/react'
import type {
  CollectionCellProps,
  CollectionRecordProps,
  CollectionSlotProps,
} from '@tc96/patterns/collection/parts'
import { CollectionSearchField } from '@tc96/patterns/collection/shared/components/collection-search-field'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  DataCollectionListField,
  DataCollectionListRow,
} from '../shared/collection/data-collection-record-parts'
import type {
  crmCompaniesDefinition,
  crmPeopleDefinition,
} from './crm-contacts-definition'
import type { CrmContactsPartsOptions } from './types'

type PeopleCellProps = CollectionCellProps<
  typeof crmPeopleDefinition,
  CrmContactsPartsOptions
>
type CompaniesCellProps = CollectionCellProps<
  typeof crmCompaniesDefinition,
  CrmContactsPartsOptions
>
type ContactCellProps = CompaniesCellProps | PeopleCellProps
type PeopleRecordProps = CollectionRecordProps<
  typeof crmPeopleDefinition,
  CrmContactsPartsOptions
>
type CompaniesRecordProps = CollectionRecordProps<
  typeof crmCompaniesDefinition,
  CrmContactsPartsOptions
>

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

/** Renders the e-mail of a person, copyable, or `texts.noEmail`. */
export function CrmContactsEmailCell({
  labels,
  record,
  texts,
}: PeopleCellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.email}
      copyable
      icon={propertyIcons.email}
      labels={{ copy: texts.copyEmail, fallback: texts.noEmail }}
      value={record.email}
      variant="plain"
    />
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

/** Renders the sector of a company from the `sectors` catalog, or `texts.noSector`. */
export function CrmContactsSectorCell({
  catalogs,
  labels,
  record,
  texts,
}: CompaniesCellProps) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.sector}
      options={(catalogs.sectors ?? []).map((sector) => ({
        label: sector.label,
        value: sector.id,
      }))}
      placeholder={texts.noSector}
      readOnly
      value={record.sectorId}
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

function CrmContactsListRow({
  caption,
  icon: RowIcon,
  ...props
}: (CompaniesRecordProps | PeopleRecordProps) & {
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

/** Renders a person as a list row: the icon, the name that opens it, the e-mail and CPF as caption, the phone and the tags. */
export function CrmPeopleListRow(props: PeopleRecordProps) {
  return (
    <CrmContactsListRow
      {...props}
      caption={[props.record.email, props.record.document]}
      icon={UserIcon}
    />
  )
}

/** Renders a company as a list row: the icon, the name that opens it, the CNPJ and sector as caption, the phone and the tags. */
export function CrmCompaniesListRow(props: CompaniesRecordProps) {
  const { catalogs, record } = props
  const sector = catalogs.sectors?.find(
    (option) => option.id === record.sectorId,
  )?.label
  return (
    <CrmContactsListRow
      {...props}
      caption={[record.document, sector]}
      icon={BuildingsIcon}
    />
  )
}

/** The search field of the toolbar, drawn only when `options.search` is set: it shows that text and reports the `search` event on submit and when emptied. */
export function CrmContactsSearch({
  options,
  report,
  texts,
}:
  | CollectionSlotProps<typeof crmCompaniesDefinition, CrmContactsPartsOptions>
  | CollectionSlotProps<typeof crmPeopleDefinition, CrmContactsPartsOptions>) {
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

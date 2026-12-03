import { IdentificationCardIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import type {
  CrmContactsContact,
  CrmContactsLabels,
  CrmContactsOption,
  CrmContactsVariant,
} from './types'

export interface CrmContactsRow extends CrmContactsContact {
  email?: string | null
  sectorId?: string | null
}

export interface CrmContactsFieldContext {
  labels: CrmContactsLabels
  onOpen?: (recordId: string) => void
  sectors: readonly CrmContactsOption[]
  tags: readonly CrmContactsOption[]
  variant: CrmContactsVariant
}

interface FieldProps {
  context: CrmContactsFieldContext
  item: CrmContactsRow
}

/** Renders the archived mark of a `CrmContacts` record. Takes prepared values and never fetches. */
export function CrmContactsArchivedMark({ context, item }: FieldProps) {
  if (!item.archived) return null
  return (
    <span className="shrink-0 text-muted-foreground">
      {context.labels.archived}
    </span>
  )
}

/** Renders the name value of a `CrmContacts` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmContactsNameCell({ context, item }: FieldProps) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="min-w-0 truncate font-medium">{item.name}</span>
      <CrmContactsArchivedMark context={context} item={item} />
    </span>
  )
}

/** Renders the email value of a `CrmContacts` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmContactsEmailField({ context, item }: FieldProps) {
  const { labels } = context
  return (
    <TextProperty
      ariaLabel={labels.people.columns.email}
      icon={propertyIcons.email}
      value={item.email ?? null}
      variant="plain"
      copyable
      labels={{ copy: labels.copyEmail, fallback: labels.noEmail }}
    />
  )
}

/** Renders the phone value of a `CrmContacts` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmContactsPhoneField({ context, item }: FieldProps) {
  const { labels, variant } = context
  return (
    <TextProperty
      ariaLabel={labels[variant].columns.phone}
      icon={propertyIcons.phone}
      value={item.phone}
      variant="plain"
      labels={{ fallback: labels.noPhone }}
    />
  )
}

/** Renders the document value of a `CrmContacts` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmContactsDocumentField({ context, item }: FieldProps) {
  const variantLabels = context.labels[context.variant]
  return (
    <TextProperty
      ariaLabel={variantLabels.columns.document}
      icon={IdentificationCardIcon}
      value={item.document}
      variant="plain"
      labels={{ fallback: variantLabels.noDocument }}
    />
  )
}

/** Renders the sector value of a `CrmContacts` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmContactsSectorField({ context, item }: FieldProps) {
  const { labels, sectors } = context
  return (
    <SelectProperty
      ariaLabel={labels.companies.columns.sector}
      options={sectors.map((sector) => ({
        label: sector.label,
        value: sector.id,
      }))}
      placeholder={labels.noSector}
      readOnly
      value={item.sectorId ?? null}
      variant="plain"
    />
  )
}

/** Renders the tags value of a `CrmContacts` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmContactsTagsField({ context, item }: FieldProps) {
  const { labels, tags, variant } = context
  const options = tags
    .filter((tag) => item.tagIds.includes(tag.id))
    .map((tag) => ({ label: tag.label, value: tag.id }))
  if (options.length === 0) return null
  return (
    <TagsProperty
      ariaLabel={labels[variant].columns.tags}
      display="count"
      options={options}
      readOnly
      value={options.map((option) => option.value)}
      variant="badge"
    />
  )
}

export const crmContactsSectorLabel = (
  context: CrmContactsFieldContext,
  item: CrmContactsRow,
): string | null =>
  context.sectors.find((sector) => sector.id === item.sectorId)?.label ?? null

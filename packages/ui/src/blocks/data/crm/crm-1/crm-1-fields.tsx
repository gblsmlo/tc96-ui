import { IdentificationCardIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import type { Crm1Contact, Crm1Labels, Crm1Option, Crm1Variant } from './types'

export interface Crm1Row extends Crm1Contact {
  email?: string | null
  sectorId?: string | null
}

export interface Crm1FieldContext {
  labels: Crm1Labels
  onOpen?: (recordId: string) => void
  sectors: readonly Crm1Option[]
  tags: readonly Crm1Option[]
  variant: Crm1Variant
}

interface FieldProps {
  context: Crm1FieldContext
  item: Crm1Row
}

/** Renders the archived mark of a `Crm1` record. Takes prepared values and never fetches. */
export function Crm1ArchivedMark({ context, item }: FieldProps) {
  if (!item.archived) return null
  return (
    <span className="shrink-0 text-muted-foreground">
      {context.labels.archived}
    </span>
  )
}

/** Renders the name value of a `Crm1` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Crm1NameCell({ context, item }: FieldProps) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="min-w-0 truncate font-medium">{item.name}</span>
      <Crm1ArchivedMark context={context} item={item} />
    </span>
  )
}

/** Renders the email value of a `Crm1` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Crm1EmailField({ context, item }: FieldProps) {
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

/** Renders the phone value of a `Crm1` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Crm1PhoneField({ context, item }: FieldProps) {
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

/** Renders the document value of a `Crm1` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Crm1DocumentField({ context, item }: FieldProps) {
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

/** Renders the sector value of a `Crm1` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Crm1SectorField({ context, item }: FieldProps) {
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

/** Renders the tags value of a `Crm1` record as a property display. Takes prepared values; it never fetches or edits them. */
export function Crm1TagsField({ context, item }: FieldProps) {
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

export const crm1SectorLabel = (
  context: Crm1FieldContext,
  item: Crm1Row,
): string | null =>
  context.sectors.find((sector) => sector.id === item.sectorId)?.label ?? null

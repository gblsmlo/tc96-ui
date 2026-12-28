'use client'

import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { DataOwner } from '../../shared/properties/data-properties'
import { CrmContactName, CrmContactText } from '../shared/crm-contact-cells'
import type { crm4Definition } from './crm-4-definition'

type Crm4CellProps = CollectionCellProps<typeof crm4Definition>

/** Renders the name, with the archived mark when archived. */
export function Crm4NameCell({ record, texts }: Crm4CellProps) {
  return (
    <CrmContactName
      archived={record.archived}
      archivedLabel={texts.archived}
      name={record.name}
    />
  )
}

/** Renders the website of a company, copyable, or `texts.noWebsite`. */
export function Crm4WebsiteCell({ labels, record, texts }: Crm4CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.website}
      copyLabel={texts.copyWebsite}
      fallback={texts.noWebsite}
      value={record.website}
    />
  )
}

/** Renders the phone of a company, copyable, or `texts.noPhone`. */
export function Crm4PhoneCell({ labels, record, texts }: Crm4CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.phone}
      copyLabel={texts.copyPhone}
      fallback={texts.noPhone}
      value={record.phone}
    />
  )
}

/** Renders the LinkedIn address of a company, copyable, or `texts.noLinkedin`. */
export function Crm4LinkedinCell({ labels, record, texts }: Crm4CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.linkedin}
      copyLabel={texts.copyLinkedin}
      fallback={texts.noLinkedin}
      value={record.linkedin}
    />
  )
}

/** Renders where a company is, or `texts.noAddress`. */
export function Crm4AddressCell({ labels, record, texts }: Crm4CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.address}
      fallback={texts.noAddress}
      value={record.address}
    />
  )
}

/** Renders the CNPJ of a company, copyable, or `texts.noDocument`. */
export function Crm4DocumentCell({ labels, record, texts }: Crm4CellProps) {
  return (
    <CrmContactText
      ariaLabel={labels.columns.document}
      copyLabel={texts.copyDocument}
      fallback={texts.noDocument}
      value={record.document}
    />
  )
}

/** Renders the owner of a company; an unarchived one reports an `edit` of `ownerId`. */
export function Crm4OwnerCell({
  catalogs,
  labels,
  record,
  report,
  texts,
}: Crm4CellProps) {
  return (
    <DataOwner
      ariaLabel={labels.columns.owner}
      onChange={
        record.archived
          ? undefined
          : (value) => {
              if (value !== record.ownerId)
                report({ field: 'ownerId', id: record.id, type: 'edit', value })
            }
      }
      owners={catalogs.owners ?? []}
      placeholder={texts.unassigned}
      value={record.ownerId}
    />
  )
}

/** Renders the industry of a company, or `texts.noSector`; an unarchived one reports an `edit` of `sectorId`. */
export function Crm4SectorCell({
  catalogs,
  labels,
  record,
  report,
  texts,
}: Crm4CellProps) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.sector}
      onValueChange={
        record.archived
          ? undefined
          : (value) => {
              if (value !== record.sectorId)
                report({
                  field: 'sectorId',
                  id: record.id,
                  type: 'edit',
                  value,
                })
            }
      }
      options={(catalogs.sectors ?? []).map(({ id, label }) => ({
        label,
        value: id,
      }))}
      placeholder={texts.noSector}
      value={record.sectorId}
      variant="plain"
    />
  )
}

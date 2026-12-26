'use client'

import { BuildingsIcon, ShapesIcon } from '@phosphor-icons/react'
import {
  type CollectionCellProps,
  type CollectionRecordProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { DataCollectionSearch } from '../../shared/collection/data-collection-search'
import {
  CrmContactsDocumentCell,
  CrmContactsListRow,
  CrmContactsNameCell,
  CrmContactsPhoneCell,
  CrmContactsTagsCell,
} from '../shared/crm-contacts-cells'
import { crmContactsIcons } from '../shared/crm-contacts-icons'
import type { CrmContactsPartsOptions } from '../shared/types'
import { crm2Definition } from './crm-2-definition'

/** Renders the sector of a company from the `sectors` catalog, or `texts.noSector`. */
function SectorCell({
  catalogs,
  labels,
  record,
  texts,
}: CollectionCellProps<typeof crm2Definition, CrmContactsPartsOptions>) {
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

/** Renders a company as a list row: the icon, the name that opens it, the CNPJ and sector as caption, the phone and the tags. */
function CompanyListRow(
  props: CollectionRecordProps<typeof crm2Definition, CrmContactsPartsOptions>,
) {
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

export const crm2Parts = defineCollectionParts<
  typeof crm2Definition,
  CrmContactsPartsOptions
>(crm2Definition, {
  cells: {
    name: CrmContactsNameCell,
    phone: CrmContactsPhoneCell,
    document: CrmContactsDocumentCell,
    sector: SectorCell,
    tags: CrmContactsTagsCell,
  },
  icons: { ...crmContactsIcons, sector: ShapesIcon },
  listHeader: { selection: { mediaSize: 32 } },
  options: {},
  records: { list: CompanyListRow },
  slots: { toolbarStart: DataCollectionSearch },
})

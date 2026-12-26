'use client'

import { UserIcon } from '@phosphor-icons/react'
import {
  type CollectionCellProps,
  type CollectionRecordProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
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
import { crm1Definition } from './crm-1-definition'

/** Renders the e-mail of a person, copyable, or `texts.noEmail`. */
function EmailCell({
  labels,
  record,
  texts,
}: CollectionCellProps<typeof crm1Definition, CrmContactsPartsOptions>) {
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

/** Renders a person as a list row: the icon, the name that opens it, the e-mail and CPF as caption, the phone and the tags. */
function PersonListRow(
  props: CollectionRecordProps<typeof crm1Definition, CrmContactsPartsOptions>,
) {
  return (
    <CrmContactsListRow
      {...props}
      caption={[props.record.email, props.record.document]}
      icon={UserIcon}
    />
  )
}

export const crm1Parts = defineCollectionParts<
  typeof crm1Definition,
  CrmContactsPartsOptions
>(crm1Definition, {
  cells: {
    name: CrmContactsNameCell,
    email: EmailCell,
    phone: CrmContactsPhoneCell,
    document: CrmContactsDocumentCell,
    tags: CrmContactsTagsCell,
  },
  icons: crmContactsIcons,
  listHeader: { selection: { mediaSize: 32 } },
  options: {},
  records: { list: PersonListRow },
  slots: { toolbarStart: DataCollectionSearch },
})

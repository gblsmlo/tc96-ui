import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  addressSchema,
  documentsSchema,
  emailActivitySchema,
  recordInfoSchema,
} from '../../shared/record-single/schemas'

export const recordSingleContacts1Schemas = {
  activity: emailActivitySchema,
  groups: {
    address: addressSchema,
    campaigns: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'campaign',
      iconVariant: 'plain',
      labels: {
        add: 'Add to a campaign',
        empty: 'No campaigns yet',
        loading: 'Loading campaigns',
      },
      title: 'Campaigns',
    }),
    documents: documentsSchema,
    record: recordInfoSchema,
  },
  properties: defineRecordProperties({
    properties: [
      { icon: 'phone', id: 'phone', kind: 'phone', label: 'Phone' },
      { icon: 'email', id: 'email', kind: 'email', label: 'Email' },
      {
        allowEmpty: true,
        icon: 'company',
        id: 'company',
        kind: 'select',
        label: 'Company',
        placeholder: 'No linked company',
        searchable: true,
      },
      {
        copyable: true,
        icon: 'number',
        id: 'taxId',
        kind: 'text',
        label: 'Tax ID',
      },
      {
        icon: 'tags',
        display: 'count',
        id: 'tags',
        kind: 'tags',
        label: propertyLabels.tags,
      },
    ],
  }),
}

export type RecordSingleContacts1Schemas = typeof recordSingleContacts1Schemas

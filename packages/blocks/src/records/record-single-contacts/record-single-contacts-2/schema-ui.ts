import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  addressSchema,
  documentsSchema,
  emailActivitySchema,
  recordInfoSchema,
} from '../../shared/record-single/schemas'

export const recordSingleContacts2Schemas = {
  activity: emailActivitySchema,
  groups: {
    address: addressSchema,
    documents: documentsSchema,
    leads: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'lead',
      iconVariant: 'plain',
      labels: {
        add: 'New lead',
        empty: 'No leads yet',
        loading: 'Loading leads',
      },
      title: 'Leads',
    }),
    people: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'person',
      labels: {
        add: 'Link a person',
        empty: 'No linked person',
        loading: 'Loading people',
      },
      title: 'People',
    }),
    record: recordInfoSchema,
  },
  properties: defineRecordProperties({
    properties: [
      {
        copyable: true,
        icon: 'number',
        id: 'taxId',
        kind: 'text',
        label: 'Tax ID',
      },
      { icon: 'phone', id: 'phone', kind: 'phone', label: 'Phone' },
      { icon: 'email', id: 'email', kind: 'email', label: 'Email' },
      {
        icon: 'person',
        id: 'owner',
        kind: 'person',
        label: propertyLabels.owner,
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

export type RecordSingleContacts2Schemas = typeof recordSingleContacts2Schemas

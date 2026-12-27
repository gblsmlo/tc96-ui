import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  addressSchema,
  contractsSchema,
  documentsSchema,
  feesSchema,
  installmentsSchema,
  leadsSchema,
  moneySchema,
  recordInfoSchema,
  recordSingleActivitySchema,
} from '../../shared/record-single/schemas'

export const recordSingleContacts2Schemas = {
  activity: recordSingleActivitySchema,
  groups: {
    address: addressSchema,
    contracts: contractsSchema,
    documents: documentsSchema,
    fees: feesSchema,
    installments: installmentsSchema,
    leads: leadsSchema,
    money: moneySchema,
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

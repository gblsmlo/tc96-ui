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

export const recordSingleContacts1Schemas = {
  activity: recordSingleActivitySchema,
  groups: {
    address: addressSchema,
    companies: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'company',
      labels: {
        add: 'Link a company',
        empty: 'No linked company',
        loading: 'Loading companies',
      },
      title: 'Companies',
    }),
    contracts: contractsSchema,
    documents: documentsSchema,
    fees: feesSchema,
    installments: installmentsSchema,
    leads: leadsSchema,
    money: moneySchema,
    record: recordInfoSchema,
  },
  properties: defineRecordProperties({
    properties: [
      { icon: 'phone', id: 'phone', kind: 'phone', label: 'Phone' },
      { icon: 'email', id: 'email', kind: 'email', label: 'Email' },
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

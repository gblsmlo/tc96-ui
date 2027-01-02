import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'
import { casesGroupSchema } from '../shared/schemas'

const empty = emptyValueLabels.display

export const recordSingleFinance3Schemas = {
  activity: emailActivitySchema,
  groups: {
    cases: casesGroupSchema,
    documents: documentsRecordGroupSchema,
    movements: defineRecordGroup({
      add: {
        items: [
          { icon: 'moneyIn', id: 'received', label: 'Money received' },
          { icon: 'moneyOut', id: 'transfer', label: 'Payout to client' },
        ],
      },
      display: 'list',
      icon: 'moneyIn',
      iconVariant: 'plain',
      labels: {
        add: 'New movement',
        empty: 'No movements yet',
        loading: 'Loading movements',
      },
      title: 'Movements',
    }),
    record: infoRecordGroupSchema,
  },
  properties: defineRecordProperties({
    properties: [
      {
        icon: 'client',
        id: 'beneficiary',
        kind: 'text',
        label: 'Beneficiary',
        placeholder: empty('Beneficiary'),
      },
      {
        copyable: true,
        icon: 'pix',
        id: 'pixKey',
        kind: 'text',
        label: 'Pix key',
        placeholder: 'No Pix key',
      },
      {
        icon: 'account',
        id: 'bank',
        kind: 'text',
        label: 'Bank',
        placeholder: empty('Bank'),
      },
      {
        copyable: true,
        icon: 'number',
        id: 'account',
        kind: 'text',
        label: propertyLabels.account,
        placeholder: empty(propertyLabels.account),
      },
      {
        icon: 'person',
        id: 'owner',
        kind: 'person',
        label: propertyLabels.owner,
        placeholder: empty(propertyLabels.owner),
      },
      {
        display: 'count',
        icon: 'tags',
        id: 'tags',
        kind: 'tags',
        label: propertyLabels.tags,
      },
    ],
  }),
}

export type RecordSingleFinance3Schemas = typeof recordSingleFinance3Schemas

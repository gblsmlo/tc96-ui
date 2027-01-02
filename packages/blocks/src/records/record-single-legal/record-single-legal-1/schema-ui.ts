import { defineActivity } from '@tc96/patterns/activity/core'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { lawsuitRecordGroupSchema } from '../../shared/record-group/fields/lawsuit-schema-ui'
import {
  activityViewLabelsSchema,
  activityViewSchema,
  moneyFields,
} from '../../shared/record-single/schemas'
import { lawsuitRecordPropertiesSchema } from '../../shared/record-properties/lawsuit-schema-ui'

export const recordSingleLegal1Schemas = {
  activity: defineActivity({
    ...activityViewSchema,
    connectors: [
      { icon: 'publication', id: 'publications', label: 'Court gazette' },
    ],
    connectorStates: [
      { category: 'blocked', id: 'undecided', label: 'Not decided' },
      { category: 'done', id: 'decided', label: 'Decided' },
    ],
    labels: {
      ...activityViewLabelsSchema,
      kind: {
        action: 'Court events and changes',
        comment: 'Comments',
        connector: 'Publications',
      },
    },
  }),
  groups: {
    documents: documentsRecordGroupSchema,
    lawsuit: lawsuitRecordGroupSchema,
    money: defineRecordGroup({
      display: 'fields',
      fields: [
        ...moneyFields,
        {
          currency: 'USD',
          id: 'expenses',
          kind: 'money',
          label: 'Expenses',
          readOnly: true,
        },
        {
          currency: 'USD',
          id: 'refundable',
          kind: 'money',
          label: 'To refund',
          readOnly: true,
        },
      ],
      labels: { empty: 'No amounts yet', loading: 'Loading amounts' },
      title: 'Money',
    }),
    parties: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'person',
      iconVariant: 'plain',
      labels: {
        add: 'New party or appeal',
        empty: 'No parties yet',
        loading: 'Loading parties',
      },
      title: 'Parties and appeals',
    }),
    record: infoRecordGroupSchema,
  },
  properties: lawsuitRecordPropertiesSchema,
}

export type RecordSingleLegal1Schemas = typeof recordSingleLegal1Schemas

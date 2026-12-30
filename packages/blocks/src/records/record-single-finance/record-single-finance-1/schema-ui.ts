import { defineActivity } from '@tc96/patterns/activity/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import {
  activityViewLabelsSchema,
  activityViewSchema,
} from '../../shared/record-single/schemas'
import { casesGroupSchema, clientGroupSchema } from '../shared/schemas'
import { financeEntryRecordPropertiesSchema } from '../../shared/record-properties/finance-entry-schema-ui'

export const recordSingleFinance1Schemas = {
  activity: defineActivity({
    comment: activityViewSchema.comment,
    filters: [{ allLabel: 'All', id: 'actor', label: 'Who' }],
    groupBy: {
      default: 'none',
      label: 'Group by',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Day', value: 'day' },
        { label: 'Person', value: 'actor' },
      ],
    },
    labels: activityViewLabelsSchema,
    sort: activityViewSchema.sort,
    version: activityViewSchema.version,
  }),
  groups: {
    case: casesGroupSchema,
    charge: defineRecordGroup({
      display: 'fields',
      fields: [
        { id: 'status', kind: 'badge', label: propertyLabels.status },
        {
          id: 'lastContact',
          kind: 'text',
          label: 'Last contact',
          readOnly: true,
        },
        { id: 'failedOn', kind: 'date', label: 'Failed on', readOnly: true },
        { id: 'contract', kind: 'slot', label: propertyLabels.contract },
      ],
      labels: { loading: 'Loading charge' },
      title: 'Charge and contract',
    }),
    client: clientGroupSchema,
    documents: defineRecordGroup({
      ...documentsRecordGroupSchema,
      actions: [
        { icon: 'download', id: 'download', label: 'Download' },
        { icon: 'rename', id: 'rename', label: 'Rename' },
        { icon: 'pin', id: 'pin', label: 'Pin' },
        { icon: 'unpin', id: 'unpin', label: 'Unpin' },
        { destructive: true, icon: 'delete', id: 'delete', label: 'Delete' },
      ],
    }),
    expected: defineRecordGroup({
      display: 'list',
      icon: 'amount',
      iconVariant: 'plain',
      labels: {
        empty: 'Nothing expected',
        loading: 'Loading expected fees',
      },
      title: 'Expected fees',
    }),
    installments: defineRecordGroup({
      actions: [
        { icon: 'settle', id: 'settle', label: 'Record payment' },
        { icon: 'contact', id: 'contact', label: 'Collect' },
        { icon: 'charge', id: 'issueCharge', label: 'Issue charge' },
        { icon: 'reissue', id: 'reissueCharge', label: 'Reissue charge' },
        { icon: 'email', id: 'receipt', label: 'Send receipt' },
        {
          destructive: true,
          icon: 'refund',
          id: 'reverse',
          label: 'Reverse payment',
        },
      ],
      display: 'list',
      icon: 'installment',
      iconVariant: 'plain',
      labels: {
        empty: 'No installments',
        loading: 'Loading installments',
      },
      title: 'Installments',
    }),
    record: infoRecordGroupSchema,
  },
  properties: financeEntryRecordPropertiesSchema,
}

export type RecordSingleFinance1Schemas = typeof recordSingleFinance1Schemas

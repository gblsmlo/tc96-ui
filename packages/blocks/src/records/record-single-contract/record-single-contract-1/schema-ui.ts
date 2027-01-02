import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { installmentsRecordGroupSchema } from '../../shared/record-group/list/installments-schema-ui'
import { legalAssociationsRecordGroupSchema } from '../../shared/record-group/list/legal-associations-schema-ui'
import { feesRecordGroupSchema } from '../../shared/record-group/metrics/fees-schema-ui'
import { contractRecordPropertiesSchema } from '../../shared/record-properties/contract-schema-ui'
import {
  settledOption,
  stateSchemaOptions,
} from '../../shared/record-properties/options'
import { emailActivitySchema } from '../../shared/record-single/schemas'

export const recordSingleContract1Schemas = {
  activity: emailActivitySchema,
  groups: {
    associations: defineRecordGroup({
      ...legalAssociationsRecordGroupSchema,
      add: {
        items: [{ icon: 'case', id: 'case', label: propertyLabels.case }],
      },
    }),
    costs: defineRecordGroup({
      actions: [
        { icon: 'open', id: 'open', label: 'Open cost' },
        {
          icon: 'status',
          id: 'status',
          label: propertyLabels.status,
          options: [...stateSchemaOptions(['open']), settledOption],
        },
        { icon: 'contact', id: 'contact', label: 'Collect' },
        { icon: 'email', id: 'receipt', label: 'Send receipt' },
      ],
      add: {
        items: [
          { icon: 'moneyOut', id: 'expense', label: 'Expense' },
          {
            icon: 'refund',
            id: 'reimbursement',
            label: 'Expense reimbursement',
          },
        ],
      },
      display: 'list',
      icon: 'moneyOut',
      iconVariant: 'plain',
      labels: {
        add: 'New cost',
        empty: 'No costs yet',
        loading: 'Loading costs',
      },
      sections: [
        { collapsible: false, count: false, id: 'expenses', label: 'Expenses' },
        {
          collapsible: false,
          count: false,
          id: 'reimbursements',
          label: 'Reimbursements',
        },
      ],
      title: 'Costs',
    }),
    fees: feesRecordGroupSchema,
    installments: installmentsRecordGroupSchema,
    record: infoRecordGroupSchema,
  },
  properties: contractRecordPropertiesSchema,
}

export type RecordSingleContract1Schemas = typeof recordSingleContract1Schemas

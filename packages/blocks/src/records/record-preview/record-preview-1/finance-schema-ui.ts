import { defineRecordPreview } from '@tc96/patterns/records/record-preview/core'
import { financeRecordGroupSchema as feesRecordGroupSchema } from '../../shared/record-group/fields/finance-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { financeRecordGroupSchema as entriesRecordGroupSchema } from '../../shared/record-group/list/finance-schema-ui'

export const recordPreview1FinanceSchema = defineRecordPreview({
  display: 'groups',
  labels: { fallbackTitle: 'Contract', loading: 'Loading contract' },
  sections: [
    { group: feesRecordGroupSchema, id: 'fees', kind: 'group' },
    { group: entriesRecordGroupSchema, id: 'entries', kind: 'group' },
    { group: infoRecordGroupSchema, id: 'info', kind: 'group' },
  ],
})

export type RecordPreview1FinanceSchema = typeof recordPreview1FinanceSchema

import { defineRecordPreview } from '@tc96/ui/patterns/record-preview/core'
import { financeRecordGroupSchema as feesRecordGroupSchema } from '../../shared/record-group/fields/finance-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { financeRecordGroupSchema as entriesRecordGroupSchema } from '../../shared/record-group/list/finance-schema-ui'

export const financeRecordPreviewSchema = defineRecordPreview({
  display: 'groups',
  labels: { fallbackTitle: 'Contrato', loading: 'Carregando contrato' },
  sections: [
    { group: feesRecordGroupSchema, id: 'fees', kind: 'group' },
    { group: entriesRecordGroupSchema, id: 'entries', kind: 'group' },
    { group: infoRecordGroupSchema, id: 'info', kind: 'group' },
  ],
})

export type FinanceRecordPreviewSchema = typeof financeRecordPreviewSchema

import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup1FinanceSchema = defineRecordGroup({
  align: 'between',
  display: 'fields',
  fields: [
    { id: 'contracted', kind: 'text', label: 'Contratado' },
    { id: 'received', kind: 'text', label: 'Recebido' },
    { id: 'receivable', kind: 'text', label: 'A receber' },
    { id: 'standing', kind: 'badge', label: propertyLabels.status },
  ],
  labels: { empty: 'Nenhum valor ainda', loading: 'Carregando valores' },
  title: 'Honorários',
})

export type RecordGroup1FinanceSchema = typeof recordGroup1FinanceSchema

import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import { defineRecordGroup } from '@tc96/ui/patterns/record-group/core'

export const financeRecordGroupSchema = defineRecordGroup({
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

export type FinanceRecordGroupSchema = typeof financeRecordGroupSchema

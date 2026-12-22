import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup1IndicatorsSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    { icon: 'status', id: 'risk', kind: 'badge', label: 'Risco' },
    { icon: 'due', id: 'sla', kind: 'badge', label: 'SLA' },
    { icon: 'phase', id: 'health', kind: 'badge', label: 'Saúde' },
    {
      icon: 'priority',
      id: 'priority',
      kind: 'badge',
      label: propertyLabels.priority,
    },
  ],
  labels: { empty: 'Nenhum sinal ainda', loading: 'Carregando sinais' },
  title: 'Sinais',
})

export type RecordGroup1IndicatorsSchema = typeof recordGroup1IndicatorsSchema

import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup3MetricsSchema = defineRecordGroup({
  display: 'metrics',
  metrics: [
    { icon: 'client', id: 'leads', label: 'Leads' },
    { icon: 'phase', id: 'conversion', label: 'Conversão' },
    { icon: 'status', id: 'success', label: 'Êxito' },
    { icon: 'amount', id: 'revenue', label: 'Receita' },
  ],
  labels: {
    empty: 'Nenhum indicador ainda',
    loading: 'Carregando indicadores',
  },
  title: 'Indicadores',
})

export type RecordGroup3MetricsSchema = typeof recordGroup3MetricsSchema

import { defineRecordGroup } from '@tc96/ui/patterns/record-group/core'

export const metricsRecordGroupSchema = defineRecordGroup({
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

export type MetricsRecordGroupSchema = typeof metricsRecordGroupSchema

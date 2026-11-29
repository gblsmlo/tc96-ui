import {
  HandshakeIcon,
  PercentIcon,
  SealCheckIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import type {
  RecordGroupMetrics1Labels,
  RecordGroupMetrics1Metric,
} from '@tc96/ui/blocks/application/record-group/metrics/record-group-metrics-1'
import { shellLabels } from './shell.tsx'

export const pipelineMetrics: readonly RecordGroupMetrics1Metric[] = [
  {
    icon: UsersIcon,
    id: 'leads',
    label: 'Leads',
    progress: { max: 120, value: 84 },
    target: 'de 120 planejados',
    value: 84,
  },
  { icon: PercentIcon, id: 'conversion', label: 'Conversão', value: '18,5%' },
  {
    icon: SealCheckIcon,
    id: 'success',
    label: 'Sucesso',
    target: 'vendas',
    value: 12,
  },
  {
    icon: HandshakeIcon,
    id: 'negotiation',
    label: 'Em negociação',
    value: 9,
  },
]

export const indicatorLabels: Partial<RecordGroupMetrics1Labels> = {
  ...shellLabels,
  empty: 'Nenhum indicador ainda',
  loading: 'Carregando indicadores',
  title: 'Indicadores',
}

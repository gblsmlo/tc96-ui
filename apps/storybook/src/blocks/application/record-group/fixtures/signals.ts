import {
  FlagIcon,
  HeartbeatIcon,
  LightningIcon,
  ShieldWarningIcon,
  TimerIcon,
} from '@phosphor-icons/react'
import type {
  RecordGroupIndicators1Indicator,
  RecordGroupIndicators1Labels,
} from '@tc96/ui/blocks/application/record-group/indicators/record-group-indicators-1'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import { shellLabels } from './shell.tsx'

export const signalsLabels: Partial<RecordGroupIndicators1Labels> = {
  ...shellLabels,
  empty: 'Nenhum sinal ainda',
  loading: 'Carregando sinais',
  title: 'Sinais',
}

export const signals: readonly RecordGroupIndicators1Indicator[] = [
  {
    icon: ShieldWarningIcon,
    id: 'risk',
    label: 'Risco',
    tone: 'danger',
    value: 'Alto',
  },
  {
    hint: 'vence em 2 dias',
    icon: TimerIcon,
    id: 'sla',
    label: 'SLA',
    tone: 'warning',
    value: 'Em risco',
  },
  {
    icon: HeartbeatIcon,
    id: 'health',
    label: 'Saúde',
    tone: 'success',
    value: 'Boa',
  },
  {
    icon: LightningIcon,
    id: 'urgency',
    label: 'Urgência',
    tone: 'warning',
    value: 'Média',
  },
  {
    icon: FlagIcon,
    id: 'priority',
    label: propertyLabels.priority,
    tone: 'neutral',
    value: 'Normal',
  },
]

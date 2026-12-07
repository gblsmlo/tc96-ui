import { priorityLabels } from '@tc96/ui/lib/vocabulary'
import { defineRecordGroup } from '@tc96/ui/patterns/record-group/core'

export const leadRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'category',
      id: 'interest',
      kind: 'select',
      label: 'Interesse',
      options: [
        { label: 'Revisional bancária', value: 'banking' },
        { label: 'Família', value: 'family' },
        { label: 'Trabalhista', value: 'labor' },
      ],
      placeholder: 'Sem interesse',
    },
    {
      icon: 'priority',
      id: 'urgency',
      kind: 'select',
      label: 'Urgência',
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label: priorityLabels.urgent,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: priorityLabels.high,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label: priorityLabels.medium,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: priorityLabels.low,
          value: 'low',
        },
      ],
      placeholder: 'Sem urgência',
    },
  ],
  labels: { empty: 'Nenhum dado da etapa ainda', loading: 'Carregando etapa' },
  title: 'Novo Lead',
})

export type LeadRecordGroupSchema = typeof leadRecordGroupSchema

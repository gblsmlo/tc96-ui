import { emptyValueLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

const empty = emptyValueLabels.display

export const lawsuitRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'case',
      id: 'justice',
      kind: 'select',
      label: 'Justiça',
      options: [
        { label: 'Estadual', value: 'state' },
        { label: 'Federal', value: 'federal' },
        { label: 'Trabalho', value: 'labor' },
      ],
      placeholder: empty('Justiça'),
    },
    {
      icon: 'case',
      id: 'court',
      kind: 'text',
      label: 'Tribunal',
      placeholder: empty('Tribunal'),
    },
    {
      icon: 'phase',
      id: 'instance',
      kind: 'text',
      label: 'Instância',
      placeholder: empty('Instância'),
    },
    {
      icon: 'case',
      id: 'jurisdiction',
      kind: 'text',
      label: 'Juízo',
      placeholder: empty('Juízo'),
    },
    {
      icon: 'case',
      id: 'division',
      kind: 'text',
      label: 'Vara',
      placeholder: empty('Vara'),
    },
    {
      icon: 'location',
      id: 'venue',
      kind: 'text',
      label: 'Foro',
      placeholder: empty('Foro'),
    },
    {
      icon: 'type',
      id: 'actionClass',
      kind: 'text',
      label: 'Ação',
      placeholder: empty('Ação'),
    },
    {
      icon: 'type',
      id: 'subject',
      kind: 'text',
      label: 'Objeto',
      placeholder: empty('Objeto'),
    },
    {
      icon: 'amount',
      id: 'claimAmount',
      kind: 'text',
      label: 'Valor',
      placeholder: empty('Valor'),
      readOnly: true,
    },
  ],
  labels: { loading: 'Carregando informações do processo' },
  title: 'Informações do processo',
})

export type LawsuitRecordGroupSchema = typeof lawsuitRecordGroupSchema

import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

const empty = emptyValueLabels.display

export const matterRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      copyable: true,
      icon: 'case',
      id: 'number',
      kind: 'text',
      label: 'Número',
      placeholder: empty('Número'),
    },
    {
      icon: 'phase',
      id: 'phase',
      kind: 'select',
      label: propertyLabels.phase,
      placeholder: empty(propertyLabels.phase),
    },
    {
      icon: 'category',
      id: 'area',
      kind: 'select',
      label: 'Área',
      options: [
        { label: 'Cível', value: 'civil' },
        { label: 'Consumidor', value: 'consumer' },
        { label: 'Societário', value: 'corporate' },
        { label: 'Trabalhista', value: 'labor' },
        { label: 'Tributário', value: 'tax' },
      ],
      placeholder: empty('Área'),
    },
    {
      icon: 'contract',
      id: 'contract',
      kind: 'select',
      label: propertyLabels.contract,
      placeholder: empty(propertyLabels.contract),
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: empty(propertyLabels.owner),
    },
    {
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
      placeholder: empty(propertyLabels.tags),
    },
  ],
  labels: { loading: 'Carregando propriedades' },
  title: 'Propriedades',
})

export type MatterRecordGroupSchema = typeof matterRecordGroupSchema

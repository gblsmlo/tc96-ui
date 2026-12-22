import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup2ActivitySchema = defineRecordGroup({
  display: 'list',
  filters: [
    {
      allLabel: 'Todos',
      id: 'kind',
      label: propertyLabels.type,
      options: [
        { label: 'Criação', value: 'create' },
        { label: 'Alteração', value: 'update' },
        { label: 'Automação', value: 'automation' },
      ],
    },
  ],
  icon: 'phase',
  labels: {
    add: 'Registrar atividade',
    empty: 'Nenhuma atividade ainda',
    loading: 'Carregando atividades',
  },
  sortOptions: [
    { label: 'Mais recentes', value: 'newest' },
    { label: 'Mais antigas', value: 'oldest' },
  ],
  title: 'Atividade',
})

export type RecordGroup2ActivitySchema = typeof recordGroup2ActivitySchema

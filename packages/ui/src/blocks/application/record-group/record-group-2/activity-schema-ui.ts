import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import { defineRecordGroup } from '@tc96/ui/patterns/record-group/core'

export const activityRecordGroupSchema = defineRecordGroup({
  display: 'list',
  filters: [
    {
      allLabel: 'Todos os tipos',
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

export type ActivityRecordGroupSchema = typeof activityRecordGroupSchema

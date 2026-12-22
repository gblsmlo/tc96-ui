import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup2LeadSchema = defineRecordGroup({
  display: 'list',
  filters: [
    {
      allLabel: 'Todos os status',
      id: 'status',
      label: propertyLabels.status,
      options: [
        { label: stateLabels.open, value: 'open' },
        { label: stateLabels.won, value: 'won' },
        { label: stateLabels.lost, value: 'lost' },
      ],
    },
  ],
  icon: 'client',
  labels: {
    add: 'Novo lead',
    empty: 'Nenhum lead ainda',
    loading: 'Carregando leads',
  },
  sortOptions: [
    { label: 'Mais recentes', value: 'recent' },
    { label: 'Nome', value: 'name' },
  ],
  title: 'Leads',
})

export type RecordGroup2LeadSchema = typeof recordGroup2LeadSchema

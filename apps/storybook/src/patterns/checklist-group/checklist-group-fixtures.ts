import {
  authorOptions,
  checklistItems,
} from '../checklist/checklist-fixtures.tsx'

export const checklistGroupArgs = {
  ariaLabel: 'Etapas',
  authorOptions,
  items: checklistItems,
  newItemTitle: '',
}

export const statusFilter = {
  filterLabel: 'Filtros',
  filters: [
    {
      allLabel: 'Todas',
      id: 'status',
      label: 'Status',
      options: [
        { label: 'Abertas', value: 'open' },
        { label: 'Concluídas', value: 'done' },
      ],
    },
  ],
  filterValues: {},
  label: 'Filtrar etapas',
}

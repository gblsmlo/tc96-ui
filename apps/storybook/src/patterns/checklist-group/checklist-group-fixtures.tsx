import type { ChecklistGroupProps } from '@tc96/patterns'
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

export const checklistGroupControls = {
  include: [
    'ariaLabel',
    'title',
    'addLabel',
    'density',
    'readOnly',
    'creating',
    'emptyState',
    'showAddAction',
    'chevron',
    'newItemPlaceholder',
    'locale',
    'timeZone',
  ] satisfies (keyof ChecklistGroupProps)[],
}

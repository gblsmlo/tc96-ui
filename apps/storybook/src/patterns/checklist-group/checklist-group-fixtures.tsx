import { ChecklistGroup, type ChecklistGroupProps } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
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

export const ChecklistGroupBeforeButton = (
  props: Readonly<ChecklistGroupProps>,
) => (
  <div className="grid justify-items-start gap-4">
    <ChecklistGroup {...props} />
    <Button>Salvar</Button>
  </div>
)

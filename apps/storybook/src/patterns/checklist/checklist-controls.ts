import type { ChecklistDensity, ChecklistVariant } from '@tc96/ui/patterns'

export interface ChecklistControls {
  addLabel: string
  author: boolean
  creating: boolean
  deleteButton: boolean
  density: ChecklistDensity
  dueDate: boolean
  empty: boolean
  feedback: string
  filter: boolean
  openable: boolean
  readOnly: boolean
  title: string
  variant: ChecklistVariant
}

export const checklistControlArgs: ChecklistControls = {
  addLabel: 'Adicionar etapas',
  author: true,
  creating: false,
  deleteButton: true,
  density: 'md',
  dueDate: true,
  empty: false,
  feedback: '',
  filter: true,
  openable: false,
  readOnly: false,
  title: 'Etapas',
  variant: 'complete',
}

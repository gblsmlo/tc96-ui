import type {
  ChecklistDensity,
  ChecklistGroupProps,
  ChecklistVariant,
} from '@tc96/patterns'

export interface ChecklistControls {
  author: boolean
  creating: boolean
  deleteButton: boolean
  density: ChecklistDensity
  dueDate: boolean
  empty: boolean
  feedback: string
  openable: boolean
  readOnly: boolean
  title: string
  variant: ChecklistVariant
}

export const checklistControlArgs: ChecklistControls = {
  author: true,
  creating: false,
  deleteButton: true,
  density: 'md',
  dueDate: true,
  empty: false,
  feedback: '',
  openable: false,
  readOnly: false,
  title: 'Etapas',
  variant: 'card',
}

export interface ChecklistGroupControls
  extends Omit<ChecklistControls, 'variant'> {
  addLabel: string
  emptyState: NonNullable<ChecklistGroupProps['emptyState']>
  filter: boolean
}

export const checklistGroupControlArgs: ChecklistGroupControls = {
  addLabel: 'Adicionar etapas',
  author: true,
  creating: false,
  deleteButton: true,
  density: 'md',
  dueDate: true,
  empty: false,
  emptyState: 'draft',
  feedback: '',
  filter: true,
  openable: false,
  readOnly: false,
  title: 'Etapas',
}

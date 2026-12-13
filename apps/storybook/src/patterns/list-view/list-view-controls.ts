import type { CollectionDensity } from '@tc96/patterns'

export type ListSelection = 'none' | 'checkbox' | 'icon'

export interface ListControls {
  action: boolean
  addAction: boolean
  collapseEmptyGroups: boolean
  density: CollectionDensity
  description: boolean
  empty: boolean
  emptyGroupLabel: string
  emptyMessage: string
  field: boolean
  groupIcon: boolean
  grouped: boolean
  header: boolean
  iconButton: boolean
  interactive: boolean
  leading: boolean
  loading: boolean
  selection: ListSelection
  separated: boolean
  trigger: boolean
}

export const listControlArgs: ListControls = {
  action: true,
  addAction: false,
  collapseEmptyGroups: false,
  density: 'medium',
  description: true,
  empty: false,
  emptyGroupLabel: 'Nenhum registro neste grupo.',
  emptyMessage: 'Nenhum registro para exibir.',
  field: true,
  groupIcon: true,
  grouped: true,
  header: false,
  iconButton: false,
  interactive: true,
  leading: true,
  loading: false,
  selection: 'none',
  separated: false,
  trigger: true,
}

export const defaultListArgs: ListControls = {
  ...listControlArgs,
  description: false,
  emptyGroupLabel: 'Nenhuma tarefa neste grupo.',
  emptyMessage: 'Nenhuma tarefa para exibir.',
  grouped: false,
  leading: false,
  selection: 'none',
}

import type { CollectionDensity } from '@tc96/ui/patterns'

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
  grouped: boolean
  header: boolean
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
  grouped: true,
  header: false,
  interactive: true,
  leading: true,
  loading: false,
  selection: 'none',
  separated: false,
  trigger: true,
}

import type { KanbanCardDisplay } from '@tc96/ui/patterns'

export interface KanbanCardControls {
  description: boolean
  dimmed: boolean
  display: KanbanCardDisplay
  fields: boolean
  footer: boolean
  loading: boolean
  menu: boolean
  openTrigger: boolean
  selected: boolean
  title: string
}

export const kanbanCardControlArgs: KanbanCardControls = {
  description: true,
  dimmed: false,
  display: 'full',
  fields: true,
  footer: true,
  loading: false,
  menu: true,
  openTrigger: true,
  selected: false,
  title: 'Primeiro card',
}

export interface KanbanControls {
  addAction: boolean
  collapsed: boolean
  description: boolean
  emptyGroupLabel: string
  fields: boolean
  footer: boolean
  hidden: boolean
  loading: boolean
  menu: boolean
  openTrigger: boolean
  settingsAction: boolean
}

export const kanbanControlArgs: KanbanControls = {
  addAction: true,
  collapsed: false,
  description: true,
  emptyGroupLabel: 'Nenhum card nesta coluna.',
  fields: true,
  footer: true,
  hidden: false,
  loading: false,
  menu: true,
  openTrigger: true,
  settingsAction: false,
}

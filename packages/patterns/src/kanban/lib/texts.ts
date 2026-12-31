export { kanban as defaultKanbanTexts } from '@tc96/locales/en/patterns/kanban'
export interface KanbanTexts {
  addItem: (column: string) => string
  collapseColumn: string
  color: string
  column: string
  configureColumn: (column: string) => string
  moveRecord: (record: string) => string
}

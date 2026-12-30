export interface KanbanTexts {
  addItem: (column: string) => string
  collapseColumn: string
  color: string
  column: string
  configureColumn: (column: string) => string
  moveRecord: (record: string) => string
}

export const defaultKanbanTexts: KanbanTexts = {
  addItem: (column) => `Add item to section ${column}`,
  collapseColumn: 'Collapse column',
  color: 'Color',
  column: 'Column',
  configureColumn: (column) => `Configure section ${column}`,
  moveRecord: (record) => `Move ${record}`,
}

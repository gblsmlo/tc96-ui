import type { PatternTexts } from '@tc96/patterns/locale/types'

export const kanban: PatternTexts['kanban'] = {
  addItem: (column) => `Add item to section ${column}`,
  collapseColumn: 'Collapse column',
  color: 'Color',
  column: 'Column',
  configureColumn: (column) => `Configure section ${column}`,
  moveRecord: (record) => `Move ${record}`,
}

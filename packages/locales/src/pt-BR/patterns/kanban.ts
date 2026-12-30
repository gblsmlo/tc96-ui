import type { PatternTexts } from '@tc96/patterns/locale/types'

export const kanban: PatternTexts['kanban'] = {
  addItem: (column) => `Adicionar item à seção ${column}`,
  collapseColumn: 'Recolher coluna',
  color: 'Cor',
  column: 'Coluna',
  configureColumn: (column) => `Configurar seção ${column}`,
  moveRecord: (record) => `Mover ${record}`,
}

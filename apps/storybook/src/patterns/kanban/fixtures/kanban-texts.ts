export const kanbanViewPtBr = {
  getRecordMoveLabel: (label: string) => `Mover card ${label}`,
  mobileColumnLabel: 'Coluna',
}

export const kanbanColumnPtBr = {
  getRecordMoveLabel: (label: string) => `Mover card ${label}`,
}

export const kanbanColumnSelectorPtBr = {
  label: 'Coluna',
}

export const kanbanColumnActionsPtBr = (columnTitle: string) => ({
  addLabel: `Adicionar item à seção ${columnTitle}`,
  collapseLabel: 'Recolher coluna',
  colorLabel: 'Cor',
  settingsLabel: `Configurar seção ${columnTitle}`,
})

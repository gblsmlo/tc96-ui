import type { PatternTexts } from '@tc96/patterns/locale/types'

export const collectionToolbar: PatternTexts['collectionToolbar'] = {
  add: 'Adicionar',
  all: 'Todos',
  clearFilters: 'Limpar filtros',
  createView: 'Criar visualização',
  deleteView: 'Excluir',
  display: 'Exibição',
  duplicateView: 'Duplicar',
  noViews: 'Nenhuma visualização encontrada',
  renameView: 'Renomear',
  reset: 'Redefinir',
  savePreference: 'Salvar preferência',
  search: 'Buscar',
  searchViews: 'Buscar visualizações',
  searchViewsPlaceholder: 'Buscar visualizações...',
  selectView: 'Selecionar visualização',
  showAllFields: 'Mostrar todos os campos',
  toolbar: 'Controles da coleção',
  updateView: 'Atualizar visualização',
  viewOptions: 'Opções de {label}',
}

export const layouts: PatternTexts['layouts'] = {
  addItem: (group) => `Adicionar item a ${group}`,
  collapseGroup: (group) => `Recolher ${group}`,
  columns: 'Colunas',
  expandGroup: (group) => `Expandir ${group}`,
  noValue: 'Sem valor',
  openRecord: 'Abrir registro',
  resizeColumn: (column) => `Redimensionar coluna ${column}`,
  selectAll: 'Selecionar todos os registros',
  selectRecord: 'Selecionar registro',
}

export const drag: PatternTexts['drag'] = {
  canceled: 'Movimento cancelado. O item voltou ao lugar.',
  dropped: 'Item solto.',
  instructions:
    'Para pegar um item arrastável, pressione espaço. Enquanto arrasta, use as setas para mover o item na direção desejada. Pressione espaço de novo para soltar o item na nova posição ou Esc para cancelar.',
  pickedUp: 'Item pego.',
  roleDescription: 'arrastável',
}

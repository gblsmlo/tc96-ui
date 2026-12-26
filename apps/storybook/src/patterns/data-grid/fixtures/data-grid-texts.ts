import { viewStatusLabels } from '../../../config/vocabulary.ts'

export const dataGridPaginationPtBr = {
  buttonLabels: {
    first: 'Primeira página',
    last: 'Última página',
    next: 'Próxima página',
    previous: 'Página anterior',
  },
  formatRange: (first: number, last: number, total: number) =>
    total === 0 ? '0 de 0' : `${first}–${last} de ${total}`,
  label: 'Paginação da tabela',
}

export const dataGridPtBr = {
  addLabel: 'Adicionar linha',
  columnMenuLabels: {
    sortAscending: 'Ordem crescente',
    sortDescending: 'Ordem decrescente',
    clearSorting: 'Limpar ordenação',
    moveStart: 'Mover para esquerda',
    moveEnd: 'Mover para direita',
    pinStart: 'Fixar à esquerda',
    pinEnd: 'Fixar à direita',
    unpin: 'Desafixar coluna',
    hide: 'Ocultar coluna',
    getTriggerLabel: (columnLabel: string) => `Opções da coluna ${columnLabel}`,
    getResizeLabel: (columnLabel: string) =>
      `Redimensionar coluna ${columnLabel}`,
  },
  loadingLabel: viewStatusLabels.loadingRow,
  paginationLabels: dataGridPaginationPtBr,
  getGroupToggleLabel: (group: string, collapsed: boolean) =>
    collapsed ? `Expandir ${group}` : `Recolher ${group}`,
}

export const dataGridColumnsSubmenuPtBr = {
  label: 'Colunas',
}

export const dataGridDensitySubmenuPtBr = {
  densityLabels: {
    comfortable: 'Confortável',
    compact: 'Compacta',
    medium: 'Padrão',
  },
  label: 'Altura das linhas',
}

export const dataGridSortSubmenuPtBr = {
  clearLabel: 'Limpar ordenação',
  getOptionLabel: (columnLabel: string, direction: 'asc' | 'desc') =>
    `${columnLabel}: ${direction === 'asc' ? 'crescente' : 'decrescente'}`,
  label: 'Ordenação',
}

export const dataGridFilterMenuPtBr = {
  label: 'Filtrar',
  labels: {
    clear: 'Limpar filtros',
    description: 'Preencha um ou mais campos.',
    filterColumn: (columnLabel: string) => `Filtrar ${columnLabel}`,
    placeholder: (columnLabel: string) =>
      `Buscar em ${columnLabel.toLocaleLowerCase('pt-BR')}…`,
    title: 'Filtrar por',
  },
}

export const dataGridSearchPtBr = {
  placeholder: 'Buscar…',
}

export const dataGridSelectionSummaryPtBr = {
  countLabel: (count: number) =>
    `${count} ${count === 1 ? 'selecionado' : 'selecionados'}`,
}

export const dataGridSelectColumnPtBr = {
  getRowLabel: () => 'Selecionar registro',
  selectAllLabel: 'Selecionar todos os registros',
}

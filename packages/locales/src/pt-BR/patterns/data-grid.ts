import type { PatternTexts } from '@tc96/patterns/locale/types'

export const dataGrid: PatternTexts['dataGrid'] = {
  addRow: 'Adicionar linha',
  checked: 'Marcado',
  clearSort: 'Limpar ordenação',
  columnMenu: {
    clearSorting: 'Limpar ordenação',
    getTriggerLabel: (column) => `Opções da coluna ${column}`,
    hide: 'Ocultar coluna',
    moveEnd: 'Mover para a direita',
    moveStart: 'Mover para a esquerda',
    pinEnd: 'Fixar à direita',
    pinStart: 'Fixar à esquerda',
    unpin: 'Desafixar coluna',
  },
  densities: {
    comfortable: 'Confortável',
    compact: 'Compacta',
    medium: 'Padrão',
  },
  density: 'Altura das linhas',
  filter: 'Filtrar',
  filterMenu: {
    clear: 'Limpar filtros',
    description: 'Preencha um ou mais campos.',
    filterColumn: (column) => `Filtrar ${column}`,
    placeholder: (column) => `Buscar em ${column.toLocaleLowerCase('pt-BR')}…`,
    title: 'Filtrar por',
  },
  pagination: 'Paginação da tabela',
  paginationButtons: {
    first: 'Primeira página',
    last: 'Última página',
    next: 'Próxima página',
    previous: 'Página anterior',
  },
  paginationRange: (first, last, total) =>
    total === 0 ? '0 de 0' : `${first}–${last} de ${total}`,
  search: 'Buscar…',
  select: 'Selecionar',
  sort: 'Ordenação',
  sortOption: (column, direction) =>
    `${column}: ${direction === 'asc' ? 'crescente' : 'decrescente'}`,
  unchecked: 'Desmarcado',
}

export const dataTable: PatternTexts['dataTable'] = {
  count: 'Contagem',
  none: 'Nenhum',
  sum: 'Soma',
  trigger: 'Calcular',
}

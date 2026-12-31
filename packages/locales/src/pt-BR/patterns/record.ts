import type { PatternTexts } from '@tc96/patterns/locale/types'
import { vocabulary } from '../vocabulary'

export const recordGroup: PatternTexts['recordGroup'] = {
  add: 'Adicionar',
  clearFilters: vocabulary.viewSettings.clearFilters,
  empty: 'Nada aqui ainda',
  filter: 'Filtrar',
  filters: vocabulary.viewSettings.filters,
  itemActions: 'Ações',
  itemCheck: 'Concluir',
  itemEmpty: 'Nada aqui ainda',
  loading: 'Carregando',
  noMatches: 'Nada corresponde aos filtros',
  sort: 'Ordenar',
  viewAll: 'Ver tudo',
}

export const recordPreview: PatternTexts['recordPreview'] = {
  close: 'Fechar',
  errorTitle: 'Não foi possível carregar o registro',
  expand: 'Ampliar',
  fallbackTitle: 'Registro',
  more: 'Mais ações',
  notFoundTitle: 'Registro não encontrado',
  retry: 'Tentar novamente',
  tabs: 'Seções',
}

export const recordProperties: PatternTexts['recordProperties'] = {
  loadingValue: (label) => `Carregando ${label}`,
}

export const recordDialog: PatternTexts['recordDialog'] = {
  issues: {
    future: 'Escolha um dia até hoje.',
    invalid: 'Informe um valor válido.',
    pattern: 'O formato não é válido.',
    range: 'O valor está fora do limite.',
    required: 'Preencha este campo.',
  },
}

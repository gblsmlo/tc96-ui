import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import type { SupportRuleRow } from './types'

export const supportRulesView = defineCollectionView({
  key: 'support-rules',
  record: {
    type: collectionViewType<SupportRuleRow>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  reorder: true,
  columns: [
    { id: 'rank', size: 56, loading: 'text' },
    { id: 'rule', size: 280, loading: 'title' },
    { id: 'scope', size: 130, loading: 'badge' },
    { id: 'condition', size: 200, loading: 'text' },
    { id: 'effect', size: 200, loading: 'text' },
    { id: 'matches', size: 150, loading: 'text' },
    { id: 'enabled', size: 100, loading: 'control' },
  ],
  edits: ['enabled'],
  events: { resetOrder: collectionViewType<null>() },
  labels: {
    columns: {
      rank: '#',
      rule: 'Regra',
      scope: 'Escopo',
      condition: 'Quando',
      effect: 'Então',
      matches: 'Correspondências',
      enabled: 'Ativa',
    },
  },
  texts: {
    empty: 'Nenhuma regra de roteamento.',
    emptyFiltered: 'Nenhuma regra de roteamento.',
    enabledFor: 'Ativar a regra {label}',
    errorDescription: 'Verifique sua conexão e tente novamente.',
    errorTitle: 'Não foi possível carregar as regras',
    loading: 'Carregando regras',
    matchesIn: '{matches} correspondências nos últimos 7 dias',
    period: '7d',
    reorder: {
      cancel: 'Movimento da regra {label} cancelado.',
      column: 'Reordenar',
      drop: 'Regra {label} solta na posição {position} de {total}.',
      handle: 'Arrastar para reordenar a regra {label}',
      instructions:
        'Pressione espaço para pegar a regra, use as setas para mover, espaço para soltar e Esc para cancelar.',
      over: 'Regra {label} sobre a posição {position} de {total}.',
      start: 'Regra {label} pega na posição {position} de {total}.',
    },
    resetOrder: 'Restaurar ordem',
    retry: 'Tentar novamente',
    title: 'Regras de roteamento',
    toolbar: 'Controles das regras de roteamento',
  },
})

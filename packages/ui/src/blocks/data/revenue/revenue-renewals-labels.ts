import { propertyLabels, viewSettingsLabels } from '@tc96/ui/lib/vocabulary'
import {
  defaultTableLoadLabels,
  defaultTableViewLabels,
} from '../shared/table/labels'
import type {
  RevenueRenewalsLabels,
  RevenueRenewalsLabelsOverride,
} from './types'

export const defaultRevenueRenewalsLabels: RevenueRenewalsLabels = {
  ...defaultTableLoadLabels,
  ...defaultTableViewLabels,
  assignOwner: 'Atribuir responsável',
  clearSelection: 'Limpar seleção',
  columns: {
    account: 'Conta',
    actions: 'Ações',
    arr: 'ARR',
    health: 'Saúde',
    renewal: 'Renovação',
    risk: 'Risco',
    stage: propertyLabels.stage,
  },
  columnsMenu: viewSettingsLabels.columns,
  conditions: {
    addFilter: 'Filtros',
    clearFilters: viewSettingsLabels.clearFilters,
    condition: (field) => `Filtro de ${field}`,
    conditionActions: (field) => `Ações do filtro de ${field}`,
    editValue: (field) => `Valor de ${field}`,
    noFields: 'Nenhum campo encontrado',
    noValue: 'Buscar...',
    rangeFrom: 'De',
    rangeSeparator: 'e',
    rangeTo: 'Até',
    removeCondition: 'Remover filtro',
    searchFields: 'Buscar campos',
    valuePlaceholder: 'Digite um valor',
  },
  create: 'Nova transação',
  clearSort: 'Limpar ordenação',
  densities: {
    compact: 'Compacta',
    'extra-tall': 'Extra alta',
    medium: 'Média',
    short: 'Padrão',
    tall: 'Alta',
  },
  density: 'Altura das linhas',
  filterCount: (label, count) => `${label} (${count})`,
  sortOption: (column, direction) =>
    `${column}: ${direction === 'asc' ? 'crescente' : 'decrescente'}`,
  due: (urgency, days) => {
    if (urgency === 'overdue') return `Venceu há ${Math.abs(days)} d`
    if (urgency === 'soon') return `Vence em ${days} d`
    return `Em ${days} d`
  },
  empty: 'Nenhuma renovação para exibir.',
  errorTitle: 'Não foi possível carregar as renovações',
  fields: {
    account: 'Conta',
    arr: 'ARR',
    health: 'Saúde (%)',
    owner: propertyLabels.owner,
    renewal: 'Data de renovação',
    risk: 'Risco',
    segment: 'Segmento',
    stage: propertyLabels.stage,
  },
  health: {
    'at-risk': 'Em risco',
    healthy: 'Saudável',
    watchlist: 'Em observação',
  },
  healthScore: (percent, level) => `Saúde ${percent}, ${level}`,
  loading: 'Carregando renovações',
  moveStage: 'Mover etapa',
  newStage: 'Nova etapa',
  operators: {
    after: 'depois de',
    before: 'antes de',
    between: 'entre',
    contains: 'contém',
    eq: 'igual a',
    gt: 'maior que',
    is: 'é',
    'is-any-of': 'é um de',
    'is-not': 'não é',
    lt: 'menor que',
  },
  owner: propertyLabels.owner,
  risks: {
    critical: 'Crítico',
    high: 'Alto',
    low: 'Baixo',
    medium: 'Médio',
  },
  rowActionsFor: (account) => `Ações de ${account}`,
  saveView: 'Salvar view',
  segments: {
    enterprise: 'Enterprise',
    'mid-market': 'Mid-market',
    scale: 'Scale',
  },
  selectAccount: (account) => `Selecionar ${account}`,
  selectAll: 'Selecionar todas as renovações da página',
  selectedCount: (count) =>
    count === 1
      ? '1 renovação selecionada'
      : `${count} renovações selecionadas`,
  selectionActions: 'Ações das renovações selecionadas',
  settings: 'Configurações',
  sortBy: viewSettingsLabels.sortBy,
  stages: {
    'commercial-review': 'Revisão comercial',
    'legal-review': 'Revisão jurídica',
    preparing: 'Preparação',
    signed: 'Assinada',
  },
  summary: (dueSoon, atRisk, arrAtRisk) =>
    `${dueSoon} vencem em 30 dias · ${atRisk} em risco · ${arrAtRisk} de ARR em risco`,
  title: 'Revisão de renovações',
  toolbar: 'Controles das renovações',
  upside: (amount) => `+${amount} de potencial`,
}

export function resolveRevenueRenewalsLabels(
  labels: RevenueRenewalsLabelsOverride | undefined,
): RevenueRenewalsLabels {
  return {
    ...defaultRevenueRenewalsLabels,
    ...labels,
    columns: { ...defaultRevenueRenewalsLabels.columns, ...labels?.columns },
    densities: {
      ...defaultRevenueRenewalsLabels.densities,
      ...labels?.densities,
    },
    conditions: {
      ...defaultRevenueRenewalsLabels.conditions,
      ...labels?.conditions,
    },
    fields: { ...defaultRevenueRenewalsLabels.fields, ...labels?.fields },
    health: { ...defaultRevenueRenewalsLabels.health, ...labels?.health },
    operators: {
      ...defaultRevenueRenewalsLabels.operators,
      ...labels?.operators,
    },
    risks: { ...defaultRevenueRenewalsLabels.risks, ...labels?.risks },
    segments: { ...defaultRevenueRenewalsLabels.segments, ...labels?.segments },
    stages: { ...defaultRevenueRenewalsLabels.stages, ...labels?.stages },
  }
}

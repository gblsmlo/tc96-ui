import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { defaultStatsLoadLabels } from '../shared/labels'
import type { StatsFinanceLabels, StatsFinanceLabelsOverride } from './types'

export const defaultStatsFinanceLabels: StatsFinanceLabels = {
  ...defaultStatsLoadLabels,
  accountBalanceOn: (account, day) => `${account} · em ${day}`,
  accountStatusDescriptions: {
    divergent: (account) =>
      `O saldo da conta ${account} não bate com o extrato do banco.`,
    pending: (account) =>
      `Há movimentações da conta ${account} ainda não conferidas com o extrato do banco.`,
    reconciled: (account) =>
      `O saldo da conta ${account} bate com o extrato do banco.`,
  },
  accountStatuses: {
    divergent: stateLabels.divergent,
    pending: stateLabels.pending,
    reconciled: stateLabels.reconciled,
  },
  aggregateBalanceOn: (day) => `${propertyLabels.balance} agregado · em ${day}`,
  aggregateBankBalanceOn: (day) =>
    `${propertyLabels.balance} agregado das contas bancárias · em ${day}`,
  closingBalance: 'Saldo final',
  errorTitle: 'Não foi possível carregar o resumo do extrato',
  inflow: 'Entradas',
  loading: 'Carregando o resumo do extrato',
  on: (day) => `em ${day}`,
  openingBalance: 'Saldo inicial',
  outflow: 'Saídas',
  title: 'Resumo do extrato',
  versus: (period) => `vs. ${period}`,
}

export function resolveStatsFinanceLabels(
  labels?: StatsFinanceLabelsOverride,
): StatsFinanceLabels {
  const base = defaultStatsFinanceLabels
  return {
    ...base,
    ...labels,
    accountStatusDescriptions: {
      ...base.accountStatusDescriptions,
      ...labels?.accountStatusDescriptions,
    },
    accountStatuses: { ...base.accountStatuses, ...labels?.accountStatuses },
  }
}

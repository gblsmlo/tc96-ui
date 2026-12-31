import type { FinanceDashboard1Labels } from '@tc96/blocks/dashboards/finance-dashboard/finance-dashboard-1/types'
import type { FinanceDashboard2Labels } from '@tc96/blocks/dashboards/finance-dashboard/finance-dashboard-2'
import { vocabulary } from '../../vocabulary'

const joinAmounts = (items: { label: string; value: string }[]) =>
  items.map((item) => `${item.label}: ${item.value}`).join('; ')

export const financeDashboard1Labels: FinanceDashboard1Labels = {
  account: 'Conta',
  accountsEmpty: 'Nenhuma conta ativa.',
  accountsTitle: 'Saldo realizado por conta',
  balancesTitle: 'Saldos',
  cashFlowEmpty: 'Nenhuma entrada ou saída neste período.',
  cashFlowLabel: 'Entradas e saídas por mês, com os meses previstos tracejados',
  cashFlowSummary: (items) =>
    items
      .map(
        (item) =>
          `${item.month}${item.forecast ? ' (previsto)' : ''}: entradas ${item.inflow}, saídas ${item.outflow}`,
      )
      .join('; '),
  cashFlowTitle: 'Entradas × saídas por mês',
  cashFlowTooltip: (month, series, value, forecast) =>
    `${month}${forecast ? ' (previsto)' : ''} · ${series}: ${value}`,
  cashMarginHelp:
    'Entradas menos saídas pagas, divididas pelas entradas, dos últimos 3 meses fechados até hoje.',
  cashMarginLabel: 'Margem de caixa',
  categoriesEmpty: {
    expense: 'Nenhuma despesa neste período.',
    income: 'Nenhuma receita neste período.',
  },
  categoriesLabel: {
    expense: 'Despesa por categoria',
    income: 'Receita por categoria',
  },
  categoriesSummary: joinAmounts,
  categoriesTitle: 'Por categoria',
  categoryKind: 'Tipo de categoria',
  categoryKinds: { expense: 'Despesas', income: 'Receitas' },
  categoryTooltip: (name, value, share) => `${name}: ${value} (${share})`,
  cellEntries: (row, month, value) =>
    `Lançamentos de ${row} em ${month}: ${value}`,
  clientMoneyEmpty: 'Nenhum valor de clientes em custódia.',
  clientMoneyTitle: 'Dinheiro de clientes',
  collectionDaysHelp:
    'Receitas em aberto mais as recebidas depois do período, vezes os dias do período, divididas pelas receitas vencidas no período.',
  collectionDaysLabel: 'Prazo de recebimento',
  columnBalance: 'Saldo',
  columnClient: 'Cliente',
  columnLine: 'Linha',
  days: (count, formatted) =>
    count === 1 ? `${formatted} dia` : `${formatted} dias`,
  delinquencyHelp:
    'Receitas vencidas nos últimos 3 meses fechados ainda em aberto, divididas por todas as receitas vencidas nesses meses.',
  delinquencyLabel: 'Inadimplência',
  description: 'Saldos, indicadores e o fluxo de caixa do período.',
  dueSoonEmpty: 'Nada vence nos próximos 7 dias.',
  dueSoonTitle: 'Vence nos próximos 7 dias',
  emptyDescription: 'Os números aparecem aqui assim que houver lançamentos.',
  emptyTitle: 'Nenhum lançamento no período',
  entryMeta: (kind, date) => `${kind} · ${date}`,
  errorDescription: 'Confira a conta e o período (no máximo 24 meses).',
  errorTitle: 'Não foi possível carregar o analítico',
  export: 'Exportar',
  forecastSeries: 'Previsto',
  gridEmpty: 'Nenhum mês neste período.',
  gridScroll: 'Meses do fluxo de caixa',
  gridTitle: 'Fluxo de caixa',
  indicatorsTitle: 'Indicadores',
  inflowSeries: 'Entradas',
  loading: 'Carregando o analítico financeiro',
  monthColumns: {
    current: 'Mês atual',
    forecast: 'Previsto',
    realized: 'Realizado',
  },
  firstPage: 'Primeira página',
  lastPage: 'Última página',
  nextPage: 'Próxima página',
  noData: 'Sem dados',
  outflowSeries: 'Saídas',
  pagination: 'Paginação de valores de clientes',
  period: 'Período',
  previousPage: 'Página anterior',
  projectedBalance: (date) => `Saldo previsto em ${date}`,
  projectedHelp:
    'Saldo atual mais as entradas menos as saídas em aberto que vencem até a data.',
  realizedBalance: 'Saldo realizado hoje',
  realizedHelp:
    'Saldo de abertura das contas mais tudo o que foi pago e recebido até hoje.',
  receivablesLabel: 'Valores a receber, vencidos e recebidos no período',
  receivablesStates: {
    open: 'A receber',
    overdue: 'Vencido',
    received: 'Recebido',
  },
  receivablesSummary: joinAmounts,
  receivablesTitle: 'A receber, vencido e recebido',
  receivablesTotal: 'Total no período',
  receivablesTooltip: (label, value) => `${label}: ${value}`,
  resultLabel: 'Resultado',
  retry: 'Tentar de novo',
  runwayHelp:
    'Saldo atual dividido pela média mensal das saídas pagas nos últimos 3 meses fechados.',
  runwayLabel: 'Fôlego de caixa',
  seriesLegend: 'Legenda do gráfico',
  title: 'Analítico financeiro',
}

export const financeDashboard2Labels: FinanceDashboard2Labels = {
  categoriesEmpty: 'Nenhuma despesa neste período.',
  categoriesLabel: 'Despesas do período por categoria',
  categoriesSummary: (items) =>
    items
      .map(
        (item) =>
          `${item.name}: ${item.current}, ${item.previous} no período anterior`,
      )
      .join('; '),
  categoriesTitle: 'Despesas por categoria',
  categoryTooltip: (name, current, previous) =>
    `${name}: ${current} (${previous} no período anterior)`,
  changeTone: {
    better: 'Melhor que no período anterior',
    same: 'Igual ao período anterior',
    worse: 'Pior que no período anterior',
  },
  columnCategory: vocabulary.property.category,
  columnChange: 'Variação',
  columnCurrent: 'Neste período',
  columnPrevious: 'Período anterior',
  description: 'Receitas, despesas e o que sobrou, contra o período anterior.',
  emptyDescription:
    'O relatório aparece aqui assim que houver uma receita ou uma despesa.',
  emptyTitle: 'Nada neste período',
  errorDescription: 'Tente de novo em instantes.',
  errorTitle: 'Não foi possível carregar o relatório',
  expenseMeta: (category, date) => `${category} · ${date}`,
  expensesEmpty: 'Nenhuma despesa neste período.',
  expensesSeries: 'Despesas',
  expensesTitle: 'Maiores despesas',
  export: 'Exportar',
  incomeSeries: 'Receitas',
  loading: 'Carregando o relatório',
  monthsEmpty: 'Nenhuma receita ou despesa neste período.',
  monthsLabel: 'Receitas e despesas por mês, com o que sobrou de cada um',
  monthsSummary: (items) =>
    items
      .map(
        (item) =>
          `${item.month}: receitas ${item.income}, despesas ${item.expenses}, sobra ${item.saved}`,
      )
      .join('; '),
  monthsTitle: 'Receitas × despesas por mês',
  noComparison: 'Sem comparação',
  noData: 'Sem dados',
  openCategory: (name) => `Abrir as despesas de ${name}`,
  openExpense: (title) => `Abrir a despesa ${title}`,
  period: 'Período',
  retry: 'Tentar de novo',
  savedSeries: 'Sobra',
  seriesLegend: 'Legenda do gráfico',
  title: 'Relatórios',
  totals: {
    expenses: 'Despesas',
    income: 'Receitas',
    saved: 'Economizado',
    savingsRate: 'Taxa de poupança',
  },
  totalsTitle: 'Totais do período',
  trend: { down: 'Queda de', flat: 'Sem variação', up: 'Alta de' },
}

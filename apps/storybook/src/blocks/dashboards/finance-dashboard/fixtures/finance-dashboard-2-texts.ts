import type { FinanceDashboard2Labels } from '@tc96/blocks/dashboards/finance-dashboard/finance-dashboard-2'
import { propertyLabels } from '../../../../config/vocabulary.ts'

const labels: FinanceDashboard2Labels = {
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
  columnCategory: propertyLabels.category,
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

export const financeDashboard2PtBr = { labels }

import type {
  FinanceDashboard2Category,
  FinanceDashboard2Expense,
  FinanceDashboard2Month,
  FinanceDashboard2Props,
  FinanceDashboard2Totals,
} from '@tc96/blocks/dashboards/finance-dashboard/finance-dashboard-2'

const changeFrom = (cents: number, previousCents: number) =>
  previousCents === 0 ? undefined : cents / previousCents - 1

const month = (
  id: string,
  incomeCents: number,
  expensesCents: number,
): FinanceDashboard2Month => ({
  expensesCents,
  incomeCents,
  month: id,
  savedCents: incomeCents - expensesCents,
})

const category = (
  id: string,
  name: string,
  cents: number,
  previousCents: number,
): FinanceDashboard2Category => ({
  cents,
  change: changeFrom(cents, previousCents),
  id,
  name,
  previousCents,
})

const periodOptions = [
  { label: 'Este mês', value: 'month' },
  { label: 'Últimos 3 meses', value: '3-months' },
  { label: 'Últimos 6 meses', value: '6-months' },
  { label: 'Este ano', value: 'year' },
]

const months: FinanceDashboard2Month[] = [
  month('2026-07', 980_000, 842_300),
  month('2026-08', 980_000, 795_600),
  month('2026-09', 1_015_000, 921_400),
  month('2026-10', 980_000, 868_900),
  month('2026-11', 1_470_000, 903_200),
  month('2026-12', 1_470_000, 1_128_500),
]

const income = { cents: 6_895_000, previousCents: 6_090_000 }
const expenses = { cents: 5_459_900, previousCents: 5_118_400 }
const saved = { cents: 1_435_100, previousCents: 971_600 }

const totals: FinanceDashboard2Totals = {
  expenses: {
    cents: expenses.cents,
    change: changeFrom(expenses.cents, expenses.previousCents),
  },
  income: {
    cents: income.cents,
    change: changeFrom(income.cents, income.previousCents),
  },
  saved: {
    cents: saved.cents,
    change: changeFrom(saved.cents, saved.previousCents),
  },
  savingsRate: {
    change:
      saved.cents /
        income.cents /
        (saved.previousCents / income.previousCents) -
      1,
    ratio: saved.cents / income.cents,
  },
}

const categories: FinanceDashboard2Category[] = [
  category('housing', 'Moradia', 1_680_000, 1_620_000),
  category('market', 'Mercado', 1_152_400, 1_038_900),
  category('education', 'Educação', 846_000, 846_000),
  category('transport', 'Transporte', 528_300, 571_200),
  category('health', 'Saúde', 412_700, 389_500),
  category('leisure', 'Lazer', 386_900, 298_400),
  category('restaurants', 'Restaurantes', 304_600, 354_400),
  category('gifts', 'Presentes', 149_000, 0),
]

const largestExpenses: FinanceDashboard2Expense[] = [
  {
    amountCents: 280_000,
    category: 'Moradia',
    date: '2026-12-05',
    id: 'rent-december',
    title: 'Aluguel de dezembro',
  },
  {
    amountCents: 186_000,
    category: 'Lazer',
    date: '2026-11-18',
    id: 'flights',
    title: 'Passagens das férias em Recife',
  },
  {
    amountCents: 141_000,
    category: 'Educação',
    date: '2026-12-10',
    id: 'school-december',
    title: 'Mensalidade da escola',
  },
  {
    amountCents: 124_800,
    category: 'Transporte',
    date: '2026-09-14',
    id: 'car-service',
    title: 'Revisão do carro',
  },
  {
    amountCents: 112_400,
    category: 'Presentes',
    date: '2026-12-20',
    id: 'christmas-gifts',
    title: 'Presentes de Natal',
  },
  {
    amountCents: 98_700,
    category: 'Mercado',
    date: '2026-10-03',
    id: 'wholesale',
    title: 'Compra do mês no atacado',
  },
]

export const financeDashboard2Args = {
  categories,
  largestExpenses,
  locale: 'pt-BR',
  months,
  period: '6-months',
  periodOptions,
  totals,
} satisfies FinanceDashboard2Props

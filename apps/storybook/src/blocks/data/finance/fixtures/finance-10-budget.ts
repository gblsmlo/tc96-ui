import type {
  BudgetLine,
  BudgetMonth,
} from '@tc96/blocks/data/finance/finance-10'

const line = (
  id: string,
  title: string,
  parent: string | null,
  plannedCents: number,
  spentCents: number,
): BudgetLine => ({
  canEdit: true,
  canOpen: true,
  id,
  parent,
  plannedCents,
  spentCents,
  title,
})

/** The budget of the home Helena and Rafael share in December 2026, as of the 28th. */
export const householdBudgetLines: readonly BudgetLine[] = [
  line('rent', 'Aluguel', 'Moradia', 280_000, 280_000),
  line('condo', 'Condomínio', 'Moradia', 68_000, 68_000),
  line('utilities', 'Luz, água e gás', 'Moradia', 42_000, 31_875),
  line('groceries', 'Mercado', 'Alimentação', 180_000, 161_240),
  line('restaurants', 'Restaurantes', 'Alimentação', 60_000, 74_290),
  line('school', 'Escola', 'Educação', 240_000, 240_000),
  line('fuel', 'Combustível', 'Transporte', 45_000, 28_650),
  line('rides', 'Aplicativos e ônibus', 'Transporte', 25_000, 10_270),
  line('health', 'Saúde', null, 50_000, 21_200),
  line('leisure', 'Lazer', null, 50_000, 45_500),
  line('gifts', 'Presentes de Natal', null, 90_000, 118_460),
  line('subscriptions', 'Assinaturas', null, 18_000, 15_170),
  line('pets', 'Pets', null, 25_000, 9_600),
  line('allowances', 'Mesadas', null, 14_000, 14_000),
  line('clothing', 'Roupas', null, 40_000, 0),
]

/** What the same categories had planned in November 2026, the month Copy last month brings back. */
export const householdBudgetPreviousPlanned: Readonly<Record<string, number>> =
  {
    allowances: 14_000,
    clothing: 30_000,
    condo: 68_000,
    fuel: 50_000,
    gifts: 20_000,
    groceries: 170_000,
    health: 50_000,
    leisure: 60_000,
    pets: 25_000,
    rent: 280_000,
    restaurants: 60_000,
    rides: 25_000,
    school: 240_000,
    subscriptions: 18_000,
    utilities: 45_000,
  }

/** The month as a whole, from every line of it. */
export const budgetMonthOf = (lines: readonly BudgetLine[]): BudgetMonth => ({
  month: '2026-12',
  plannedCents: lines.reduce((sum, { plannedCents }) => sum + plannedCents, 0),
  spentCents: lines.reduce((sum, { spentCents }) => sum + spentCents, 0),
})

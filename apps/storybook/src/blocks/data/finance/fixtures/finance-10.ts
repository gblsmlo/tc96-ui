import { finance10Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

interface BudgetAnswer {
  /** Negative when the spending passed the plan. */
  leftCents: number
  state: 'over' | 'warning' | 'within'
  usedShare: number
}

interface BudgetLine extends BudgetAnswer {
  /** The planned amount on screen is not saved yet. */
  changed: boolean
  id: string
  parent: string | null
  plannedCents: number
  /** What the previous month had planned. */
  previousCents: number
  savedCents: number
  spentCents: number
  title: string
}

export const budgetCollection = defineCollection({
  key: 'finance-budget',
  record: { type: collectionType<BudgetLine>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  columns: [
    { id: 'title', sort: 'title', size: 260, loading: 'title' },
    { id: 'planned', sort: 'planned', size: 170, icon: 'amount' },
    { id: 'spent', sort: 'spent', size: 150, hideable: true, icon: 'amount' },
    { id: 'left', sort: 'left', size: 170, hideable: true, icon: 'amount' },
    { id: 'used', sort: 'used', size: 280, hideable: true },
  ],
  sorts: ['title', 'planned', 'spent', 'left', 'used'],
  edits: ['plannedCents'],
  events: {
    copyPrevious: collectionType<null>(),
    discard: collectionType<null>(),
    save: collectionType<null>(),
  },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: finance10Texts.labels,
  texts: finance10Texts.texts,
})

export const budgetRules = {
  definition: budgetCollection,
  fields: {
    left: 'leftCents',
    planned: 'plannedCents',
    spent: 'spentCents',
    used: 'usedShare',
  },
} satisfies CollectionRules<BudgetLine>

/** What the app answers for a planned amount: what is left, the share used and, from 80% of it, the warning. */
function budgetAnswer(plannedCents: number, spentCents: number): BudgetAnswer {
  const usedShare = spentCents / Math.max(plannedCents, 1)
  return {
    leftCents: plannedCents - spentCents,
    state: usedShare > 1 ? 'over' : usedShare >= 0.8 ? 'warning' : 'within',
    usedShare,
  }
}

const planned = (line: BudgetLine, plannedCents: number): BudgetLine => ({
  ...line,
  ...budgetAnswer(plannedCents, line.spentCents),
  changed: plannedCents !== line.savedCents,
  plannedCents,
})

interface BudgetAction {
  readonly event?: string
  readonly id?: string
  readonly type: string
  readonly value?: unknown
}

/** What the app does with an action of the budget: an edit waits for Save or Discard. */
export function applyBudgetAction(
  lines: readonly BudgetLine[],
  sent: object,
): readonly BudgetLine[] {
  const { event, id, type, value } = sent as BudgetAction
  if (type === 'edit')
    return lines.map((line) =>
      line.id === id ? planned(line, Number(value)) : line,
    )
  if (event === 'discard')
    return lines.map((line) => planned(line, line.savedCents))
  if (event === 'save')
    return lines.map((line) => ({
      ...line,
      changed: false,
      savedCents: line.plannedCents,
    }))
  if (event === 'copyPrevious')
    return lines.map((line) => ({
      ...planned(line, line.previousCents),
      changed: false,
      savedCents: line.previousCents,
    }))
  return lines
}

/** What the app sends with the lines: the month as a whole and the amounts not saved yet. */
export function budgetMonthOf(lines: readonly BudgetLine[]) {
  const plannedCents = lines.reduce((sum, line) => sum + line.plannedCents, 0)
  const spentCents = lines.reduce((sum, line) => sum + line.spentCents, 0)
  return {
    ...budgetAnswer(plannedCents, spentCents),
    month: '2026-12-01',
    plannedCents,
    spentCents,
    unsaved: lines.filter(({ changed }) => changed).length,
  }
}

const line = (
  id: string,
  title: string,
  parent: string | null,
  plannedCents: number,
  spentCents: number,
  previousCents: number,
): BudgetLine => ({
  ...budgetAnswer(plannedCents, spentCents),
  changed: false,
  id,
  parent,
  plannedCents,
  previousCents,
  savedCents: plannedCents,
  spentCents,
  title,
})

/** The budget of the house in December 2026. */
export const budgetLines: readonly BudgetLine[] = [
  line('rent', 'Aluguel', 'Moradia', 280_000, 280_000, 280_000),
  line('condo', 'Condomínio', 'Moradia', 68_000, 68_000, 68_000),
  line('utilities', 'Luz, água e gás', 'Moradia', 42_000, 31_875, 45_000),
  line('groceries', 'Mercado', 'Alimentação', 180_000, 161_240, 170_000),
  line('restaurants', 'Restaurantes', 'Alimentação', 60_000, 74_290, 60_000),
  line('school', 'Escola', 'Educação', 240_000, 240_000, 240_000),
  line('fuel', 'Combustível', 'Transporte', 45_000, 28_650, 50_000),
  line('rides', 'Aplicativos e ônibus', 'Transporte', 25_000, 10_270, 25_000),
  line('health', 'Saúde', null, 50_000, 21_200, 50_000),
  line('leisure', 'Lazer', null, 50_000, 45_500, 60_000),
  line('gifts', 'Presentes de Natal', null, 90_000, 118_460, 20_000),
  line('subscriptions', 'Assinaturas', null, 18_000, 15_170, 18_000),
  line('pets', 'Pets', null, 25_000, 9_600, 25_000),
  line('allowances', 'Mesadas', null, 14_000, 14_000, 14_000),
  line('clothing', 'Roupas', null, 40_000, 0, 30_000),
]

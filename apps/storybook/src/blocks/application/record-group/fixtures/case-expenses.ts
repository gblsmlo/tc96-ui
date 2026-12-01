import type {
  RecordGroupFinance4Expense,
  RecordGroupFinance4Labels,
  RecordGroupFinance4Total,
} from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-4'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { shellLabels } from './shell.tsx'

export const caseExpenseLabels: Partial<RecordGroupFinance4Labels> = {
  ...shellLabels,
  add: 'Adicionar despesa',
  empty: 'Nenhuma despesa do caso ainda',
  loading: 'Carregando despesas',
  receipts: (count) =>
    `${count} ${count === 1 ? 'comprovante' : 'comprovantes'}`,
  reimbursement: { reimbursable: 'Reembolsável', reimbursed: 'Reembolsado' },
  rowActions: (description) => `Ações de ${description}`,
  title: 'Despesas do caso',
}

const attach = { id: 'attach-receipt', label: 'Adicionar comprovante' }

const reverse = { destructive: true, id: 'reverse', label: 'Estornar' }

export const caseExpenses: readonly RecordGroupFinance4Expense[] = [
  {
    actions: [attach, reverse],
    amount: 'R$ 412,50',
    date: '2026-11-12',
    dateLabel: '12 nov',
    dateTitle: '12/11/2026',
    description: 'Custas de distribuição',
    id: 'filing-fee',
    receipts: 2,
    reimbursement: 'reimbursed',
  },
  {
    actions: [attach, reverse],
    amount: 'R$ 86,40',
    date: '2026-11-18',
    dateLabel: '18 nov',
    dateTitle: '18/11/2026',
    description: 'Autenticação em cartório',
    id: 'notary',
    receipts: 1,
    reimbursement: 'reimbursable',
  },
  {
    actions: [attach],
    amount: 'R$ 230,00',
    date: '2026-11-25',
    dateLabel: '25 nov',
    dateTitle: '25/11/2026',
    description: 'Deslocamento para audiência',
    id: 'travel',
    receipts: 0,
  },
]

export const caseExpenseTotals: readonly RecordGroupFinance4Total[] = [
  {
    id: 'reimbursed',
    label: 'Reembolsado',
    tone: 'success',
    value: 'R$ 412,50',
  },
  {
    id: 'reimbursable',
    label: 'A reembolsar',
    tone: 'warning',
    value: 'R$ 86,40',
  },
  { id: 'total', label: 'Total', value: 'R$ 728,90' },
]

const caseExpenseAmounts: Record<string, number> = {
  'filing-fee': 412.5,
  notary: 86.4,
  travel: 230,
}

export const caseExpenseReimbursementOf = (
  expense: RecordGroupFinance4Expense,
) => expense.reimbursement ?? 'none'

export const caseExpenseFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todos os reembolsos',
    id: 'reimbursement',
    label: 'Reembolso',
    options: [
      { label: 'Reembolsado', value: 'reimbursed' },
      { label: 'Reembolsável', value: 'reimbursable' },
      { label: 'Sem reembolso', value: 'none' },
    ],
  },
]

export const caseExpenseSortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Data', value: 'date' },
  { label: 'Valor', value: 'amount' },
]

export const compareCaseExpenses = (
  a: RecordGroupFinance4Expense,
  b: RecordGroupFinance4Expense,
  sort: string,
) =>
  sort === 'amount'
    ? (caseExpenseAmounts[b.id] ?? 0) - (caseExpenseAmounts[a.id] ?? 0)
    : a.date.localeCompare(b.date)

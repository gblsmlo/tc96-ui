import {
  CheckCircleIcon,
  PencilSimpleIcon,
  XCircleIcon,
} from '@phosphor-icons/react'
import type {
  RecordGroupFinance2Entry,
  RecordGroupFinance2Labels,
  RecordGroupFinance2Total,
} from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-2'
import { propertyLabels, statusLabels } from '@tc96/ui/lib/vocabulary'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { shellLabels } from './shell.tsx'

export const financeEntryLabels: Partial<RecordGroupFinance2Labels> = {
  ...shellLabels,
  add: 'Novo lançamento',
  empty: 'Nenhum lançamento ainda',
  loading: 'Carregando lançamentos',
  rowActions: (description) => `Ações de ${description}`,
  status: {
    canceled: statusLabels.canceled,
    overdue: 'Vencido',
    paid: 'Pago',
    pending: 'A vencer',
  },
  title: 'Lançamentos',
}

const payable = [
  {
    icon: <CheckCircleIcon aria-hidden="true" />,
    id: 'mark-paid',
    label: 'Marcar como pago',
  },
  {
    icon: <PencilSimpleIcon aria-hidden="true" />,
    id: 'edit',
    label: 'Editar',
  },
  {
    destructive: true,
    icon: <XCircleIcon aria-hidden="true" />,
    id: 'cancel',
    label: 'Cancelar lançamento',
  },
]

export const financeEntries: readonly RecordGroupFinance2Entry[] = [
  {
    actions: payable,
    amount: 'R$ 4.500,00',
    description: 'Honorários, parcela 1',
    direction: 'income',
    dueAt: '2026-10-10',
    dueLabel: '10 out',
    dueTitle: '10/10/2026',
    id: 'fee-1',
    status: 'paid',
  },
  {
    actions: payable,
    amount: 'R$ 4.500,00',
    description: 'Honorários, parcela 2',
    direction: 'income',
    dueAt: '2026-11-10',
    dueLabel: '10 nov',
    dueTitle: '10/11/2026',
    id: 'fee-2',
    status: 'overdue',
  },
  {
    actions: payable,
    amount: 'R$ 4.500,00',
    description: 'Honorários, parcela 3',
    direction: 'income',
    dueAt: '2026-12-10',
    dueLabel: '10 dez',
    dueTitle: '10/12/2026',
    id: 'fee-3',
    status: 'pending',
  },
  {
    actions: payable,
    amount: 'R$ 380,00',
    description: 'Custas processuais',
    direction: 'expense',
    dueAt: '2026-11-18',
    dueLabel: '18 nov',
    dueTitle: '18/11/2026',
    id: 'costs',
    status: 'canceled',
  },
]

export const financeEntryTotals: readonly RecordGroupFinance2Total[] = [
  {
    id: 'received',
    label: 'Total recebido',
    tone: 'success',
    value: 'R$ 4.500,00',
  },
  { id: 'open', label: 'Total em aberto', value: 'R$ 9.000,00' },
  {
    id: 'overdue',
    label: 'Total vencido',
    tone: 'danger',
    value: 'R$ 4.500,00',
  },
]

const financeAmounts: Record<string, number> = {
  costs: 380,
  'fee-1': 4500,
  'fee-2': 4500,
  'fee-3': 4500,
}

export const financeEntryStatusOf = (entry: RecordGroupFinance2Entry) =>
  entry.status

export const financeEntryFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todos os status',
    id: 'status',
    label: propertyLabels.status,
    options: [
      { label: 'Pago', value: 'paid' },
      { label: 'A vencer', value: 'pending' },
      { label: 'Vencido', value: 'overdue' },
      { label: statusLabels.canceled, value: 'canceled' },
    ],
  },
]

export const financeEntrySortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Vencimento', value: 'due' },
  { label: 'Valor', value: 'amount' },
]

export const compareFinanceEntries = (
  a: RecordGroupFinance2Entry,
  b: RecordGroupFinance2Entry,
  sort: string,
) =>
  sort === 'amount'
    ? (financeAmounts[b.id] ?? 0) - (financeAmounts[a.id] ?? 0)
    : a.dueAt.localeCompare(b.dueAt)

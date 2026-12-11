import {
  ArrowUUpLeftIcon,
  ChatCircleIcon,
  CheckCircleIcon,
  DownloadSimpleIcon,
  FlagIcon,
  ListNumbersIcon,
  NotePencilIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { formatDate, parseDayOrInstant } from '@tc96/ui/helpers/date'
import { createAmountFormatter } from '@tc96/ui/helpers/format'
import {
  accountTypeIcons,
  accountTypeLabels,
  accountTypes,
  defineStatusAppearance,
  directionAppearance,
  paymentMethodIcons,
  propertyIcons,
  stateLabels,
  statusLabels,
  type VocabularyAppearance,
} from '@tc96/ui/lib/vocabulary'
import type { CollectionViewIcon } from '@tc96/ui/patterns/collection-view/parts'
import type { DataOptionAppearance } from '../shared/properties/types'
import type {
  FinanceAccountType,
  FinanceChargeStatus,
  FinanceContext,
  FinanceDirection,
  FinanceEntryKind,
  FinanceEntryType,
  FinanceFeeType,
  FinancePartsOptions,
  FinancePaymentMethod,
  FinancePaymentStatus,
  FinanceSituation,
  FinanceStageOption,
  FinanceStatementLineKind,
} from './types'

export const financeContexts: readonly FinanceContext[] = [
  'entries',
  'receivables',
  'statement',
  'clientMoney',
  'payments',
]

export const financeSituations: readonly FinanceSituation[] = [
  'open',
  'overdue',
  'settled',
  'renegotiated',
  'canceled',
]

export const financeSituationAppearance =
  defineStatusAppearance<FinanceSituation>({
    canceled: 'canceled',
    open: 'open',
    overdue: 'overdue',
    renegotiated: 'renegotiated',
    settled: 'paid',
  })

export const financeEntryKinds: readonly FinanceEntryKind[] = [
  'fee',
  'other_income',
  'expense',
  'transfer',
  'expense_reimbursement',
  'client_money_in',
  'client_money_out',
]

export const financeKindDirection = {
  client_money_in: 'in',
  client_money_out: 'out',
  expense: 'out',
  expense_reimbursement: 'in',
  fee: 'in',
  other_income: 'in',
  transfer: 'none',
} as const satisfies Record<FinanceEntryKind, FinanceDirection>

export const financeKindAppearance: Record<
  FinanceEntryKind,
  DataOptionAppearance
> = {
  client_money_in: directionAppearance[financeKindDirection.client_money_in],
  client_money_out: directionAppearance[financeKindDirection.client_money_out],
  expense: directionAppearance[financeKindDirection.expense],
  expense_reimbursement:
    directionAppearance[financeKindDirection.expense_reimbursement],
  fee: directionAppearance[financeKindDirection.fee],
  other_income: directionAppearance[financeKindDirection.other_income],
  transfer: directionAppearance[financeKindDirection.transfer],
}

export const financeCategoryDirectionOf = {
  in: 'income',
  none: null,
  out: 'expense',
} as const satisfies Record<FinanceDirection, 'expense' | 'income' | null>

export const financeEntryTypes: readonly FinanceEntryType[] = [
  'income',
  'expense',
  'transfer',
]

export const financeFeeTypes: readonly FinanceFeeType[] = [
  'contractual',
  'success',
  'sucumbencia',
]

export const financeChargeStatuses: readonly FinanceChargeStatus[] = [
  'active',
  'paid',
  'canceled',
  'amount_mismatch',
  'paid_after_cancel',
]

export const financeChargeAppearance =
  defineStatusAppearance<FinanceChargeStatus>({
    active: 'active',
    amount_mismatch: 'blocked',
    canceled: 'canceled',
    paid: 'paid',
    paid_after_cancel: 'blocked',
  })

export const financePaymentStatuses: readonly FinancePaymentStatus[] = [
  'settled',
  'pending',
  'refunded',
  'failed',
]

export const financePaymentStatusAppearance =
  defineStatusAppearance<FinancePaymentStatus>({
    failed: 'failed',
    pending: 'pending',
    refunded: 'refunded',
    settled: 'paid',
  })

export const financeAccountTypes: readonly FinanceAccountType[] = accountTypes

export const financeAccountTypeIcons = accountTypeIcons

export const financePaymentMethods: readonly FinancePaymentMethod[] = [
  'pix',
  'boleto',
  'card',
]

export const financePaymentMethodIcons = paymentMethodIcons

export const financeSignDirection = (cents: number): FinanceDirection => {
  if (cents > 0) return 'in'
  if (cents < 0) return 'out'
  return 'none'
}

export function parseFinanceAmount(
  text: string,
  locale: string,
): number | null {
  const decimal =
    new Intl.NumberFormat(locale)
      .formatToParts(1.1)
      .find((part) => part.type === 'decimal')?.value ?? '.'
  const digits = [...text]
    .filter((char) => /[0-9]/.test(char) || char === decimal)
    .join('')
    .replace(decimal, '.')
  if (!/[0-9]/.test(digits)) return null
  const value = Number(digits)
  return Number.isFinite(value) ? Math.round(value * 100) : null
}

export function formatFinanceDay(day: string, locale: string): string {
  const parsed = parseDayOrInstant(day.slice(0, 10))
  return parsed ? formatDate(parsed, 'dateNumeric', { locale }) : ''
}

export function createFinanceAmountFormatter(currency: string, locale: string) {
  const plain = createAmountFormatter({ currency, locale })
  const signed = createAmountFormatter({
    currency,
    locale,
    signDisplay: 'exceptZero',
  })
  return (cents: number, direction: FinanceDirection = 'none') => {
    if (direction === 'none') return plain.format(cents / 100)
    const magnitude = Math.abs(cents) / 100
    return signed.format(direction === 'in' ? magnitude : -magnitude)
  }
}

/** Texts every finance definition carries, merged into its `texts`. */
export const financeTexts = {
  accountTypes: accountTypeLabels,
  accountWithType: '{account} ({type})',
  amountIn: 'Entrada de {amount}',
  amountOut: 'Saída de {amount}',
  export: 'Exportar',
  noValue: '—',
  transferAccounts: '{from} → {to}',
  viewList: 'Visões',
  visibleColumns: 'Colunas exibidas',
}

export function financeStageOptions<TStage extends string>(
  values: readonly TStage[],
  labels: Readonly<Record<TStage, string>>,
  appearance: Readonly<Record<TStage, VocabularyAppearance>>,
): FinanceStageOption[] {
  return values.map((value) => ({
    icon: appearance[value].icon,
    id: value,
    label: labels[value],
    tone: appearance[value].tone,
  }))
}

/** The option labels the finance definitions and cells share. */
export const financeLabels = {
  chargeStatuses: {
    active: 'Ativa',
    amount_mismatch: 'Valor divergente',
    canceled: statusLabels.canceled,
    paid: 'Paga',
    paid_after_cancel: 'Paga após cancelamento',
  },
  feeTypes: {
    contractual: 'Contratual',
    success: 'Êxito',
    sucumbencia: 'Sucumbência',
  },
  kinds: {
    client_money_in: 'Valor do cliente',
    client_money_out: 'Repasse ao cliente',
    expense: 'Despesa',
    expense_reimbursement: 'Reembolso de despesa',
    fee: 'Receita',
    other_income: 'Receita',
    transfer: 'Transferência',
  },
  paymentStatuses: {
    failed: stateLabels.failed,
    pending: stateLabels.pending,
    refunded: stateLabels.refunded,
    settled: stateLabels.paid,
  },
  situations: {
    canceled: statusLabels.canceled,
    open: stateLabels.open,
    overdue: stateLabels.overdue,
    renegotiated: stateLabels.renegotiated,
    settled: stateLabels.paid,
  },
  statementKinds: {
    opening: 'Saldo inicial',
    reversal: 'Estorno',
    settlement: 'Pagamento',
    transfer_in: 'Transferência recebida',
    transfer_out: 'Transferência enviada',
  },
  types: { expense: 'Despesa', income: 'Receita', transfer: 'Transferência' },
} as const satisfies {
  chargeStatuses: Record<FinanceChargeStatus, string>
  feeTypes: Record<FinanceFeeType, string>
  kinds: Record<FinanceEntryKind, string>
  paymentStatuses: Record<FinancePaymentStatus, string>
  situations: Record<FinanceSituation, string>
  statementKinds: Record<FinanceStatementLineKind, string>
  types: Record<FinanceEntryType, string>
}

/** Every icon key the finance definitions name: column, filter and action icons, and the account types of the Conta options. */
export const financeIcons = {
  ...accountTypeIcons,
  account: propertyIcons.account,
  amount: propertyIcons.amount,
  balance: propertyIcons.balance,
  case: propertyIcons.case,
  category: propertyIcons.category,
  charge: propertyIcons.charge,
  client: propertyIcons.client,
  collected: CheckCircleIcon,
  date: propertyIcons.date,
  delete: TrashIcon,
  due: propertyIcons.due,
  export: DownloadSimpleIcon,
  feeType: propertyIcons.feeType,
  flag: FlagIcon,
  installment: ListNumbersIcon,
  lastContact: ChatCircleIcon,
  method: propertyIcons.method,
  person: propertyIcons.person,
  reason: NotePencilIcon,
  refund: ArrowUUpLeftIcon,
  settle: CheckCircleIcon,
  status: propertyIcons.status,
  type: propertyIcons.type,
} as const satisfies Record<string, CollectionViewIcon>

/** The parts options before `Finance` lays its props over them: BRL in pt-BR, no catalog and no notice. */
export const financeDefaultOptions: FinancePartsOptions = {
  accounts: [],
  categories: [],
  exportError: false,
  exporting: false,
  formatAmount: createFinanceAmountFormatter('BRL', 'pt-BR'),
  truncated: false,
}

import {
  ArrowsClockwiseIcon,
  ArrowUUpLeftIcon,
  BriefcaseIcon,
  ChatCircleIcon,
  CheckCircleIcon,
  DownloadSimpleIcon,
  FlagIcon,
  ListNumbersIcon,
  NotePencilIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import type { CollectionIcon } from '@tc96/patterns/collection/parts'
import {
  accountTypeIcons,
  defineStatusAppearance,
  directionAppearance,
  paymentMethodIcons,
  propertyIcons,
  type VocabularyAppearance,
} from '@tc96/primitives/lib/vocabulary'
import type { DataOptionAppearance } from '../../shared/properties/types'
import {
  createFinanceAmountFormatter,
  financeKindDirection,
} from './finance-options'
import type {
  FinanceChargeStatus,
  FinanceEntryKind,
  FinancePartsOptions,
  FinancePaymentStatus,
  FinanceSituation,
  FinanceStageOption,
} from './types'

export const financeSituationAppearance =
  defineStatusAppearance<FinanceSituation>({
    canceled: 'canceled',
    open: 'open',
    overdue: 'overdue',
    renegotiated: 'renegotiated',
    settled: 'paid',
  })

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

export const financeChargeAppearance =
  defineStatusAppearance<FinanceChargeStatus>({
    active: 'active',
    amount_mismatch: 'blocked',
    canceled: 'canceled',
    paid: 'paid',
    paid_after_cancel: 'blocked',
  })

export const financePaymentStatusAppearance =
  defineStatusAppearance<FinancePaymentStatus>({
    failed: 'failed',
    pending: 'pending',
    refunded: 'refunded',
    settled: 'paid',
  })

export const financeAccountTypeIcons = accountTypeIcons

export const financePaymentMethodIcons = paymentMethodIcons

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
  reissue: ArrowsClockwiseIcon,
  service: BriefcaseIcon,
  settle: CheckCircleIcon,
  status: propertyIcons.status,
  type: propertyIcons.type,
} as const satisfies Record<string, CollectionIcon>

/** The parts options before `Finance` lays its props over them: BRL in en-US, no catalog and no notice. */
export const financeDefaultOptions: FinancePartsOptions = {
  accounts: [],
  categories: [],
  exportError: false,
  exporting: false,
  formatAmount: createFinanceAmountFormatter('BRL', 'en-US'),
  truncated: false,
}

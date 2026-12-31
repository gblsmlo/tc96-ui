import {
  NotePencilIcon,
  PercentIcon,
  PlusMinusIcon,
} from '@phosphor-icons/react'
import { recordSingleFinance1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-finance'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { directionAppearance } from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const entryTexts = recordSingleFinance1Texts.properties

export const entrySchema = defineRecordProperties({
  properties: [
    {
      id: 'kind',
      icon: 'type',
      kind: 'select',
      label: entryTexts.properties.kind.label,
      options: [
        {
          icon: 'moneyIn',
          label: entryTexts.properties.kind.options.fee.label,
          value: 'fee',
        },
        {
          icon: 'moneyIn',
          label: entryTexts.properties.kind.options.other_income.label,
          value: 'other_income',
        },
        {
          icon: 'moneyIn',
          label: entryTexts.properties.kind.options.expense_reimbursement.label,
          value: 'expense_reimbursement',
        },
        {
          icon: 'moneyIn',
          label: entryTexts.properties.kind.options.client_money_in.label,
          value: 'client_money_in',
        },
        {
          icon: 'moneyOut',
          label: entryTexts.properties.kind.options.expense.label,
          value: 'expense',
        },
        {
          icon: 'moneyOut',
          label: entryTexts.properties.kind.options.client_money_out.label,
          value: 'client_money_out',
        },
        {
          icon: 'transfer',
          label: entryTexts.properties.kind.options.transfer.label,
          value: 'transfer',
        },
      ],
      readOnly: true,
    },
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: entryTexts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'blocked' },
          label: entryTexts.properties.status.options.overdue.label,
          value: 'overdue',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: entryTexts.properties.status.options.settled.label,
          value: 'settled',
        },
        {
          appearance: { kind: 'status', value: 'in-review' },
          label: entryTexts.properties.status.options.renegotiated.label,
          value: 'renegotiated',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: entryTexts.properties.status.options.canceled.label,
          value: 'canceled',
        },
      ],
    },
    {
      id: 'amount',
      currency: 'BRL',
      icon: 'amount',
      kind: 'money',
      label: entryTexts.properties.amount.label,
    },
    {
      id: 'discount',
      currency: 'BRL',
      icon: 'discount',
      kind: 'money',
      label: entryTexts.properties.discount.label,
      placeholder: entryTexts.properties.discount.placeholder,
    },
    {
      id: 'discountReason',
      icon: 'reason',
      hideEmpty: true,
      kind: 'text',
      label: entryTexts.properties.discountReason.label,
      readOnly: true,
    },
    {
      id: 'paidAmount',
      currency: 'BRL',
      icon: 'moneyIn',
      hideEmpty: true,
      kind: 'money',
      label: entryTexts.properties.paidAmount.label,
      readOnly: true,
    },
    {
      id: 'paidDifference',
      allowNegative: true,
      currency: 'BRL',
      icon: 'difference',
      hideEmpty: true,
      kind: 'money',
      label: entryTexts.properties.paidDifference.label,
      readOnly: true,
    },
    {
      id: 'dueOn',
      calendarDay: true,
      icon: 'due',
      kind: 'date',
      label: entryTexts.properties.dueOn.label,
    },
    {
      id: 'account',
      icon: 'account',
      kind: 'select',
      label: entryTexts.properties.account.label,
      placeholder: entryTexts.properties.account.placeholder,
    },
    {
      id: 'counterpartAccount',
      icon: 'transfer',
      hideEmpty: true,
      kind: 'select',
      label: entryTexts.properties.counterpartAccount.label,
    },
    {
      id: 'category',
      allowEmpty: true,
      icon: 'category',
      kind: 'select',
      label: entryTexts.properties.category.label,
      placeholder: entryTexts.properties.category.placeholder,
    },
    {
      id: 'costCenter',
      allowEmpty: true,
      icon: 'costCenter',
      kind: 'select',
      label: entryTexts.properties.costCenter.label,
      placeholder: entryTexts.properties.costCenter.placeholder,
    },
    {
      id: 'feeType',
      icon: 'feeType',
      hideEmpty: true,
      kind: 'select',
      label: entryTexts.properties.feeType.label,
      options: [
        {
          label: entryTexts.properties.feeType.options.contractual.label,
          value: 'contractual',
        },
        {
          label: entryTexts.properties.feeType.options.success.label,
          value: 'success',
        },
        {
          label: entryTexts.properties.feeType.options.sucumbencia.label,
          value: 'sucumbencia',
        },
      ],
      readOnly: true,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: entryTexts.properties.owner.label,
      placeholder: entryTexts.properties.owner.placeholder,
    },
  ],
})

export const entryIcons = {
  difference: PlusMinusIcon,
  discount: PercentIcon,
  moneyIn: directionAppearance.in.icon,
  moneyOut: directionAppearance.out.icon,
  reason: NotePencilIcon,
  transfer: directionAppearance.none.icon,
}

const teamMembers = [
  {
    imageUrl: avatarUrl('Marina Costa'),
    label: 'Marina Costa',
    value: 'marina',
  },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
]

export const entryOptions = {
  account: [
    { label: 'Itaú PJ', value: 'Itaú PJ' },
    { label: 'Banco do Brasil', value: 'Banco do Brasil' },
    { label: 'Caixa do escritório', value: 'Caixa do escritório' },
  ],
  category: [
    { label: 'Honorários', value: 'Honorários' },
    { label: 'Reembolsos', value: 'Reembolsos' },
  ],
  costCenter: [
    { label: 'Consumidor', value: 'Consumidor' },
    { label: 'Trabalhista', value: 'Trabalhista' },
  ],
  owner: teamMembers,
}

export const entryValue: RecordPropertiesValue<typeof entrySchema> = {
  account: 'Itaú PJ',
  amount: 85000,
  category: 'Honorários',
  costCenter: 'Consumidor',
  counterpartAccount: null,
  discount: null,
  discountReason: null,
  dueOn: '2026-11-10',
  feeType: 'contractual',
  kind: 'fee',
  owner: 'marina',
  paidAmount: null,
  paidDifference: null,
  status: 'overdue',
}

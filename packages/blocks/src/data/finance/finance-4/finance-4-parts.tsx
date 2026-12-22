import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  financeDefaultOptions,
  financeIcons,
  financePaymentMethodIcons,
  financePaymentStatusAppearance,
  financeStageOptions,
} from '../shared/finance-appearance'
import {
  FinanceAmountField,
  FinanceDateField,
  FinanceStageField,
  FinanceTextField,
  FinanceTitleCell,
} from '../shared/finance-fields'
import { financeLabels } from '../shared/finance-labels'
import { financePaymentStatuses } from '../shared/finance-options'
import { FinanceExportButton } from '../shared/finance-slots'
import type { FinancePartsOptions } from '../shared/types'
import { finance4Definition } from './finance-4-definition'

const { paymentStatuses } = financeLabels

const paymentStageOptions = financeStageOptions(
  financePaymentStatuses,
  paymentStatuses,
  financePaymentStatusAppearance,
)

export const finance4Parts = defineCollectionParts<
  typeof finance4Definition,
  FinancePartsOptions
>(finance4Definition, {
  cells: {
    id: ({ record }) => <FinanceTextField value={record.id} />,
    title: FinanceTitleCell,
    client: ({ record }) => <FinanceTextField value={record.client} />,
    amount: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.amountCents}
        label={cell.labels.columns.amount}
      />
    ),
    status: ({ labels, record, report }) => (
      <FinanceStageField
        label={labels.columns.status}
        onChange={
          record.canEditStatus
            ? (stage) => {
                const value = financePaymentStatuses.find(
                  (item) => item === stage,
                )
                if (value)
                  report({
                    field: 'status',
                    id: record.id,
                    type: 'edit',
                    value,
                  })
              }
            : undefined
        }
        options={paymentStageOptions.filter(
          (stage) => stage.id !== 'failed' || record.status === 'failed',
        )}
        value={record.status}
      />
    ),
    method: ({ labels, record }) => {
      const Icon = financePaymentMethodIcons[record.method]
      if (!Icon) return null
      return (
        <span className="flex min-w-0 items-center gap-2">
          <Icon aria-hidden="true" className="size-4 shrink-0" />
          <span className="truncate">
            {labels.options.method[record.method]}
            {record.method === 'card' && record.lastFour
              ? ` •••• ${record.lastFour}`
              : ''}
          </span>
        </span>
      )
    },
    date: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.date}
        value={cell.record.occurredAt}
      />
    ),
  },
  icons: financeIcons,
  slots: { toolbarEnd: FinanceExportButton },
  options: financeDefaultOptions,
})

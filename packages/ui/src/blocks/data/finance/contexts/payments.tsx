import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import {
  FinanceAmountField,
  FinanceDateField,
  FinanceStageField,
  FinanceTextField,
} from '../finance-fields'
import {
  financePaymentMethodIcons,
  financePaymentMethods,
  financePaymentStatusAppearance,
  financePaymentStatuses,
} from '../finance-options'
import { createPaymentsSelectionActions } from '../finance-selection-actions'
import type {
  FinancePayment,
  FinancePaymentColumnId,
  FinancePaymentSort,
  FinancePaymentView,
} from '../types'
import {
  type FinanceDefinition,
  type FinanceExtraFilter,
  type FinanceStageOption,
  financeField,
  financeFixedStages,
} from './definition'

const field = financeField<FinancePayment>

const stagesForPayment = (
  item: FinancePayment,
  stages: readonly FinanceStageOption[],
) => stages.filter((stage) => stage.id !== 'failed' || item.status === 'failed')

export const financePaymentColumns: readonly FinancePaymentColumnId[] = [
  'title',
  'client',
  'amount',
  'status',
  'method',
  'date',
]

export const financePaymentDefinition: FinanceDefinition<
  FinancePayment,
  FinancePaymentColumnId,
  FinancePaymentView,
  FinancePaymentSort
> = {
  canSelect: ({ onBulkFlag, onBulkRefund, onExportSelected }) =>
    Boolean(onBulkFlag || onBulkRefund || onExportSelected),
  columns: financePaymentColumns,
  context: 'payments',
  defaultVisibleColumns: financePaymentColumns,
  fields: {
    amount: field(
      propertyIcons.amount,
      150,
      (item) => item.amountCents,
      (item, context, label) => (
        <FinanceAmountField
          cents={item.amountCents}
          context={context}
          label={label}
        />
      ),
    ),
    client: field(
      propertyIcons.client,
      220,
      (item) => item.client,
      (item) => <FinanceTextField value={item.client} />,
    ),
    date: field(
      propertyIcons.date,
      140,
      (item) => item.occurredAt,
      (item, context, label) => (
        <FinanceDateField
          context={context}
          label={label}
          value={item.occurredAt}
        />
      ),
    ),
    method: field(
      propertyIcons.method,
      180,
      (item) => item.method,
      (item, { labels }) => {
        const Icon = financePaymentMethodIcons[item.method]
        return (
          <span className="flex min-w-0 items-center gap-2">
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            <span className="truncate">
              {labels.paymentMethods[item.method]}
              {item.method === 'card' && item.lastFour
                ? ` •••• ${item.lastFour}`
                : ''}
            </span>
          </span>
        )
      },
    ),
    status: field(
      propertyIcons.status,
      150,
      (item) => item.status,
      (item, context, label) => (
        <FinanceStageField
          context={context}
          label={label}
          options={stagesForPayment(item, context.stages)}
          record={item}
          value={item.status}
        />
      ),
      { interactive: true, skeleton: 'badge' },
    ),
  },
  filters: ({ extras, filters, labels, setFilter }) => {
    const items: FinanceExtraFilter[] = []
    if (extras.onMethodFilterChange)
      items.push({
        allLabel: labels.allMethods,
        icon: propertyIcons.method,
        id: 'method',
        label: labels.method,
        onChange: (id) => setFilter('method', id),
        options: financePaymentMethods.map((id) => ({
          id,
          label: labels.paymentMethods[id],
        })),
        value: filters.method,
      })
    return items
  },
  getStageId: (item) => item.status,
  labels: (labels) => labels.contexts.payments,
  selectionActions: createPaymentsSelectionActions,
  settingsColumns: ['client', 'amount', 'status', 'method', 'date'],
  sorts: ['date', 'amount', 'client'],
  stageColumn: 'status',
  stages: ({ labels }) =>
    financeFixedStages(
      financePaymentStatuses,
      labels.paymentStatuses,
      financePaymentStatusAppearance,
    ),
  views: ['all'],
}

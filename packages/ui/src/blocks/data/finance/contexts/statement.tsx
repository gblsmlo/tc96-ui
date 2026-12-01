import { NotePencilIcon } from '@phosphor-icons/react'
import { Alert, AlertAction, AlertTitle } from '@tc96/ui/alert'
import { Button } from '@tc96/ui/button'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { FinanceAccountText, financeAccountOptions } from '../finance-accounts'
import {
  FinanceAmountField,
  FinanceDateField,
  FinanceTextField,
} from '../finance-fields'
import { financeSignDirection } from '../finance-options'
import type {
  FinanceLabels,
  FinanceStatementColumnId,
  FinanceStatementLine,
  FinanceStatementSort,
  FinanceStatementView,
} from '../types'
import {
  type FinanceDefinition,
  type FinanceExtraFilter,
  financeField,
} from './definition'

const field = financeField<FinanceStatementLine>

export const financeStatementColumns: readonly FinanceStatementColumnId[] = [
  'title',
  'day',
  'kind',
  'counterpartAccount',
  'category',
  'reason',
  'amount',
  'balance',
]

const directionOf = (line: FinanceStatementLine) =>
  line.kind === 'opening' ? 'none' : financeSignDirection(line.amountCents)

function kindLabel(labels: FinanceLabels, line: FinanceStatementLine): string {
  if (line.kind === 'settlement' && line.amountCents > 0) return labels.inflow
  if (line.kind === 'settlement' && line.amountCents < 0) return labels.outflow
  return labels.statementKinds[line.kind]
}

export const financeStatementDefinition: FinanceDefinition<
  FinanceStatementLine,
  FinanceStatementColumnId,
  FinanceStatementView,
  FinanceStatementSort
> = {
  columns: financeStatementColumns,
  context: 'statement',
  defaultVisibleColumns: [
    'title',
    'day',
    'kind',
    'category',
    'amount',
    'balance',
  ],
  fields: {
    amount: field(
      propertyIcons.amount,
      150,
      (item) => item.amountCents,
      (item, context, label) => (
        <FinanceAmountField
          cents={item.amountCents}
          context={context}
          direction={directionOf(item)}
          label={label}
          named
        />
      ),
    ),
    balance: field(
      propertyIcons.balance,
      220,
      (item) => item.balanceCents,
      (item, context, label) => (
        <FinanceAmountField
          cents={item.balanceCents}
          context={context}
          label={label}
        />
      ),
    ),
    category: field(
      propertyIcons.category,
      170,
      (item) => item.category,
      (item) => <FinanceTextField value={item.category} />,
    ),
    counterpartAccount: field(
      propertyIcons.account,
      170,
      (item) => item.counterpartAccount,
      (item, { labels }) => (
        <FinanceAccountText
          label={item.counterpartAccount}
          labels={labels}
          type={item.counterpartAccountType}
        />
      ),
    ),
    day: field(
      propertyIcons.date,
      120,
      (item) => item.day,
      (item, context, label) => (
        <FinanceDateField context={context} label={label} value={item.day} />
      ),
    ),
    kind: field(
      propertyIcons.type,
      190,
      (item) => item.kind,
      (item, { labels }) => (
        <FinanceTextField value={kindLabel(labels, item)} />
      ),
    ),
    reason: field(
      NotePencilIcon,
      200,
      (item) => item.reason,
      (item) => <FinanceTextField value={item.reason} />,
    ),
  },
  filters: ({ extras, filters, labels, setFilter }) => {
    const items: FinanceExtraFilter[] = []
    const { accounts = [], accountsLoading = false, periods = [] } = extras
    if (
      extras.onAccountFilterChange &&
      (accounts.length > 0 || accountsLoading)
    )
      items.push({
        icon: propertyIcons.account,
        id: 'account',
        label: labels.account,
        loading: accountsLoading,
        onChange: (id) => setFilter('account', id),
        options: financeAccountOptions(accounts, labels),
        value: filters.account,
      })
    if (extras.onPeriodChange && periods.length > 0)
      items.push({
        allLabel: labels.allPeriods,
        icon: propertyIcons.date,
        id: 'period',
        label: labels.period,
        onChange: (id) => setFilter('period', id),
        options: periods,
        value: filters.period,
      })
    return items
  },
  getOpenId: (item) => item.entryId ?? item.id,
  getRowCanOpen: (item) => item.entryId !== null,
  labels: (labels) => labels.contexts.statement,
  notice: ({ extras, labels }) => {
    const { exportError, exporting, onExport } = extras
    if (!exportError) return null
    return (
      <Alert variant="error">
        <AlertTitle>{labels.exportError}</AlertTitle>
        {onExport ? (
          <AlertAction>
            <Button
              disabled={exporting}
              onClick={onExport}
              size="sm"
              type="button"
              variant="outline"
            >
              {labels.exportRetry}
            </Button>
          </AlertAction>
        ) : null}
      </Alert>
    )
  },
  settingsColumns: [
    'day',
    'kind',
    'counterpartAccount',
    'category',
    'reason',
    'amount',
    'balance',
  ],
  sorts: [],
  views: ['all'],
}

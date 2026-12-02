'use client'

import { financeClientMoneyDefinition } from './contexts/client-money'
import { financeEntryDefinition } from './contexts/entries'
import { financePaymentDefinition } from './contexts/payments'
import { financeReceivableDefinition } from './contexts/receivables'
import { financeStatementDefinition } from './contexts/statement'
import { FinanceCollection } from './finance-collection'
import type { FinanceProps } from './types'

/** The one collection block of the finance domain. `context` picks what it lists: `entries`, `receivables`, `statement`, `clientMoney` or `payments`; every context renders as a table with the same toolbar, selection actions and pagination. Composes the shared data collection, `ActionBar`, `CollectionPagination`, the view settings sections and the text, date and select properties. Controlled: it never filters, sorts or pages `records`; amounts are integer cents and status labels come from `@tc96/ui/lib/vocabulary`. */
export function Finance(props: Readonly<FinanceProps>) {
  switch (props.context) {
    case 'clientMoney':
      return (
        <FinanceCollection
          key="clientMoney"
          {...props}
          definition={financeClientMoneyDefinition}
        />
      )
    case 'entries':
      return (
        <FinanceCollection
          key="entries"
          {...props}
          definition={financeEntryDefinition}
        />
      )
    case 'payments':
      return (
        <FinanceCollection
          key="payments"
          {...props}
          definition={financePaymentDefinition}
        />
      )
    case 'receivables':
      return (
        <FinanceCollection
          key="receivables"
          {...props}
          definition={financeReceivableDefinition}
        />
      )
    case 'statement':
      return (
        <FinanceCollection
          key="statement"
          {...props}
          definition={financeStatementDefinition}
        />
      )
  }
}

export const financeDefaultVisibleColumns = {
  clientMoney: financeClientMoneyDefinition.defaultVisibleColumns,
  entries: financeEntryDefinition.defaultVisibleColumns,
  payments: financePaymentDefinition.defaultVisibleColumns,
  receivables: financeReceivableDefinition.defaultVisibleColumns,
  statement: financeStatementDefinition.defaultVisibleColumns,
} as const

export const financeViews = {
  clientMoney: financeClientMoneyDefinition.views,
  entries: financeEntryDefinition.views,
  payments: financePaymentDefinition.views,
  receivables: financeReceivableDefinition.views,
  statement: financeStatementDefinition.views,
} as const

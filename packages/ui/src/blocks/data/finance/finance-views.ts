import type { CollectionDefinition } from '@tc96/ui/patterns/collection/core'
import { financeClientMoneyDefinition } from './finance-client-money-definition'
import { financeEntriesDefinition } from './finance-entries-definition'
import { financePaymentsDefinition } from './finance-payments-definition'
import { financeReceivablesDefinition } from './finance-receivables-definition'
import { financeStatementDefinition } from './finance-statement-definition'
import type { FinanceContext } from './types'

/** One definition per context: `Finance` mounts `financeViews[context]` unless `definition` overrides it. */
export const financeViews = {
  clientMoney: financeClientMoneyDefinition,
  entries: financeEntriesDefinition,
  payments: financePaymentsDefinition,
  receivables: financeReceivablesDefinition,
  statement: financeStatementDefinition,
} as const satisfies Record<FinanceContext, CollectionDefinition>

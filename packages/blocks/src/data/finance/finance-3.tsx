'use client'

import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import { Finance, type FinanceContextProps, type FinanceProps } from './finance'
import type { financeStatementDefinition } from './finance-statement-definition'

export type Finance3Props<
  D extends CollectionDefinition = typeof financeStatementDefinition,
> = Omit<FinanceContextProps<'statement', D>, 'context'>

/** Extrato bancário: the lines of an account by day, with the category editable on a line whose record allows `canEdit`; a line opens only with an `entryId`, and `open` reports that `entryId`. Controlled like every finance block: the page arrives in `records`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance3<
  const D extends CollectionDefinition = typeof financeStatementDefinition,
>(props: Finance3Props<D>): ReactNode {
  const mounted = { ...props, context: 'statement' } as unknown as FinanceProps
  return <Finance {...mounted} />
}

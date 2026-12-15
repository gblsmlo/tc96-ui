'use client'

import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import { Finance, type FinanceContextProps, type FinanceProps } from './finance'
import type { financeEntriesDefinition } from './finance-entries-definition'

export type Finance1Props<
  D extends CollectionDefinition = typeof financeEntriesDefinition,
> = Omit<FinanceContextProps<'entries', D>, 'context'>

/** Lançamentos: the entries with the views Todos, A receber and A pagar, paid, assigned, exported or deleted from the selection bar. Controlled like every finance block: the page arrives in `records`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance1<
  const D extends CollectionDefinition = typeof financeEntriesDefinition,
>(props: Finance1Props<D>): ReactNode {
  const mounted = { ...props, context: 'entries' } as unknown as FinanceProps
  return <Finance {...mounted} />
}

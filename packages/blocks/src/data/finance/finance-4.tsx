'use client'

import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import { Finance, type FinanceContextProps, type FinanceProps } from './finance'
import type { financePaymentsDefinition } from './finance-payments-definition'

export type Finance4Props<
  D extends CollectionDefinition = typeof financePaymentsDefinition,
> = Omit<FinanceContextProps<'payments', D>, 'context'>

/** Histórico de pagamentos: the payments received, refunded, flagged or exported from the selection bar. Controlled like every finance block: the page arrives in `records`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance4<
  const D extends CollectionDefinition = typeof financePaymentsDefinition,
>(props: Finance4Props<D>): ReactNode {
  const mounted = { ...props, context: 'payments' } as unknown as FinanceProps
  return <Finance {...mounted} />
}

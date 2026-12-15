'use client'

import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import { Finance, type FinanceContextProps, type FinanceProps } from './finance'
import type { financeReceivablesDefinition } from './finance-receivables-definition'

export type Finance2Props<
  D extends CollectionDefinition = typeof financeReceivablesDefinition,
> = Omit<FinanceContextProps<'receivables', D>, 'context'>

/** Cobrança: the installments to collect, with the service, the installment as `1 de 3` and the charge of each one. Controlled like every finance block: the page arrives in `records`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance2<
  const D extends CollectionDefinition = typeof financeReceivablesDefinition,
>(props: Finance2Props<D>): ReactNode {
  const mounted = {
    ...props,
    context: 'receivables',
  } as unknown as FinanceProps
  return <Finance {...mounted} />
}

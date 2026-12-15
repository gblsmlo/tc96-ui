'use client'

import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import { Finance, type FinanceContextProps, type FinanceProps } from './finance'
import type { financeClientMoneyDefinition } from './finance-client-money-definition'

export type Finance5Props<
  D extends CollectionDefinition = typeof financeClientMoneyDefinition,
> = Omit<FinanceContextProps<'clientMoney', D>, 'context'>

/** Valores de clientes: the balance held for each client. Controlled like every finance block: the page arrives in `records`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance5<
  const D extends CollectionDefinition = typeof financeClientMoneyDefinition,
>(props: Finance5Props<D>): ReactNode {
  const mounted = {
    ...props,
    context: 'clientMoney',
  } as unknown as FinanceProps
  return <Finance {...mounted} />
}

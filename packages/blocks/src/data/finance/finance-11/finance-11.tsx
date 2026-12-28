'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import { finance11Definition } from './finance-11-definition'
import { finance11Parts } from './finance-11-parts'
import { savingsGoalRowOf } from './goal-values'
import type { SavingsGoal } from './types'

export type Finance11Props<
  D extends CollectionDefinition = typeof finance11Definition,
> = Omit<FinanceBlockProps<D, SavingsGoal>, 'exporting'>

/** The savings goals as a Gallery or a Table: each with a meter of what is saved against its target, what is left, the amount a month that reaches it on its date, the date, its state and whose it is, a person or the house. The row menu contributes to a goal, edits, pauses, resumes or archives it, and New goal creates one. Controlled like every finance block: the amount a month and the state arrive ready, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. The actions are offered on a goal with `canEdit`, and a goal opens only when its record sets `canOpen`. */
export function Finance11<
  const D extends CollectionDefinition = typeof finance11Definition,
>(props: Finance11Props<D>): ReactNode {
  const { definition, parts, records, ...rest } =
    props as unknown as Finance11Props
  const rows = useMemo(() => records.map(savingsGoalRowOf), [records])
  const finance = useFinanceCollectionProps({
    ...rest,
    definition: definition ?? finance11Definition,
    parts: parts ?? finance11Parts,
    records: rows,
  })
  return <Collection {...finance} />
}

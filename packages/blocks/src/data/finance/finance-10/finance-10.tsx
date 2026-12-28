'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { CollectionParts } from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import type { FinancePartsOptions } from '../shared/types'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import { budgetRowOf } from './budget-values'
import { finance10Definition } from './finance-10-definition'
import { finance10Parts } from './finance-10-parts'
import type { BudgetLine, BudgetMonth, Finance10PartsOptions } from './types'

export type Finance10Props<
  D extends CollectionDefinition = typeof finance10Definition,
> = Omit<FinanceBlockProps<D, BudgetLine>, 'exporting' | 'parts'> & {
  /** The month as a whole: which month it is (`YYYY-MM`), with what was planned and spent. Without it the strip above the lines is hidden; it also hides while the first load runs and after an error. */
  month?: BudgetMonth
  /** Overrides the default `finance10Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, Finance10PartsOptions>
  /** A save is in flight: Save changes shows its pending state, and Discard and Copy last month are disabled. */
  saving?: boolean
  /** Unsaved planned amounts across every page; when set, the save bar shows below the lines and reports the `save` and `discard` events. */
  unsavedCount?: number
  /** Share of the planned amount from which a line warns, as a ratio; 0.8 by default. A line is over above the planned amount. */
  warnFrom?: number
}

/** The budget of a month: one line per category with what was planned, spent and left and the share used, under a strip with the month as a whole. The planned amount is edited in place on a line with `canEdit`, and the edits are saved or discarded together from the save bar. Controlled like every finance block: it never adds transactions, reads a clock or keeps a draft; each confirmed cell reports `edit`, and the draft and its error come back as `plannedCents`, `savedPlannedCents` and `plannedError` of the records. Amounts are integer cents. */
export function Finance10<
  const D extends CollectionDefinition = typeof finance10Definition,
>(props: Finance10Props<D>): ReactNode {
  const {
    definition,
    month,
    parts,
    records,
    saving = false,
    unsavedCount,
    warnFrom,
    ...rest
  } = props as unknown as Finance10Props
  const base = parts ?? finance10Parts
  const share = warnFrom ?? base.options.warnFrom
  const rows = useMemo(
    () => records.map((line) => budgetRowOf(line, share)),
    [records, share],
  )
  const finance = useFinanceCollectionProps({
    ...rest,
    definition: definition ?? finance10Definition,
    parts: base as unknown as CollectionParts<
      typeof finance10Definition,
      FinancePartsOptions
    >,
    records: rows,
  })
  const { options } = finance.parts
  const busy = Boolean(rest.error || (rest.pending && records.length === 0))
  const shownMonth = busy ? undefined : month
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: {
        ...options,
        month: shownMonth,
        saving,
        unsavedCount,
        warnFrom: share,
      },
    }),
    [base, options, saving, share, shownMonth, unsavedCount],
  )
  return <Collection {...finance} parts={mountedParts} />
}

'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import type { CrmBlockProps } from '../shared/types'
import { crm3Definition } from './crm-3-definition'
import {
  activeCrmLeadsStageOf,
  crmLeadRowOf,
  crmLeadsCatalogsOf,
} from './crm-3-options'
import { crm3Parts } from './crm-3-parts'
import type {
  CrmLead,
  CrmLeadsOption,
  CrmLeadsPartsOptions,
  CrmLeadsPerson,
  CrmLeadsStage,
} from './types'

export type Crm3Props<D extends CollectionDefinition = typeof crm3Definition> =
  Omit<CrmBlockProps<D, CrmLeadsPartsOptions, CrmLead>, 'catalogs'> & {
    /** Every stage of the pipeline: the board draws the active ones and the inactive ones that hold a lead, the filters and the Mover para etapa action offer the active ones. */
    stages: readonly CrmLeadsStage[]
    /** The owners the Responsável cell, filter and action offer; the board draws a column per owner that holds a lead. */
    owners?: readonly CrmLeadsPerson[]
    /** The tag catalog of the Tags cell and filter. */
    tags?: readonly CrmLeadsOption[]
    /** ISO currency code of the amounts; defaults to `BRL`. */
    currency?: string
    /** Total value of each stage, shown in its column header instead of the sum of the column's leads. */
    stageValues?: CrmLeadsPartsOptions['stageValues']
    /** Some stages show only their first leads: the board shows a notice under the toolbar, except while the first load runs and after an error. */
    boardHasMore?: boolean
  }

const noOptions: readonly CrmLeadsOption[] = []

/** Leads: the pipeline as a board by Etapa, Responsável or Origem, or as Tabela. It builds the board catalogs from the leads on screen and drops a `move` to an inactive stage. Controlled: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Crm3<
  const D extends CollectionDefinition = typeof crm3Definition,
>(props: Crm3Props<D>): ReactNode {
  const {
    boardHasMore = false,
    currency = 'BRL',
    definition = crm3Definition,
    error,
    onAction,
    owners = noOptions,
    parts = crm3Parts,
    pending,
    records,
    stageValues,
    stages,
    tags = noOptions,
    ...rest
  } = props as unknown as Crm3Props
  const origins = definition.labels.options.origin
  const rows = useMemo(() => records.map(crmLeadRowOf), [records])
  const catalogs = useMemo(
    () => crmLeadsCatalogsOf({ leads: records, origins, owners, stages, tags }),
    [origins, owners, records, stages, tags],
  )
  const showsBoardNotice =
    boardHasMore && !error && !(pending && records.length === 0)
  const mountedParts = useMemo(
    () => ({
      ...parts,
      options: {
        ...parts.options,
        boardHasMore: showsBoardNotice,
        currency,
        stageValues,
        stages,
      },
    }),
    [currency, parts, showsBoardNotice, stageValues, stages],
  )
  // An inactive stage still draws its column while it holds leads, but takes no new ones.
  const report: typeof onAction = (action) => {
    const toInactiveStage =
      action.type === 'move' &&
      action.groupBy === 'stage' &&
      !activeCrmLeadsStageOf(stages, action.to)
    if (!toInactiveStage) onAction?.(action)
  }
  return (
    <Collection
      {...rest}
      catalogs={catalogs}
      definition={definition}
      error={error}
      onAction={report}
      parts={mountedParts}
      pending={pending}
      records={rows}
    />
  )
}

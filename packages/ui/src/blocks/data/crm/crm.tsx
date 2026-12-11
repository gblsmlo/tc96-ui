'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import type { CollectionViewInput } from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo } from 'react'
import { crmCompaniesView, crmPeopleView } from './crm-contacts-view'
import { crmLeadsView } from './crm-leads-view'
import { crmCompaniesParts, crmLeadsParts, crmPeopleParts } from './crm-parts'
import {
  activeCrmLeadsStageOf,
  crmLeadRowOf,
  crmLeadsCatalogsOf,
} from './options'
import type {
  CrmContactsCompany,
  CrmContactsPartsOptions,
  CrmContactsPerson,
  CrmLead,
  CrmLeadsOption,
  CrmLeadsPartsOptions,
  CrmLeadsPerson,
  CrmLeadsStage,
} from './types'

interface CrmViews {
  companies: typeof crmCompaniesView
  leads: typeof crmLeadsView
  people: typeof crmPeopleView
}

type CrmContext = keyof CrmViews

type CrmDefinitionOf<
  D extends CollectionViewInput | undefined,
  K extends CrmContext,
> = D extends CollectionViewInput ? D : CrmViews[K]

type CrmContextProps<
  K extends CrmContext,
  D extends CollectionViewInput,
  TOptions,
  TRecord,
  TOmitted extends string = never,
> = Omit<
  CollectionViewProps<D, TOptions>,
  'definition' | 'parts' | 'records' | TOmitted
> & {
  /** The screen: `people` and `companies` are the contacts as Lista or Tabela, `leads` is the leads board by stage, owner or origin and the leads table. */
  context: K
  /** Overrides the context's definition, typically produced with `extendCollectionView`. */
  definition?: D
  /** Overrides the context's parts map, typically produced with `defineCollectionParts`. */
  parts?: CollectionViewParts<NoInfer<D>, TOptions>
  /** The page to show, already filtered, sorted and paginated. */
  records: readonly TRecord[]
}

export type CrmContactsProps<
  K extends 'companies' | 'people' = 'companies' | 'people',
  D extends CollectionViewInput = CrmViews[K],
> = CrmContextProps<
  K,
  D,
  CrmContactsPartsOptions,
  K extends 'people' ? CrmContactsPerson : CrmContactsCompany
> & {
  /** The confirmed search text the toolbar's search field shows; the field reports the `search` event. */
  search?: string
}

export type CrmLeadsProps<D extends CollectionViewInput = typeof crmLeadsView> =
  CrmContextProps<'leads', D, CrmLeadsPartsOptions, CrmLead, 'catalogs'> & {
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

export type CrmProps<D extends CollectionViewInput | undefined = undefined> =
  | CrmContactsProps<'companies', CrmDefinitionOf<D, 'companies'>>
  | CrmContactsProps<'people', CrmDefinitionOf<D, 'people'>>
  | CrmLeadsProps<CrmDefinitionOf<D, 'leads'>>

const noOptions: readonly CrmLeadsOption[] = []

function CrmLeads({
  boardHasMore = false,
  context,
  currency = 'BRL',
  definition,
  error,
  onAction,
  owners = noOptions,
  parts,
  pending,
  records,
  stageValues,
  stages,
  tags = noOptions,
  ...rest
}: CrmLeadsProps) {
  const activeDefinition = definition ?? crmLeadsView
  const origins = activeDefinition.labels.options.origin
  const rows = useMemo(() => records.map(crmLeadRowOf), [records])
  const catalogs = useMemo(
    () => crmLeadsCatalogsOf({ leads: records, origins, owners, stages, tags }),
    [origins, owners, records, stages, tags],
  )
  const base = parts ?? crmLeadsParts
  const showsBoardNotice =
    boardHasMore && !error && !(pending && records.length === 0)
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: {
        ...base.options,
        boardHasMore: showsBoardNotice,
        currency,
        stageValues,
        stages,
      },
    }),
    [base, currency, showsBoardNotice, stageValues, stages],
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
    <CollectionView
      key={context}
      {...rest}
      catalogs={catalogs}
      definition={activeDefinition}
      error={error}
      onAction={report}
      parts={mountedParts}
      pending={pending}
      records={rows}
    />
  )
}

const contactDefaults = {
  companies: { definition: crmCompaniesView, parts: crmCompaniesParts },
  people: { definition: crmPeopleView, parts: crmPeopleParts },
} as const

function CrmContacts({
  context,
  definition,
  parts,
  search = '',
  ...rest
}: CrmContactsProps) {
  const defaults = contactDefaults[context]
  const base = parts ?? defaults.parts
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...base.options, search } }),
    [base, search],
  )
  const mounted = {
    ...rest,
    definition: definition ?? defaults.definition,
    parts: mountedParts,
  } as unknown as CollectionViewProps<
    typeof crmPeopleView,
    CrmContactsPartsOptions
  >
  return <CollectionView key={context} {...mounted} />
}

/**
 * The one CRM block, built on `CollectionView` with one definition and one
 * parts map per `context`: `crmPeopleView`, `crmCompaniesView` and
 * `crmLeadsView`. Changing `context` mounts the screen anew. The Pessoas and
 * Empresas items of the contacts switcher report a `view` change through
 * `onStateChange`; the consumer answers it by switching `context`. Controlled:
 * it never fetches, filters, sorts, pages or edits records; every gesture
 * reaches `onStateChange` or `onAction`.
 */
export function Crm<
  const D extends CollectionViewInput | undefined = undefined,
>(props: CrmProps<D>): ReactNode {
  const loose = props as unknown as CrmProps
  switch (loose.context) {
    case 'leads':
      return <CrmLeads {...loose} />
    case 'companies':
    case 'people':
      return <CrmContacts {...(loose as CrmContactsProps)} />
  }
}

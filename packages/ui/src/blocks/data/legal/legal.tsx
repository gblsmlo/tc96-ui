'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import {
  type CollectionViewState,
  initialCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewCatalogOption,
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo, useState } from 'react'
import {
  legalMatterKinds,
  legalMatterTakesPhase,
  legalMonitoringStates,
  legalMonitoringTakesState,
} from './legal-options'
import { legalParts } from './legal-parts'
import { type LegalViews, legalViews } from './legal-views'
import type {
  LegalContext,
  LegalMatter,
  LegalMonitoring,
  LegalPartsOptions,
  LegalPhase,
} from './types'

type LegalContextProps<K extends LegalContext> = {
  /** What the block lists: `matters`, `deadlines`, `publications`, `monitoring`, `contracts`, `fees` or `clients`. Changing it remounts the collection with the next context's initial state. */
  context: K
  /** Overrides the context's parts map from `legalParts`, for example without the `toolbarEnd` slot that draws Novo in `matters`. */
  parts?: CollectionViewParts<LegalViews[K], LegalPartsOptions>
  /** ISO currency code of the amounts, `BRL` by default. */
  currency?: string
} & Omit<
  CollectionViewProps<LegalViews[K], LegalPartsOptions>,
  'definition' | 'parts'
>

export type LegalProps = {
  [K in LegalContext]: LegalContextProps<K>
}[LegalContext]

type Catalogs = Readonly<
  Record<string, readonly CollectionViewCatalogOption[] | undefined>
>

function contextCatalogs(
  context: LegalContext,
  catalogs: Catalogs | undefined,
  view: string | null,
  selected: readonly object[],
): Catalogs | undefined {
  if (context === 'matters') {
    const all = (catalogs?.phases ?? []) as readonly LegalPhase[]
    const phases =
      view === 'lawsuit' || view === 'matter'
        ? all.filter((phase) => legalMatterTakesPhase({ kind: view }, phase))
        : all
    const matters = selected as readonly LegalMatter[]
    const { kinds } = legalViews.matters.texts
    return {
      ...catalogs,
      kinds: legalMatterKinds.map((id) => ({ id, label: kinds[id] })),
      phases,
      stageChoices: phases.filter((phase) =>
        matters.every((matter) => legalMatterTakesPhase(matter, phase)),
      ),
    }
  }
  if (context === 'monitoring') {
    const monitorings = selected as readonly LegalMonitoring[]
    const labels = legalViews.monitoring.labels.options.stage
    return {
      ...catalogs,
      stageChoices: legalMonitoringStates
        .filter((state) =>
          monitorings.every((item) => legalMonitoringTakesState(item, state)),
        )
        .map((id) => ({ id, label: labels[id] })),
    }
  }
  return catalogs
}

/** The one collection block of the legal domain, built on `CollectionView` with the definition of `legalViews[context]` and the parts of `legalParts[context]`: every context renders as a Tabela, and every one but `publications` also as a Kanban grouped by its stage. In `matters` the phases follow the view, and the Fase bulk action, like Situação in `monitoring`, offers only the stages every selected record takes. Controlled like `CollectionView`: it never fetches, filters, sorts, pages or edits records. */
export function Legal(props: LegalProps): ReactNode {
  const {
    catalogs,
    context,
    currency = 'BRL',
    defaultState,
    onStateChange,
    parts,
    records,
    state,
    ...rest
  } = props as unknown as LegalContextProps<LegalContext>
  const definition = legalViews[context]
  const [seen, setSeen] = useState<{
    context: LegalContext
    state: CollectionViewState
  }>()
  const shown: CollectionViewState =
    (state as CollectionViewState | undefined) ??
    (seen?.context === context
      ? seen.state
      : {
          ...(initialCollectionViewState(definition) as CollectionViewState),
          ...(defaultState as Partial<CollectionViewState>),
        })
  const selected = useMemo(
    () =>
      (records as readonly { id: string }[]).filter((record) =>
        shown.selectedIds.includes(record.id),
      ),
    [records, shown.selectedIds],
  )
  const mountedCatalogs = useMemo(
    () => contextCatalogs(context, catalogs as Catalogs, shown.view, selected),
    [catalogs, context, selected, shown.view],
  )
  const base = parts ?? legalParts[context]
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: {
        currency,
        phases: (catalogs as Catalogs | undefined)?.phases ?? [],
      },
    }),
    [base, catalogs, currency],
  )
  const mounted = {
    ...rest,
    catalogs: mountedCatalogs,
    defaultState,
    definition,
    onStateChange: (next: CollectionViewState, change: never) => {
      setSeen({ context, state: next })
      onStateChange?.(next as never, change)
    },
    parts: mountedParts,
    records,
    state,
  } as unknown as CollectionViewProps<LegalViews['matters'], LegalPartsOptions>
  return <CollectionView key={context} {...mounted} />
}

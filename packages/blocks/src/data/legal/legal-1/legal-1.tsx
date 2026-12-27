'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type {
  CollectionDefinition,
  CollectionState,
} from '@tc96/patterns/collection/core'
import { PageFrame } from '@tc96/patterns/page/composition/page-frame/page-frame'
import { type ReactNode, useMemo } from 'react'
import {
  legalMatterKinds,
  legalMatterTakesPhase,
} from '../shared/legal-options'
import type {
  LegalBlockProps,
  LegalMatterPending,
  LegalPhase,
} from '../shared/types'
import { useLegalShownState } from '../shared/use-legal-shown-state'
import { legal1Definition } from './legal-1-definition'
import { legal1Parts } from './legal-1-parts'
import {
  type Legal1StatId,
  type Legal1StatsProps,
  Legal1StatCards,
} from './legal-1-stats'

const noPhases: readonly LegalPhase[] = []

function currentStat(
  filters: CollectionState['filters'],
  view: string | null,
): Legal1StatId | null {
  if (filters.pending) return filters.pending as LegalMatterPending
  const whole = view === null || view === 'all'
  return whole && Object.keys(filters).length === 0 ? 'total' : null
}

export type Legal1Props<
  D extends CollectionDefinition = typeof legal1Definition,
> = LegalBlockProps<D> & Legal1StatsProps

/** Lawsuits e casos: the matters of the office as a Table, or as a Kanban by Fase, Tipo or Owner. The phases follow the view (Lawsuits or Matters), and the Fase bulk action offers only the phases every selected matter takes. With `stats` the numbers of the office stand above the list as cards, in the header of the page, and the one whose records the list shows is current. Controlled like `Collection`: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Legal1<
  const D extends CollectionDefinition = typeof legal1Definition,
>(props: Legal1Props<D>): ReactNode {
  const {
    catalogs,
    defaultState,
    definition = legal1Definition,
    onStateChange,
    onStatsRetry,
    parts = legal1Parts,
    records,
    renderLink,
    state,
    stats,
    statsError,
    statsPending,
    ...rest
  } = props as unknown as Legal1Props
  const shown = useLegalShownState({
    defaultState,
    definition,
    onStateChange,
    records,
    state,
  })
  const { selected, view } = shown
  const { kinds, stats: statsTexts } = definition.texts
  const all =
    (catalogs?.phases as readonly LegalPhase[] | undefined) ?? noPhases
  const mountedCatalogs = useMemo(() => {
    const phases =
      view === 'lawsuit' || view === 'matter'
        ? all.filter((phase) => legalMatterTakesPhase({ kind: view }, phase))
        : all
    return {
      ...catalogs,
      kinds: legalMatterKinds.map((id) => ({ id, label: kinds[id] })),
      phases,
      stageChoices: phases.filter((phase) =>
        selected.every((matter) => legalMatterTakesPhase(matter, phase)),
      ),
    }
  }, [all, catalogs, kinds, selected, view])
  const mountedParts = useMemo(
    () => ({ ...parts, options: { ...parts.options, phases: all } }),
    [all, parts],
  )
  return (
    <PageFrame
      header={
        stats || statsError || statsPending ? (
          <Legal1StatCards
            current={currentStat(shown.filters, view)}
            locale={rest.locale}
            onStatsRetry={onStatsRetry}
            renderLink={renderLink}
            stats={stats}
            statsError={statsError}
            statsPending={statsPending}
            texts={statsTexts}
          />
        ) : null
      }
    >
      <Collection
        {...rest}
        catalogs={mountedCatalogs}
        defaultState={defaultState}
        definition={definition}
        onStateChange={shown.onStateChange}
        parts={mountedParts}
        records={records}
        state={state}
      />
    </PageFrame>
  )
}

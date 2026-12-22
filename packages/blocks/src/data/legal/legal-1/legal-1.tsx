'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import {
  legalMatterKinds,
  legalMatterTakesPhase,
} from '../shared/legal-options'
import type { LegalBlockProps, LegalPhase } from '../shared/types'
import { useLegalShownState } from '../shared/use-legal-shown-state'
import { legal1Definition } from './legal-1-definition'
import { legal1Parts } from './legal-1-parts'

const noPhases: readonly LegalPhase[] = []

export type Legal1Props<
  D extends CollectionDefinition = typeof legal1Definition,
> = LegalBlockProps<D>

/** Processos e casos: the matters of the office as a Tabela, or as a Kanban by Fase, Tipo or Responsável. The phases follow the view (Processos or Casos), and the Fase bulk action offers only the phases every selected matter takes. Controlled like `Collection`: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Legal1<
  const D extends CollectionDefinition = typeof legal1Definition,
>(props: Legal1Props<D>): ReactNode {
  const {
    catalogs,
    defaultState,
    definition = legal1Definition,
    onStateChange,
    parts = legal1Parts,
    records,
    state,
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
  const { kinds } = definition.texts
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
  )
}

'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import {
  legalMonitoringStates,
  legalMonitoringTakesState,
} from '../shared/legal-options'
import type { LegalBlockProps } from '../shared/types'
import { useLegalShownState } from '../shared/use-legal-shown-state'
import { legal4Definition } from './legal-4-definition'
import { legal4Parts } from './legal-4-parts'

export type Legal4Props<
  D extends CollectionDefinition = typeof legal4Definition,
> = LegalBlockProps<D>

/** Monitoramento: the court monitoring of each Processo as a Tabela, or as a Kanban by Situação or Responsável. The Situação bulk action offers Falhou only when every selected record is in it. Controlled like `Collection`: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Legal4<
  const D extends CollectionDefinition = typeof legal4Definition,
>(props: Legal4Props<D>): ReactNode {
  const {
    catalogs,
    defaultState,
    definition = legal4Definition,
    onStateChange,
    parts = legal4Parts,
    records,
    state,
    ...rest
  } = props as unknown as Legal4Props
  const shown = useLegalShownState({
    defaultState,
    definition,
    onStateChange,
    records,
    state,
  })
  const { selected } = shown
  const labels = definition.labels.options.stage
  const mountedCatalogs = useMemo(
    () => ({
      ...catalogs,
      stageChoices: legalMonitoringStates
        .filter((id) =>
          selected.every((item) => legalMonitoringTakesState(item, id)),
        )
        .map((id) => ({ id, label: labels[id] })),
    }),
    [catalogs, labels, selected],
  )
  return (
    <Collection
      {...rest}
      catalogs={mountedCatalogs}
      defaultState={defaultState}
      definition={definition}
      onStateChange={shown.onStateChange}
      parts={parts}
      records={records}
      state={state}
    />
  )
}

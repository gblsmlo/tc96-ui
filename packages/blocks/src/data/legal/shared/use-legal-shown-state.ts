'use client'

import {
  type CollectionDefinition,
  type CollectionState,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import type { CollectionProps } from '@tc96/patterns/collection/parts'
import { useMemo, useState } from 'react'
import type { LegalPartsOptions } from './types'

type Mounted<D extends CollectionDefinition> = CollectionProps<
  D,
  LegalPartsOptions
>

type ShownStateInput<D extends CollectionDefinition> = Pick<
  Mounted<D>,
  'defaultState' | 'definition' | 'onStateChange' | 'records' | 'state'
>

/** Mirrors the state on screen: the view and the selected records decide which stages a block offers, and the filters which number is current. Pass the returned `onStateChange` to `Collection`. */
export function useLegalShownState<D extends CollectionDefinition>({
  defaultState,
  definition,
  onStateChange,
  records,
  state,
}: ShownStateInput<D>) {
  const [seen, setSeen] = useState<CollectionState>(() => ({
    ...initialCollectionState(definition as CollectionDefinition),
    ...(defaultState as Partial<CollectionState> | undefined),
  }))
  const { filters, selectedIds, view } =
    (state as CollectionState | undefined) ?? seen
  const selected = useMemo(
    () =>
      (records as readonly { id: string }[]).filter((record) =>
        selectedIds.includes(record.id),
      ) as unknown as Mounted<D>['records'],
    [records, selectedIds],
  )
  const reportState = (
    ...[next, change]: Parameters<NonNullable<typeof onStateChange>>
  ) => {
    setSeen(next as CollectionState)
    onStateChange?.(next, change)
  }
  return { filters, onStateChange: reportState, selected, view }
}

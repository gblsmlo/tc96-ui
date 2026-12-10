'use client'

import { useRef, useState } from 'react'
import { initialCollectionViewState } from '../lib/initial-collection-view-state'
import { nextCollectionViewState } from '../lib/next-collection-view-state'
import type { CollectionViewInput } from '../types/definition'
import type {
  CollectionViewChangeOf,
  CollectionViewStateOf,
} from '../types/state'

export interface UseCollectionViewStateOptions<D extends CollectionViewInput> {
  definition: D
  state?: CollectionViewStateOf<D>
  defaultState?: Partial<CollectionViewStateOf<D>>
  onStateChange?: (
    next: CollectionViewStateOf<D>,
    change: CollectionViewChangeOf<D>,
  ) => void
}

export interface UseCollectionViewStateReturn<D extends CollectionViewInput> {
  state: CollectionViewStateOf<D>
  apply: (change: CollectionViewChangeOf<D>) => CollectionViewStateOf<D>
}

export function useCollectionViewState<const D extends CollectionViewInput>(
  options: UseCollectionViewStateOptions<D>,
): UseCollectionViewStateReturn<D> {
  const { definition, defaultState, onStateChange, state: controlled } = options
  const [stored, setStored] = useState<CollectionViewStateOf<D>>(() => ({
    ...initialCollectionViewState(definition),
    ...defaultState,
  }))
  const current = controlled ?? stored
  const latest = useRef(current)
  latest.current = current

  const apply = (change: CollectionViewChangeOf<D>) => {
    const previous = latest.current
    const next = nextCollectionViewState(definition, previous, change)
    if (next === previous) return previous
    if (controlled === undefined) {
      latest.current = next
      setStored(next)
    }
    onStateChange?.(next, change)
    return next
  }

  return { state: current, apply }
}

'use client'

import { useMemo, useState } from 'react'
import { initialCollectionState } from '../lib/initial-collection-state'
import type { CollectionDefinition } from '../types/definition'
import type { CollectionChangeOf, CollectionStateOf } from '../types/state'

export interface UseCollectionStateMirrorOptions<
  D extends CollectionDefinition,
> {
  /** The definition `Collection` mounts; its initial state is the fallback before the first change. */
  definition: D
  /** The consumer's controlled state; when set it is what the hook returns. */
  state?: CollectionStateOf<D>
  /** The state before the first change, over the definition's initial state. */
  defaultState?: Partial<CollectionStateOf<D>>
  /** The consumer's change handler, called after the mirror stores the state. */
  onStateChange?: (
    next: CollectionStateOf<D>,
    change: CollectionChangeOf<D>,
  ) => void
  /** Drops the mirrored state when it changes, for a block that switches definitions without remounting. */
  resetKey?: unknown
}

export interface UseCollectionStateMirrorReturn<
  D extends CollectionDefinition,
> {
  /** The state `Collection` shows, for a block to derive rows or catalogs from it. */
  state: CollectionStateOf<D>
  /** Pass to `Collection` in place of the consumer's handler. */
  onStateChange: (
    next: CollectionStateOf<D>,
    change: CollectionChangeOf<D>,
  ) => void
}

/** Mirrors the state of a `Collection` so the block that mounts it can read it, for example to derive catalogs from the selection. Pass `onStateChange` to `Collection` and leave `state` and `defaultState` as the consumer gave them. */
export function useCollectionStateMirror<const D extends CollectionDefinition>(
  options: UseCollectionStateMirrorOptions<D>,
): UseCollectionStateMirrorReturn<D> {
  const { defaultState, definition, onStateChange, resetKey, state } = options
  const [seen, setSeen] = useState<{
    key: unknown
    state: CollectionStateOf<D>
  }>()
  const initial = useMemo(
    () =>
      ({
        ...initialCollectionState(definition),
        ...defaultState,
      }) as CollectionStateOf<D>,
    [defaultState, definition],
  )
  const mirrored =
    seen !== undefined && Object.is(seen.key, resetKey) ? seen.state : initial
  return {
    onStateChange: (next, change) => {
      setSeen({ key: resetKey, state: next })
      onStateChange?.(next, change)
    },
    state: state ?? mirrored,
  }
}

import type {
  CollectionChange,
  CollectionDefinition,
  CollectionState,
} from '@tc96/patterns/collection/core'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useMemo, useRef, useState } from 'react'
import { collectionPath } from './collection-api.ts'
import {
  collectionSettingsOf,
  readCollectionDraft,
  sameCollectionSettings,
  type StoredCollection,
  type StoredCollectionView,
  storedCollectionState,
  writeCollectionDraft,
} from './collection-storage.ts'

const noIds: readonly string[] = []

interface CollectionWrite {
  readonly body?: unknown
  readonly method: 'DELETE' | 'PUT'
  readonly path: string
}

const requestStored = async (
  path: string,
  init?: RequestInit,
): Promise<StoredCollection> => {
  const response = await fetch(path, init)
  if (!response.ok) throw new Error(`${path}: ${response.status}`)
  return response.json()
}

/** The state of one collection, by the `key` of its definition: each change goes to memory and to the local storage, and a save goes to the server. It opens on the unsaved changes, else on the saved view last chosen, else on the preference. */
export function useCollectionStorage(
  definition: CollectionDefinition,
  expandedIds: readonly string[] = noIds,
) {
  const path = collectionPath(definition.key)
  const queryKey = [path]
  const client = useQueryClient()
  const [restored] = useState(() => readCollectionDraft(definition))
  const [changed, setChanged] = useState(
    restored.state && { ...restored.state, expandedIds },
  )
  const { data: stored, isPending } = useQuery({
    queryFn: () => requestStored(path),
    queryKey,
  })
  const state = useMemo(() => {
    if (changed === null)
      return {
        ...storedCollectionState(definition, stored, restored.savedViewId),
        expandedIds,
      }
    const { savedViewId } = changed
    const removed =
      savedViewId !== null &&
      stored !== undefined &&
      !stored.views.some(({ id }) => id === savedViewId)
    return removed ? { ...changed, savedViewId: null } : changed
  }, [changed, definition, expandedIds, restored, stored])
  const latest = useRef(state)
  latest.current = state

  const commit = (next: CollectionState) => {
    latest.current = next
    setChanged(next)
    writeCollectionDraft(definition, next, client.getQueryData(queryKey))
  }

  const { isPending: saving, mutateAsync } = useMutation({
    mutationFn: ({ body, method, path: target }: CollectionWrite) =>
      requestStored(target, {
        body: JSON.stringify(body),
        headers: { 'Content-Type': 'application/json' },
        method,
      }),
    scope: { id: path },
  })

  const write = async (
    request: CollectionWrite,
    settle: (current: CollectionState) => CollectionState = (current) =>
      current,
  ) => {
    await client.cancelQueries({ queryKey })
    client.setQueryData(queryKey, await mutateAsync(request))
    commit(settle(latest.current))
  }

  const settings = () => collectionSettingsOf(definition, latest.current)
  const putView = (
    view: StoredCollectionView,
    settle?: (current: CollectionState) => CollectionState,
  ) =>
    write(
      { body: view, method: 'PUT', path: `${path}/views/${view.id}` },
      settle,
    )

  const { savedViewId } = state
  const savedView = stored?.views.find(({ id }) => id === savedViewId)

  return {
    createView: (label: string) => {
      const id = crypto.randomUUID()
      return putView({ id, label, settings: settings() }, (current) => ({
        ...current,
        savedViewId: id,
      }))
    },
    deleteView: (id: string) =>
      write({ method: 'DELETE', path: `${path}/views/${id}` }, (current) =>
        current.savedViewId === id
          ? { ...current, savedViewId: null }
          : current,
      ),
    duplicateView: (view: StoredCollectionView, label: string) =>
      putView({ ...view, id: crypto.randomUUID(), label }),
    modified:
      savedView !== undefined &&
      !sameCollectionSettings(definition, state, savedView.settings),
    onStateChange: (next: CollectionState, change: CollectionChange) => {
      if (change.type === 'savedView')
        return commit(
          storedCollectionState(definition, stored, change.savedViewId),
        )
      const leavesSavedView = change.type === 'view' && savedViewId !== null
      if (!leavesSavedView) return commit(next)
      const { filters, sort } = storedCollectionState(definition, stored, null)
      commit({ ...next, filters, sort })
    },
    /** Nothing is known yet about the state to open on, so the records wait. */
    pending: changed === null && isPending,
    /** Whether a save of the preference would change what the server has; unknown until it answers. */
    preferenceModified:
      stored && !sameCollectionSettings(definition, state, stored.preference),
    renameView: (view: StoredCollectionView, label: string) =>
      putView({ ...view, label }),
    savePreference: () =>
      write({
        body: settings(),
        method: 'PUT',
        path: `${path}/preference`,
      }),
    saving,
    /** Changes the state from outside the block, as a toolbar action of the screen does. */
    setState: commit,
    state,
    updateView: (view: StoredCollectionView) =>
      putView({ ...view, settings: settings() }),
    views: stored?.views ?? [],
    viewsLoading: isPending,
  }
}

export type CollectionStorage = ReturnType<typeof useCollectionStorage>

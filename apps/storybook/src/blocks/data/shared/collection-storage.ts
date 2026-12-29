import {
  type CollectionDefinition,
  type CollectionState,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import { hashKey } from '@tanstack/react-query'
import { z } from 'zod'

/** The part of the state of a collection that a saved view and the preference keep. */
export type CollectionSettings = Pick<
  CollectionState,
  | 'density'
  | 'filters'
  | 'groupBy'
  | 'layout'
  | 'layoutGroupBy'
  | 'pageSize'
  | 'showSubRecords'
  | 'sort'
  | 'view'
  | 'visibleColumns'
>

export interface StoredCollectionView {
  readonly id: string
  readonly label: string
  readonly settings: Partial<CollectionSettings>
}

/** What the server keeps for one collection. */
export interface StoredCollection {
  readonly preference: Partial<CollectionSettings> | null
  readonly views: readonly StoredCollectionView[]
}

export interface CollectionDraft {
  readonly savedViewId: string | null
  /** `null` when nothing is unsaved. */
  readonly state: CollectionState | null
}

const draftVersion = 1

const emptyDraft: CollectionDraft = { savedViewId: null, state: null }

export const collectionDraftKey = ({ key }: CollectionDefinition) =>
  `tc96:collection:${key}`

const oneOf = <T>(known: readonly unknown[], fallback: T) =>
  z.custom<T>((value) => known.includes(value)).catch(fallback)

function settingsSchema(definition: CollectionDefinition) {
  const initial: CollectionState = initialCollectionState(definition)
  const columns = definition.columns.map(({ id }) => id)
  const filters = Object.keys(definition.filters ?? {})
  const groupings = [null, ...Object.keys(definition.groupings ?? {})]
  return z.object({
    density: oneOf(['compact', 'medium', 'comfortable'], initial.density),
    filters: z
      .record(z.string(), z.union([z.string(), z.array(z.string())]))
      .transform((values) =>
        Object.fromEntries(
          Object.entries(values).filter(([id]) => filters.includes(id)),
        ),
      )
      .catch({ ...initial.filters } as Record<string, string | string[]>),
    groupBy: oneOf(groupings, initial.groupBy),
    layout: oneOf(Object.keys(definition.layouts), initial.layout),
    layoutGroupBy: z
      .record(z.string(), z.string().nullable())
      .transform((values) =>
        Object.fromEntries(
          Object.entries(values).filter(
            ([layout, grouping]) =>
              layout in definition.layouts && groupings.includes(grouping),
          ),
        ),
      )
      .catch({}),
    pageSize: oneOf(definition.pageSizes ?? [], initial.pageSize),
    showSubRecords: z.boolean().catch(initial.showSubRecords),
    sort: z
      .object({
        direction: z.enum(['asc', 'desc']),
        id: z.string().refine((id) => definition.sorts?.includes(id)),
      })
      .nullable()
      .catch(initial.sort),
    view: oneOf(
      [
        null,
        ...(definition.views?.items ?? []),
        ...(definition.record.favorite ? ['favorite'] : []),
      ],
      initial.view,
    ),
    visibleColumns: z
      .array(z.string())
      .transform((ids) => columns.filter((id) => ids.includes(id)))
      .refine((ids) => ids.length > 0)
      .catch([...initial.visibleColumns]),
  })
}

/** The settings of a stored value. What is missing, or names an id the definition does not declare, falls back to the default of the definition. */
export const collectionSettingsOf = (
  definition: CollectionDefinition,
  value: unknown,
): CollectionSettings => settingsSchema(definition).parse(value ?? {})

/** Whether two settings draw the same screen; the grouping a hidden layout kept does not count. */
export function sameCollectionSettings(
  definition: CollectionDefinition,
  a: unknown,
  b: unknown,
) {
  const shown = (value: unknown) =>
    hashKey([
      { ...collectionSettingsOf(definition, value), layoutGroupBy: undefined },
    ])
  return shown(a) === shown(b)
}

/** The state a saved view opens on, or the preference without one. */
export function storedCollectionState(
  definition: CollectionDefinition,
  stored: StoredCollection | undefined,
  savedViewId: string | null,
): CollectionState {
  const view = stored?.views.find(({ id }) => id === savedViewId)
  return {
    ...initialCollectionState(definition),
    ...collectionSettingsOf(
      definition,
      view ? view.settings : stored?.preference,
    ),
    savedViewId: view?.id ?? null,
  }
}

const draftSchema = z.object({
  value: z.object({
    savedViewId: z.string().nullable(),
    state: z
      .looseObject({ collapsedGroupIds: z.array(z.string()).catch([]) })
      .nullable(),
  }),
  version: z.literal(draftVersion),
})

export function readCollectionDraft(
  definition: CollectionDefinition,
): CollectionDraft {
  try {
    const { savedViewId, state } = draftSchema.parse(
      JSON.parse(localStorage.getItem(collectionDraftKey(definition)) ?? ''),
    ).value
    return {
      savedViewId,
      state: state && {
        ...initialCollectionState(definition),
        ...collectionSettingsOf(definition, state),
        collapsedGroupIds: state.collapsedGroupIds,
        savedViewId,
      },
    }
  } catch {
    return emptyDraft
  }
}

/** Keeps what the server does not have yet: the whole settings while they differ from it, else only the saved view on screen. */
export function writeCollectionDraft(
  definition: CollectionDefinition,
  state: CollectionState,
  stored: StoredCollection | undefined,
) {
  const { collapsedGroupIds, savedViewId } = state
  const saved =
    stored !== undefined &&
    collapsedGroupIds.length === 0 &&
    sameCollectionSettings(
      definition,
      state,
      storedCollectionState(definition, stored, savedViewId),
    )
  const value = {
    savedViewId,
    state: saved
      ? null
      : { ...collectionSettingsOf(definition, state), collapsedGroupIds },
  }
  try {
    if (saved && savedViewId === null)
      localStorage.removeItem(collectionDraftKey(definition))
    else
      localStorage.setItem(
        collectionDraftKey(definition),
        JSON.stringify({ value, version: draftVersion }),
      )
  } catch {
    // The browser may refuse the storage (blocked or full): the state stays in memory.
  }
}

'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import {
  type CollectionDefinition,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo, useState } from 'react'
import { support2Definition } from './support-2-definition'
import { supportRuleRowsOf } from './support-2-options'
import { support2Parts } from './support-2-parts'
import type { SupportRule, SupportRulesPartsOptions } from './types'

export type Support2Props<
  D extends CollectionDefinition = typeof support2Definition,
> = Omit<
  CollectionProps<D, SupportRulesPartsOptions>,
  'definition' | 'parts' | 'records'
> & {
  /** Overrides the definition of the block, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the parts map of the block, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, SupportRulesPartsOptions>
  /** The rules of the page, in evaluation order; the position column counts from the first rule of the first page. A drop or a keyboard move reports `reorder`, with the indexes of the page: move the rule and pass the new array. */
  records: readonly SupportRule[]
  /** Whether the order differs from the saved one; when set, the toolbar shows Restore order, enabled only when `true`, which reports the `resetOrder` event. */
  orderChanged?: boolean
}

/** Routing rules: the routing rules as a Table in evaluation order, reordered by drag or keyboard, each with its switch, with the row height and Save preference in the display menu. Controlled: it never fetches or reorders records; every gesture reaches `onAction`. A row opens only when its record sets `openable`. */
export function Support2<
  const D extends CollectionDefinition = typeof support2Definition,
>(props: Support2Props<D>): ReactNode {
  const {
    defaultState,
    definition = support2Definition,
    onStateChange,
    orderChanged,
    parts = support2Parts,
    records,
    state,
    ...rest
  } = props as unknown as Support2Props
  const [shownState, setShownState] = useState(() => ({
    ...initialCollectionState(definition),
    ...defaultState,
  }))
  const { page, pageSize } = state ?? shownState
  const offset = (page - 1) * (pageSize ?? 0)
  const rows = useMemo(
    () => supportRuleRowsOf(records, offset),
    [offset, records],
  )
  const mountedParts = useMemo(
    () => ({ ...parts, options: { ...parts.options, orderChanged } }),
    [orderChanged, parts],
  )
  return (
    <Collection
      {...rest}
      defaultState={defaultState}
      definition={definition}
      onStateChange={(next, change) => {
        setShownState(next)
        onStateChange?.(next, change)
      }}
      parts={mountedParts}
      records={rows}
      state={state}
    />
  )
}

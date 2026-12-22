'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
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
  /** The rules in evaluation order; the position column is the index plus one. A drop or a keyboard move reports `reorder`: move the rule and pass the new array. */
  records: readonly SupportRule[]
  /** Whether the order differs from the saved one; when set, the toolbar shows Restaurar ordem, enabled only when `true`, which reports the `resetOrder` event. */
  orderChanged?: boolean
}

/** Regras de roteamento: the routing rules as a Tabela in evaluation order, reordered by drag or keyboard, each with its switch. Controlled: it never fetches or reorders records; every gesture reaches `onAction`. A row opens only when its record sets `openable`. */
export function Support2<
  const D extends CollectionDefinition = typeof support2Definition,
>(props: Support2Props<D>): ReactNode {
  const {
    definition = support2Definition,
    orderChanged,
    parts = support2Parts,
    records,
    ...rest
  } = props as unknown as Support2Props
  const rows = useMemo(() => supportRuleRowsOf(records), [records])
  const mountedParts = useMemo(
    () => ({ ...parts, options: { ...parts.options, orderChanged } }),
    [orderChanged, parts],
  )
  return (
    <Collection
      {...rest}
      definition={definition}
      parts={mountedParts}
      records={rows}
    />
  )
}

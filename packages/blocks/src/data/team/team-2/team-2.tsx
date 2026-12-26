'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { team2Definition } from './team-2-definition'
import { team2Parts } from './team-2-parts'
import type { TeamWorkloadPartsOptions } from './types'

export type Team2Props<
  D extends CollectionDefinition = typeof team2Definition,
> = Omit<
  CollectionProps<D, TeamWorkloadPartsOptions>,
  'definition' | 'parts'
> & {
  /** Overrides the default `team2Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Ratio of planned to capacity from which a week is over. Defaults to 1, the whole capacity. */
  overFrom?: number
  /** Overrides the default `team2Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, TeamWorkloadPartsOptions>
}

/** The people of a team by how much work they have: this week against their capacity, the next weeks, the time off and the tasks with no estimate, with the row menu that moves work. Controlled: it never fetches, filters, sorts or pages. */
export function Team2<
  const D extends CollectionDefinition = typeof team2Definition,
>(props: Team2Props<D>): ReactNode {
  const { definition, overFrom, parts, ...rest } =
    props as unknown as Team2Props<typeof team2Definition>
  const base = parts ?? team2Parts
  const mountedParts = useMemo(
    () =>
      overFrom === undefined
        ? base
        : { ...base, options: { ...base.options, overFrom } },
    [base, overFrom],
  )
  return (
    <Collection
      {...rest}
      definition={definition ?? team2Definition}
      parts={mountedParts}
    />
  )
}

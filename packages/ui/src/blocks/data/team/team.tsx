'use client'

import { Collection } from '@tc96/ui/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/ui/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/ui/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { teamDefinition } from './team-definition'
import { teamParts } from './team-parts'
import type { TeamPartsOptions } from './types'

export type TeamProps<D extends CollectionDefinition = typeof teamDefinition> =
  Omit<CollectionProps<D, TeamPartsOptions>, 'definition' | 'parts'> & {
    /** Overrides the default `teamDefinition` definition, typically produced with `extendCollection`. */
    definition?: D
    /** Overrides the default `teamParts` map, typically produced with `defineCollectionParts`. */
    parts?: CollectionParts<NoInfer<D>, TeamPartsOptions>
    /** The state of Mostrar membros pausados; when set, the toolbar shows the switch, which reports the `showPaused` event. The block does not filter `records` by it. */
    showPaused?: boolean
  }

/** The team members as a Tabela built on `Collection` with `teamDefinition` and `teamParts` by default: avatar with presence, role, team, rating, last seen, activity, priority, location and join date, with sort, displayed columns, row height, the Papel and Time filters and Salvar preferência in the display menu, and the pagination with Linhas por página (10, 20 or 50). Controlled: it never fetches, filters, sorts or pages; the sort, the filters, the density, the visible columns, the page and the page size are `state`, while Mostrar membros pausados is a consumer value reported as the `showPaused` event. The filter options come from `catalogs` (`teamCatalogsOf`). A row opens only when its record sets `openable`. */
export function Team<
  const D extends CollectionDefinition = typeof teamDefinition,
>(props: TeamProps<D>): ReactNode {
  const { definition, parts, records, showPaused, ...rest } =
    props as unknown as TeamProps<typeof teamDefinition>
  const base = parts ?? teamParts
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: { ...base.options, showPaused },
    }),
    [base, showPaused],
  )
  const rows = useMemo(
    () =>
      records.map((record) => ({
        ...record,
        openable: record.openable === true,
      })),
    [records],
  )
  return (
    <Collection
      {...rest}
      definition={definition ?? teamDefinition}
      parts={mountedParts}
      records={rows}
    />
  )
}

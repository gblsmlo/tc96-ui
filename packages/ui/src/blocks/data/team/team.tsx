'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import type { CollectionViewInput } from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo } from 'react'
import { teamParts } from './team-parts'
import { teamView } from './team-view'
import type { TeamPartsOptions } from './types'

export type TeamProps<D extends CollectionViewInput = typeof teamView> = Omit<
  CollectionViewProps<D, TeamPartsOptions>,
  'definition' | 'pageCount' | 'pageSize' | 'parts' | 'total'
> & {
  /** Overrides the default `teamView` definition, typically produced with `extendCollectionView`. */
  definition?: D
  /** Overrides the default `teamParts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionViewParts<NoInfer<D>, TeamPartsOptions>
  /** The page on screen, from 1; 1 by default. */
  page?: number
  /** Without it the footer draws no pagination. */
  pageCount?: number
  /** Rows per page; with `total`, the footer shows the visible range. */
  pageSize?: number
  /** The choices of Linhas por página (10, 20 and 50 by default); `pageSize` joins them when it is not listed. */
  pageSizeOptions?: readonly number[]
  /** The state of Mostrar membros pausados; when set, the toolbar shows the switch, which reports the `showPaused` event. The block does not filter `records` by it. */
  showPaused?: boolean
  /** Members across every page. */
  total?: number
}

/** The team members as a Tabela built on `CollectionView` with `teamView` and `teamParts` by default: avatar with presence, role, team, rating, last seen, activity, priority, location and join date, with sort, displayed columns, row height, the Papel and Time filters and Salvar preferência in the display menu. Controlled: it never fetches, filters, sorts or pages; the sort, the filters, the density and the visible columns are `state`, while the page, the page size and Mostrar membros pausados are consumer values reported as the `page`, `pageSize` and `showPaused` events. The filter options come from `catalogs` (`teamCatalogsOf`). A row opens only when its record sets `openable`. */
export function Team<const D extends CollectionViewInput = typeof teamView>(
  props: TeamProps<D>,
): ReactNode {
  const {
    definition,
    page,
    pageCount,
    pageSize,
    pageSizeOptions,
    parts,
    records,
    showPaused,
    total,
    ...rest
  } = props as unknown as TeamProps<typeof teamView>
  const base = parts ?? teamParts
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: {
        ...base.options,
        page,
        pageCount,
        pageSize,
        pageSizeOptions: pageSizeOptions ?? base.options.pageSizeOptions,
        showPaused,
        total,
      },
    }),
    [base, page, pageCount, pageSize, pageSizeOptions, showPaused, total],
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
    <CollectionView
      {...rest}
      definition={definition ?? teamView}
      parts={mountedParts}
      records={rows}
    />
  )
}

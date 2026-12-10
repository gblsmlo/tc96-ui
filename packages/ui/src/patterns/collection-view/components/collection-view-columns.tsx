'use client'

import type { DataTableColumnDef } from '../../data-table/data-table-features'
import { createDataTableSelectColumn } from '../../data-table/data-table-select-column'
import type { CollectionViewColumnDescription } from '../lib/resolve-collection-view-columns'
import { formatCollectionViewText } from '../lib/resolve-collection-view-texts'
import type {
  CollectionViewInput,
  CollectionViewRecordOf,
  CollectionViewTexts,
  CollectionViewTextsOf,
} from '../types/definition'
import type {
  CollectionViewCatalogsOf,
  CollectionViewCell,
  CollectionViewIcon,
} from '../types/parts'
import type { CollectionViewAction } from '../types/state'

export type CollectionViewRow<D> = CollectionViewRecordOf<D> & object

export function recordField(record: unknown, field: string): unknown {
  return (record as Readonly<Record<string, unknown>>)[field]
}

export interface CreateCollectionViewColumnsOptions<
  D extends CollectionViewInput,
  TOptions,
> {
  definition: D
  descriptions: readonly CollectionViewColumnDescription[]
  cells: Readonly<Record<string, CollectionViewCell<D, TOptions> | undefined>>
  texts: CollectionViewTextsOf<D>
  catalogs: CollectionViewCatalogsOf<D>
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  options: TOptions
  locale: string
  timeZone: string | undefined
  report: (action: CollectionViewAction<D>) => void
}

export function createCollectionViewColumns<
  D extends CollectionViewInput,
  TOptions,
>({
  catalogs,
  cells,
  definition,
  descriptions,
  icons,
  locale,
  options,
  report,
  texts,
  timeZone,
}: Readonly<
  CreateCollectionViewColumnsOptions<D, TOptions>
>): DataTableColumnDef<CollectionViewRow<D>>[] {
  const resolved: CollectionViewTexts = texts
  const select = definition.selection
    ? [
        createDataTableSelectColumn<CollectionViewRow<D>>({
          getRowLabel: (record) =>
            formatCollectionViewText(resolved.selectRecord, {
              label: String(recordField(record, definition.record.label)),
            }),
          selectAllLabel: resolved.selectAll,
        }),
      ]
    : []

  const columns = descriptions.map(
    (description): DataTableColumnDef<CollectionViewRow<D>> => {
      const Cell = cells[description.id]
      return {
        cell: ({ row }) =>
          Cell === undefined ? null : (
            <Cell
              catalogs={catalogs}
              icons={icons}
              locale={locale}
              options={options}
              record={row.original}
              report={report}
              texts={texts}
              timeZone={timeZone}
            />
          ),
        header: description.headerHidden
          ? () => <span className="sr-only">{description.label}</span>
          : description.label,
        id: description.id,
        meta: {
          align: description.align,
          grow: description.grow,
          label: description.label,
          skeleton: description.skeleton,
        },
        ...(description.size === undefined ? {} : { size: description.size }),
      }
    },
  )

  return [...select, ...columns]
}

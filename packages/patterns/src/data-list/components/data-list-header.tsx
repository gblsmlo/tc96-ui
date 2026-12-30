import { cn } from '@tc96/utils'
import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from 'react'
import {
  CollectionHeaderSelect,
  type CollectionHeaderSelectProps,
} from '../../layout-shared/components/collection-header-select'
import { CollectionSortHeader } from '../../layout-shared/components/collection-sort-header'
import {
  DataListResizeHandle,
  useDataListColumnStyle,
} from './data-list-column-sizing'

export type DataListHeaderProps = ComponentPropsWithoutRef<'div'>
/** Direction of the sorted column. */
export type DataListSortDirection = 'asc' | 'desc'

/** Props of `DataListHeaderCell`. */
export interface DataListHeaderCellProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'children'
> {
  /** Shows the cell below `lg`, like `DataListRowField always`. */
  always?: boolean
  children?: ReactNode
  /** Id of the column, the `columnId` of its `DataListRowField`. With it the cell takes a resize handle in a `DataList` with `enableColumnResizing`. */
  columnId?: string
  /** `false` keeps the column at its declared width. Defaults to true. */
  enableResizing?: boolean
  /** Widest size in pixels a resize reaches. */
  maxSize?: number
  /** Narrowest size in pixels a resize reaches. Defaults to 20. */
  minSize?: number
  /** Called when the label is pressed; makes the label a button. */
  onSort?: () => void
  /** Arrow shown on the label; `null` or omitted shows none. */
  sortDirection?: DataListSortDirection | null
  /** Accessible name of the sort button. */
  sortLabel?: string
}

/** Props of `DataListHeaderSelect`. */
export interface DataListHeaderSelectProps extends Omit<
  CollectionHeaderSelectProps,
  'className' | 'children'
> {
  className?: string
  /** Pixels the checkbox moves in from the start of the row; rows give their start the same padding. Overlay mode derives its own from `mediaSize`. */
  inset?: number
  /** Width in pixels of the leading media the rows hold next to their checkbox, so the first column starts where the row title does. */
  mediaSize?: number
  /** Centers the checkbox over the media instead of placing it before, as rows do when `DataListRowSelect` replaces their leading media. */
  overlay?: boolean
}

/** Column header row of the list; its cells line up with the row fields. */
export function DataListHeader({
  className,
  ...props
}: DataListHeaderProps): ReactElement {
  return (
    <div
      className={cn(
        'flex h-[calc(--spacing(10)-1px)] min-w-0 items-center gap-3 whitespace-nowrap px-2.5 font-medium text-muted-foreground text-sm leading-none',
        className,
      )}
      data-slot="data-list-header-row"
      {...props}
    />
  )
}

/** One header cell; a sort button when `onSort` is set. */
export function DataListHeaderCell({
  always = false,
  children,
  className,
  columnId,
  enableResizing = true,
  maxSize,
  minSize,
  onSort,
  sortDirection = null,
  sortLabel,
  style,
  ...props
}: DataListHeaderCellProps): ReactElement {
  const columnStyle = useDataListColumnStyle(columnId)

  return (
    <div
      className={cn(
        'relative min-w-0 shrink-0 items-center self-stretch',
        always ? 'flex' : 'hidden lg:flex',
        className,
      )}
      data-slot="data-list-header-cell"
      data-sort={sortDirection ?? undefined}
      style={{ ...style, ...columnStyle }}
      {...props}
    >
      {onSort ? (
        <CollectionSortHeader
          ariaLabel={sortLabel}
          direction={sortDirection ?? false}
          label={children}
          onSort={onSort}
        />
      ) : (
        <span className="truncate">{children}</span>
      )}
      {columnId !== undefined && enableResizing ? (
        <DataListResizeHandle
          columnId={columnId}
          columnLabel={typeof children === 'string' ? children : columnId}
          maxSize={maxSize}
          minSize={minSize}
        />
      ) : null}
    </div>
  )
}

/** Selection checkbox of the header, before the first column. */
export function DataListHeaderSelect({
  className,
  inset,
  mediaSize,
  overlay = false,
  ...props
}: DataListHeaderSelectProps): ReactElement {
  if (overlay) {
    return (
      <div
        className={cn('grid shrink-0 place-items-center', className)}
        data-slot="data-list-header-select"
      >
        <span
          className="col-start-1 row-start-1"
          style={{ height: mediaSize, width: mediaSize }}
        />
        <span className="col-start-1 row-start-1 flex">
          <CollectionHeaderSelect {...props} />
        </span>
      </div>
    )
  }

  return (
    <div
      className={cn('flex min-w-0 shrink-0 items-center gap-1', className)}
      data-slot="data-list-header-select"
      style={inset ? { marginInlineStart: inset } : undefined}
    >
      <span className="me-3 flex shrink-0 items-center">
        <CollectionHeaderSelect {...props} />
      </span>
      {mediaSize === undefined ? null : (
        <span style={{ height: mediaSize, width: mediaSize }} />
      )}
    </div>
  )
}

const ROW_INSET = 6
const CHECKBOX_SIZE = 16
const SELECT_GAP = 12
const MEDIA_GAP = 4
const CELL_GAP = 12

/** Distance in pixels from the start of a row to the first column of a header that has `selection`. */
export function dataListLabelStart({
  inset = 0,
  mediaSize,
  overlay = false,
}: Pick<DataListHeaderSelectProps, 'inset' | 'mediaSize' | 'overlay'>): number {
  const select =
    overlay && mediaSize !== undefined
      ? mediaSize
      : CHECKBOX_SIZE +
        SELECT_GAP +
        (mediaSize === undefined ? 0 : MEDIA_GAP + mediaSize)
  return ROW_INSET + (overlay ? 0 : inset) + select + CELL_GAP
}

/** Distance in pixels from the start of a row to the icon column of rows that keep leading media after their checkbox; `undefined` when there is no such media. */
export function dataListIconStart({
  inset = 0,
  mediaSize,
  overlay = false,
}: Pick<DataListHeaderSelectProps, 'inset' | 'mediaSize' | 'overlay'>):
  number | undefined {
  if (overlay || mediaSize === undefined) return undefined
  return (
    ROW_INSET +
    inset +
    CHECKBOX_SIZE +
    SELECT_GAP +
    MEDIA_GAP +
    (mediaSize - CHECKBOX_SIZE) / 2
  )
}

/** A header column: the cell props plus an `id` and a `label`. */
export interface DataListColumn extends Omit<
  DataListHeaderCellProps,
  'children' | 'columnId'
> {
  id: string
  label: ReactNode
}

/** Start padding of the first column when rows place `DataListRowExpandToggle`: its slot, `size-8` below `sm` and `size-7` from `sm`, and the 4px after it. */
const EXPAND_SLOT_INSET_CLASS = 'ps-9 sm:ps-8'

/** The header row of `DataList` built from `columns`, with the optional selection checkbox before the first one. The first column without `className` takes the width of `DataListRowBody`, plus the expand slot with `expandInset`. */
export function DataListColumnsHeader({
  columns,
  expandInset = false,
  selection,
}: Readonly<{
  columns: readonly DataListColumn[]
  expandInset?: boolean
  selection?: DataListHeaderSelectProps
}>): ReactElement {
  return (
    <DataListHeader>
      {selection ? <DataListHeaderSelect {...selection} /> : null}
      {columns.map(({ id, label, className, ...cell }, index) => (
        <DataListHeaderCell
          className={cn(
            index === 0 && expandInset && EXPAND_SLOT_INSET_CLASS,
            className ??
              (index === 0 &&
                cn(
                  'flex-1',
                  expandInset ? 'min-w-89 sm:min-w-88' : 'min-w-80',
                )),
          )}
          columnId={index === 0 ? undefined : id}
          key={id}
          {...cell}
        >
          {label}
        </DataListHeaderCell>
      ))}
    </DataListHeader>
  )
}

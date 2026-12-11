import type { ComponentType, ReactNode } from 'react'
import type { CalendarRecordRenderContext } from '../../calendar/types'
import type { CollectionCalendarViewProps } from '../../collection/composition/collection-layout-outlet'
import type { CollectionViewLabelsOf } from './checks'
import type {
  CollectionViewAddedActionIds,
  CollectionViewCatalogsOf,
  CollectionViewColumnIds,
  CollectionViewGroupIds,
  CollectionViewIconKeys,
  CollectionViewInput,
  CollectionViewLayoutIds,
  CollectionViewPageSizes,
  CollectionViewRecordOf,
  CollectionViewTextsOf,
  CollectionViewViewIds,
  WidenText,
} from './definition'
import type {
  CollectionViewAction,
  CollectionViewChangeOf,
  CollectionViewRecordAction,
  CollectionViewStateOf,
} from './state'

export type {
  CollectionViewCatalogOption,
  CollectionViewCatalogsOf,
} from './definition'

export type CollectionViewIcon = ComponentType<{ className?: string }>

type DefinitionLabels<D> = (D extends { readonly labels: infer L }
  ? WidenText<L>
  : unknown) &
  CollectionViewLabelsOf<D>

export interface CollectionViewCellProps<D, TOptions = undefined> {
  record: CollectionViewRecordOf<D>
  labels: DefinitionLabels<D>
  texts: CollectionViewTextsOf<D>
  catalogs: CollectionViewCatalogsOf<D>
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  options: TOptions
  locale: string
  timeZone?: string
  report: (action: CollectionViewRecordAction<D>) => void
}

export interface CollectionViewRecordProps<D, TOptions = undefined>
  extends CollectionViewCellProps<D, TOptions> {
  /** The id of the grouping on screen, `null` when the records are not grouped. */
  groupBy: string | null
  /** The menu of the actions the definition offers on the row and this record passes, the same one the table draws; `null` when there is none. */
  rowMenu: ReactNode
  selected: boolean
  /** Set only when the definition sets `selection`: reports one `select` change with the next selected ids. */
  onSelectedChange?: (selected: boolean) => void
  visibleColumns: readonly string[]
}

export interface CollectionViewCalendarRecordProps<D, TOptions = undefined>
  extends CollectionViewRecordProps<D, TOptions> {
  /** The day and placement of the piece drawn: a record that spans days renders once per day. */
  segment: CalendarRecordRenderContext
}

export interface CollectionViewSlotProps<D, TOptions = undefined> {
  state: CollectionViewStateOf<D>
  records: readonly CollectionViewRecordOf<D>[]
  labels: DefinitionLabels<D>
  texts: CollectionViewTextsOf<D>
  catalogs: CollectionViewCatalogsOf<D>
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  options: TOptions
  locale: string
  timeZone?: string
  report: (action: CollectionViewAction<D>) => void
}

export interface CollectionViewKanbanGroupProps<D, TOptions = undefined>
  extends CollectionViewSlotProps<D, TOptions> {
  /** The column: its grouping, its option id (`null` for the column of records without a value), its title and the records it holds. */
  group: {
    readonly groupBy: CollectionViewGroupIds<D>
    readonly value: string | null
    readonly label: string
    readonly records: readonly CollectionViewRecordOf<D>[]
  }
}

export interface CollectionViewTableGroupProps<D, TOptions = undefined>
  extends CollectionViewSlotProps<D, TOptions> {
  /** The group row: its grouping, its option id, its title and the records on the page that hold that option. Records without a value join the group drawn before them and get no row of their own, so `value` is never `null`. */
  group: {
    readonly groupBy: CollectionViewGroupIds<D>
    readonly value: string
    readonly label: string
    readonly records: readonly CollectionViewRecordOf<D>[]
  }
  /** The column whose cell of the group row this renders. */
  column: CollectionViewColumnIds<D>
}

type TableLayout = 'datagrid' | 'datatable'

export type CollectionViewCell<D, TOptions = undefined> = ComponentType<
  CollectionViewCellProps<D, TOptions>
>
export type CollectionViewRecordRenderer<
  D,
  TOptions = undefined,
> = ComponentType<CollectionViewRecordProps<D, TOptions>>
export type CollectionViewSlot =
  | 'beforeRecords'
  | 'footer'
  | 'toolbarEnd'
  | 'toolbarStart'

type RendererLayout = 'calendar' | 'gallery' | 'kanban' | 'list'

export type CollectionViewPartsInput<D, TOptions = undefined> = {
  readonly cells: {
    readonly [K in CollectionViewColumnIds<D>]: CollectionViewCell<D, TOptions>
  }
  readonly icons?: {
    readonly [K in CollectionViewIconKeys<D>]?: CollectionViewIcon
  }
  readonly slots?: {
    readonly [S in CollectionViewSlot]?: ComponentType<
      CollectionViewSlotProps<D, TOptions>
    >
  } & ('kanban' extends CollectionViewLayoutIds<D>
    ? {
        /** Rendered once per kanban column, in its header after the column's own controls. */
        readonly kanbanGroup?: ComponentType<
          CollectionViewKanbanGroupProps<D, TOptions>
        >
      }
    : { readonly kanbanGroup?: never }) &
    ([CollectionViewLayoutIds<D> & TableLayout] extends [never]
      ? { readonly tableGroup?: never }
      : [CollectionViewGroupIds<D>] extends [never]
        ? { readonly tableGroup?: never }
        : {
            /** Rendered in the group row of the table and the data grid, once per column after the one holding the group's title. */
            readonly tableGroup?: ComponentType<
              CollectionViewTableGroupProps<D, TOptions>
            >
          })
} & ([CollectionViewLayoutIds<D> & RendererLayout] extends [never]
  ? { readonly records?: never }
  : {
      readonly records: {
        readonly [L in CollectionViewLayoutIds<D> &
          RendererLayout]: L extends 'calendar'
          ? ComponentType<CollectionViewCalendarRecordProps<D, TOptions>>
          : CollectionViewRecordRenderer<D, TOptions>
      }
    }) &
  (undefined extends TOptions
    ? { readonly options?: TOptions }
    : { readonly options: TOptions })

declare const collectionViewPartsMark: unique symbol

export type CollectionViewParts<
  D,
  TOptions = undefined,
> = CollectionViewPartsInput<D, TOptions> & {
  readonly [collectionViewPartsMark]?: D
}

export interface CollectionViewRun {
  readonly ids: readonly string[]
  readonly choice?: string
}

type CalendarProp<D> = 'calendar' extends CollectionViewLayoutIds<D>
  ? {
      /** The calendar's anchor, period and schedule, kept by the consumer like the records; the toolbar control that changes them is a slot. */
      calendar: Omit<
        CollectionCalendarViewProps<CollectionViewRecordOf<D>>,
        | 'loading'
        | 'loadingLabel'
        | 'locale'
        | 'onRecordReschedule'
        | 'renderRecord'
        | 'timeZone'
      >
    }
  : { calendar?: never }

type PageSizeProp<D> = [CollectionViewPageSizes<D>] extends [never]
  ? {
      /** With `total`, the footer shows the visible range. */
      pageSize?: number
    }
  : {
      /** The footer reads `state.pageSize`, the size chosen in its selector. */
      pageSize?: never
    }

type AddedActionHandlers<D> = [CollectionViewAddedActionIds<D>] extends [never]
  ? { actions?: never }
  : {
      actions: {
        readonly [K in CollectionViewAddedActionIds<D>]: (
          run: CollectionViewRun,
        ) => void
      }
    }

export type CollectionViewProps<
  D extends CollectionViewInput,
  TOptions = undefined,
> = {
  definition: D
  parts: CollectionViewParts<NoInfer<D>, TOptions>
  /** The page to show, already filtered, sorted and paginated by the consumer; rendered in the given order. */
  records: readonly CollectionViewRecordOf<D>[]
  /** The whole screen state; makes the component controlled. There is no control per field. */
  state?: CollectionViewStateOf<D>
  /** Laid over `initialCollectionViewState(definition)` when `state` is absent. */
  defaultState?: Partial<CollectionViewStateOf<D>>
  /** Called at most once per gesture, with the whole next state and the change that produced it. Never called on mount, from an effect, or for a gesture that changes nothing. */
  onStateChange?: (
    next: CollectionViewStateOf<D>,
    change: CollectionViewChangeOf<D>,
  ) => void
  /** Called at most once per gesture with what the person asks the consumer to do with data; after `onStateChange` when a gesture calls both. The error surface and its retry button render without it; rows render no open button without it. */
  onAction?: (action: CollectionViewAction<D>) => void
  /** Options of the filters, groupings and choices whose `options` name a catalog. */
  catalogs?: CollectionViewCatalogsOf<D>
  counts?: { readonly [K in CollectionViewViewIds<D> | 'all']?: number }
  /** The saved views of the `saved` group, shown only when the definition sets `views.saved`; `icon` is a key of `parts.icons`. */
  savedViews?: readonly {
    readonly id: string
    readonly label: string
    readonly icon?: string
  }[]
  /** The selected saved view differs from what is stored: the switcher offers the update item. */
  savedViewModified?: boolean
  /** A saved view change is in flight: duplicate and update stay disabled. */
  savedViewsPending?: boolean
  /** Rendered only when the definition sets `pagination`. */
  pageCount?: number
  total?: number
  /** Records are loading: skeleton rows without records, the reloading overlay over records already shown. */
  pending?: boolean
  /** The load failed: the pattern's own error surface, with its default texts and a retry button reporting `onAction({ type: 'retry' })`, replaces the table and the footer, whatever `pending` and `records` hold; the toolbar stays. Clear it when a retry starts. */
  error?: boolean
  /** The records are narrowed by a filter or a view, so an empty page shows `texts.emptyFiltered`. */
  filtered?: boolean
  /** Defaults to `pt-BR`. */
  locale?: string
  /** Passed to every cell, record renderer and slot; without it an instant shows in the viewer's zone. */
  timeZone?: string
  /** Screen-level content per slot, rendered after the slot of the parts map. */
  slots?: { readonly [S in CollectionViewSlot]?: ReactNode }
  className?: string
} & AddedActionHandlers<D> &
  CalendarProp<D> &
  PageSizeProp<D>

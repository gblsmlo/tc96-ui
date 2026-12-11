declare const collectionViewTypeMark: unique symbol

export interface CollectionViewType<T> {
  readonly [collectionViewTypeMark]?: T
}

export type CollectionViewActionScope = 'row' | 'selection'
export type CollectionViewSortDirection = 'asc' | 'desc'
export type CollectionViewFilterValue = string | readonly string[]
export type CollectionViewWhen = { readonly [field: string]: boolean }

export type CollectionViewOptionsInput =
  | readonly string[]
  | string
  | {
      readonly by: string
      readonly map: { readonly [parent: string]: readonly string[] }
    }

export interface CollectionViewRecordInput {
  readonly type: CollectionViewType<unknown>
  readonly key: string
  readonly label: string
  readonly openWhen?: CollectionViewWhen
  readonly subRecords?: {
    readonly field: string
    readonly hideable?: boolean
  }
}

export interface CollectionViewColumnInput {
  readonly id: string
  readonly size?: number
  readonly grow?: boolean
  readonly headerHidden?: boolean
  readonly align?: 'end' | 'start'
  readonly sort?: string
  readonly hideable?: boolean
  readonly loading?: 'avatar' | 'badge' | 'control' | 'none' | 'text' | 'title'
  readonly icon?: string
}

export interface CollectionViewFilterInput {
  readonly options: CollectionViewOptionsInput
  readonly multiple?: boolean
  readonly icon?: string
}

export interface CollectionViewGroupingInput {
  readonly field: string
  readonly options: CollectionViewOptionsInput
  readonly movable?: boolean
  readonly moveWhen?: CollectionViewWhen
}

interface CollectionViewActionBase {
  readonly icon?: string
  readonly tone?: 'destructive'
  readonly when?: CollectionViewWhen
  readonly choices?: CollectionViewOptionsInput
}

export type CollectionViewActionInput =
  | (CollectionViewActionBase & { readonly on: 'row'; readonly max?: never })
  | (CollectionViewActionBase & {
      readonly on: 'selection' | readonly CollectionViewActionScope[]
      readonly max?: number
    })

export interface CollectionViewLayoutsInput {
  readonly calendar?: true
  readonly datagrid?: true
  readonly datatable?: true
  readonly gallery?: true
  readonly kanban?: { readonly groupBy: string }
  readonly list?: true
}

type CollectionViewLayout = keyof CollectionViewLayoutsInput

export type CollectionViewDensity = 'comfortable' | 'compact' | 'medium'

export interface CollectionViewSavedViewTexts {
  readonly create: string
  readonly delete: string
  readonly duplicate: string
  readonly empty: string
  readonly modified: string
  readonly options: string
  readonly rename: string
  readonly savedViews: string
  readonly search: string
  readonly searchPlaceholder: string
  readonly update: string
}

export interface CollectionViewReorderTexts {
  readonly cancel: string
  readonly column: string
  readonly drop: string
  readonly handle: string
  readonly instructions: string
  readonly over: string
  readonly start: string
}

export interface CollectionViewPluralText {
  readonly one: string
  readonly other: string
}

export interface CollectionViewTexts {
  readonly actions: string
  readonly anyValue: string
  readonly clearFilters: string
  readonly clearSelection: string
  readonly collapseGroup: string
  readonly collapseRecord: string
  readonly create: string
  readonly densities: { readonly [K in CollectionViewDensity]: string }
  readonly density: string
  readonly display: string
  readonly empty: string
  readonly emptyColumn: string
  readonly emptyFiltered: string
  readonly emptyGroup: string
  readonly errorDescription: string
  readonly errorTitle: string
  readonly expandGroup: string
  readonly expandRecord: string
  readonly filterCount: string
  readonly filters: string
  readonly firstPage: string
  readonly groupBy: string
  readonly lastPage: string
  readonly layouts: { readonly [L in CollectionViewLayout]: string }
  readonly loading: string
  readonly nextPage: string
  readonly noGroupValue: string
  readonly noGrouping: string
  readonly openRecord: string
  readonly organizeBy: string
  readonly pageRange: string
  readonly pageSize: string
  readonly pagination: string
  readonly previousPage: string
  readonly recordActions: string
  readonly reorder: CollectionViewReorderTexts
  readonly reset: string
  readonly retry: string
  readonly savePreference: string
  readonly savedViews: CollectionViewSavedViewTexts
  readonly selectAll: string
  readonly selectRecord: string
  readonly selectedCount: CollectionViewPluralText
  readonly selectionActions: string
  readonly showAllColumns: string
  readonly showSubRecords: string
  readonly sortBy: string
  readonly sortDescending: string
  readonly title?: string
  readonly toolbar: string
  readonly viewCount: CollectionViewPluralText
  readonly viewList: string
  readonly visibleColumns: string
}

export type CollectionViewTextsInput = {
  readonly [key: string]: string | CollectionViewTextsInput
}

export type CollectionViewLabelMap = { readonly [id: string]: string }

export interface CollectionViewLabelsInput {
  readonly columns: CollectionViewLabelMap
  readonly sorts?: CollectionViewLabelMap
  readonly filters?: CollectionViewLabelMap
  readonly options?: { readonly [filter: string]: CollectionViewLabelMap }
  readonly anyValue?: CollectionViewLabelMap
  readonly groupings?: CollectionViewLabelMap
  readonly actions?: CollectionViewLabelMap
  readonly views?: CollectionViewLabelMap
  readonly create?: CollectionViewLabelMap
}

export interface CollectionViewDefaultsInput {
  readonly layout?: CollectionViewLayout
  readonly view?: string | null
  readonly sort?: {
    readonly id: string
    readonly direction: CollectionViewSortDirection
  } | null
  readonly filters?: { readonly [filter: string]: CollectionViewFilterValue }
  readonly groupBy?: string | null
  readonly visibleColumns?: readonly string[]
  readonly density?: CollectionViewDensity
  readonly pageSize?: number
  readonly showSubRecords?: boolean
}

export interface CollectionViewInput {
  readonly key: string
  readonly record: CollectionViewRecordInput
  readonly layouts: CollectionViewLayoutsInput
  readonly columns: readonly CollectionViewColumnInput[]
  readonly views?: {
    readonly all?: boolean
    readonly items?: readonly string[]
    readonly saved?: boolean
  }
  readonly sorts?: readonly string[]
  readonly filters?: { readonly [id: string]: CollectionViewFilterInput }
  readonly groupings?: { readonly [id: string]: CollectionViewGroupingInput }
  readonly actions?: { readonly [id: string]: CollectionViewActionInput }
  readonly edits?: readonly string[]
  readonly events?: { readonly [name: string]: CollectionViewType<unknown> }
  readonly create?: { readonly options?: readonly string[] }
  readonly pagination?: boolean
  readonly pageSizes?: readonly number[]
  readonly selection?: boolean
  readonly savePreference?: boolean
  readonly density?: boolean
  readonly reorder?: boolean
  readonly labels: CollectionViewLabelsInput
  readonly texts?: CollectionViewTextsInput
  readonly defaults?: CollectionViewDefaultsInput
}

export type ElementOf<T> = T extends readonly (infer E)[] ? E : never
export type IdsOfList<T> = ElementOf<T> extends infer I extends string
  ? I
  : never
export type KeysOf<D, K extends string> = D extends {
  readonly [P in K]?: infer M
}
  ? unknown extends M
    ? never
    : keyof M & string
  : never
export type ValuesOf<D, K extends string> = D extends {
  readonly [P in K]?: infer M
}
  ? unknown extends M
    ? never
    : M[keyof M]
  : never
export type StringMember<T, K extends string> = T extends {
  readonly [P in K]: infer V extends string
}
  ? V
  : never

export type CollectionViewColumnIds<D> = D extends { readonly columns: infer C }
  ? StringMember<ElementOf<C>, 'id'>
  : never
export type CollectionViewSortIds<D> = D extends { readonly sorts?: infer S }
  ? IdsOfList<S>
  : never
export type CollectionViewPageSizes<D> = D extends {
  readonly pageSizes?: infer S
}
  ? ElementOf<S> & number
  : never
export type CollectionViewFilterIds<D> = KeysOf<D, 'filters'>
export type CollectionViewGroupIds<D> = KeysOf<D, 'groupings'>
export type CollectionViewActionIds<D> = KeysOf<D, 'actions'>
export type CollectionViewViewIds<D> = D extends {
  readonly views?: { readonly items?: infer I }
}
  ? IdsOfList<I>
  : never
export type CollectionViewLayoutIds<D> = D extends { readonly layouts: infer L }
  ? keyof L & CollectionViewLayout
  : never
export type CollectionViewRecordOf<D> = D extends {
  readonly record: { readonly type: CollectionViewType<infer R> }
}
  ? R
  : never
export type CollectionViewEditFields<D> = D extends { readonly edits?: infer E }
  ? IdsOfList<E> & keyof CollectionViewRecordOf<D> & string
  : never
export type CollectionViewEventsOf<D> = D extends { readonly events?: infer E }
  ? unknown extends E
    ? Record<never, never>
    : {
        readonly [K in keyof E & string]: E[K] extends CollectionViewType<
          infer P
        >
          ? P
          : never
      }
  : Record<never, never>
export type WidenText<T> = T extends string
  ? string
  : T extends object
    ? { readonly [K in keyof T]: WidenText<T[K]> }
    : T

export type CollectionViewTextsOf<D> = CollectionViewTexts &
  (D extends { readonly texts?: infer T }
    ? unknown extends T
      ? unknown
      : WidenText<NonNullable<T>>
    : unknown)

type CatalogName<O> = O extends string ? O : never
export type CollectionViewCatalogNames<D> =
  | CatalogName<StringMember<ValuesOf<D, 'filters'>, 'options'>>
  | CatalogName<StringMember<ValuesOf<D, 'groupings'>, 'options'>>
  | CatalogName<StringMember<ValuesOf<D, 'actions'>, 'choices'>>

export interface CollectionViewCatalogOption {
  readonly id: string
  readonly label: string
  readonly icon?: string
  readonly imageUrl?: string
}

export type CollectionViewCatalogsOf<D> = {
  readonly [K in CollectionViewCatalogNames<D>]?: readonly CollectionViewCatalogOption[]
}

export type CollectionViewIconKeys<D> =
  | CollectionViewViewIds<D>
  | (D extends { readonly views?: { readonly all: true } } ? 'all' : never)
  | (D extends { readonly columns: infer C }
      ? StringMember<ElementOf<C>, 'icon'>
      : never)
  | StringMember<ValuesOf<D, 'filters'>, 'icon'>
  | StringMember<ValuesOf<D, 'actions'>, 'icon'>

type AddedOf<D, K extends 'actions' | 'columns'> = D extends {
  readonly __added?: infer A
}
  ? unknown extends A
    ? never
    : A extends { readonly [P in K]: infer I }
      ? I
      : never
  : never
export type CollectionViewAddedColumnIds<D> = AddedOf<D, 'columns'>
export type CollectionViewAddedActionIds<D> = AddedOf<D, 'actions'>

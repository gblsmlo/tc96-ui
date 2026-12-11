import type {
  CollectionViewActionIds,
  CollectionViewActionInput,
  CollectionViewAddedActionIds,
  CollectionViewAddedColumnIds,
  CollectionViewColumnIds,
  CollectionViewColumnInput,
  CollectionViewFilterIds,
  CollectionViewFilterInput,
  CollectionViewGroupIds,
  CollectionViewLabelMap,
  CollectionViewLabelsInput,
  CollectionViewLayoutIds,
  CollectionViewPageSizes,
  CollectionViewRecordOf,
  CollectionViewSortIds,
  CollectionViewTextsOf,
  CollectionViewViewIds,
  ElementOf,
  IdsOfList,
  StringMember,
  ValuesOf,
} from './definition'
import type { CollectionViewDefaultsOf, CollectionViewIdsOf } from './state'

type Fail<M extends string> = { readonly [P in M]: never }
type Rule<C extends boolean, M extends string> = [C] extends [true]
  ? unknown
  : Fail<M>
type Within<A, B> = [A] extends [B] ? true : false
type Exactly<O, K> = [Exclude<keyof O, K>] extends [never]
  ? [Exclude<K, keyof O>] extends [never]
    ? true
    : false
  : false
type Member<D, K extends string> = D extends { readonly [P in K]?: infer M }
  ? unknown extends M
    ? Record<never, never>
    : NonNullable<M>
  : Record<never, never>
type LabelsPart<D, K extends string> = Member<Member<D, 'labels'>, K>
type DefaultsPart<D> = Member<D, 'defaults'>
type FieldsOf<T> = T extends unknown ? keyof T & string : never
type RecordFields<D> = keyof CollectionViewRecordOf<D> & string
type Present<T, K extends string> = T extends { readonly [P in K]: infer V }
  ? V
  : never

type ParentsOf<F> = F extends {
  readonly options: { readonly by: infer B extends string }
}
  ? B
  : never
type FilterParents<D> = ParentsOf<ValuesOf<D, 'filters'>>
type ColumnsOf<D> = D extends { readonly columns: infer C }
  ? ElementOf<C>
  : never
type ColumnSorts<D> = StringMember<ColumnsOf<D>, 'sort'>
type HiddenHeaderSorts<D> = StringMember<
  Extract<ColumnsOf<D>, { readonly headerHidden: true }>,
  'sort'
>
type KanbanGroup<D> = D extends {
  readonly layouts: {
    readonly kanban?: { readonly groupBy: infer G extends string }
  }
}
  ? G
  : never
type SubRecordsField<D> = StringMember<
  Member<Member<D, 'record'>, 'subRecords'>,
  'field'
>
type RecordListFields<D> = {
  [K in RecordFields<D>]-?: NonNullable<
    CollectionViewRecordOf<D>[K]
  > extends readonly CollectionViewRecordOf<D>[]
    ? K
    : never
}[RecordFields<D>]
type TableLayout = 'datagrid' | 'datatable'
type SubRecordsRule<D, C extends boolean> = [SubRecordsField<D>] extends [never]
  ? true
  : C
type PageSizesRule<D, C extends boolean> = D extends {
  readonly pageSizes: readonly number[]
}
  ? C
  : true
type Paginates<D> = D extends { readonly pagination: true } ? true : false
type Reorders<D> = D extends { readonly reorder: true } ? true : false
type ReorderRule<D, C extends boolean> = [Reorders<D>] extends [true] ? C : true
type WhenOf<T> = T extends { readonly when?: infer W }
  ? unknown extends W
    ? never
    : FieldsOf<NonNullable<W>>
  : never
type WhenFields<D> =
  | WhenOf<ValuesOf<D, 'actions'>>
  | (D extends { readonly record: { readonly openWhen?: infer W } }
      ? unknown extends W
        ? never
        : FieldsOf<NonNullable<W>>
      : never)
type RecordKeys<D> =
  | StringMember<Member<D, 'record'>, 'key'>
  | StringMember<Member<D, 'record'>, 'label'>

export type CollectionViewCheck<D> = Rule<
  Exactly<LabelsPart<D, 'columns'>, CollectionViewColumnIds<D>>,
  'labels.columns must name every column id and no other'
> &
  Rule<
    Exactly<LabelsPart<D, 'sorts'>, CollectionViewSortIds<D>>,
    'labels.sorts must name every sort id and no other'
  > &
  Rule<
    Exactly<LabelsPart<D, 'filters'>, CollectionViewFilterIds<D>>,
    'labels.filters must name every filter id and no other'
  > &
  Rule<
    Exactly<LabelsPart<D, 'actions'>, CollectionViewActionIds<D>>,
    'labels.actions must name every action id and no other'
  > &
  Rule<
    Exactly<
      LabelsPart<D, 'views'>,
      | CollectionViewViewIds<D>
      | (D extends { readonly views?: { readonly all: true } } ? 'all' : never)
    >,
    'labels.views must name every view id, plus all when views.all is true'
  > &
  Rule<
    Within<keyof LabelsPart<D, 'options'>, CollectionViewFilterIds<D>>,
    'labels.options takes filter ids only'
  > &
  Rule<
    Within<keyof LabelsPart<D, 'anyValue'>, CollectionViewFilterIds<D>>,
    'labels.anyValue takes filter ids only'
  > &
  Rule<
    Within<ColumnSorts<D>, CollectionViewSortIds<D>>,
    'a column sort must be a declared sort id'
  > &
  Rule<
    Within<HiddenHeaderSorts<D>, never>,
    'a column with a hidden header cannot sort'
  > &
  Rule<
    Within<FilterParents<D>, CollectionViewFilterIds<D> | 'view'>,
    'a filter options.by must be view or another filter id'
  > &
  Rule<
    Within<KanbanGroup<D>, CollectionViewGroupIds<D>>,
    'layouts.kanban.groupBy must be a grouping id'
  > &
  Rule<
    ReorderRule<D, Within<'datatable', CollectionViewLayoutIds<D>>>,
    'reorder needs the datatable layout'
  > &
  Rule<
    ReorderRule<D, Within<'datagrid' & CollectionViewLayoutIds<D>, never>>,
    'reorder draws on the datatable only; remove the datagrid layout'
  > &
  Rule<
    ReorderRule<D, Within<SubRecordsField<D>, never>>,
    'reorder cannot combine with sub-records'
  > &
  Rule<
    Within<SubRecordsField<D>, RecordListFields<D>>,
    'record.subRecords.field must name a record field that holds a list of records'
  > &
  Rule<
    SubRecordsRule<
      D,
      [TableLayout & CollectionViewLayoutIds<D>] extends [never] ? false : true
    >,
    'sub-records need the datatable or the datagrid layout'
  > &
  Rule<PageSizesRule<D, Paginates<D>>, 'pageSizes needs pagination'> &
  Rule<
    Member<D, 'pageSizes'> extends readonly [] ? false : true,
    'pageSizes needs at least one size'
  > &
  Rule<
    Within<RecordKeys<D>, RecordFields<D>>,
    'record.key and record.label must be record fields'
  > &
  Rule<
    Within<WhenFields<D>, RecordFields<D>>,
    'a when field must be a record field'
  > &
  Rule<
    Within<IdsOfList<Member<D, 'edits'>>, RecordFields<D>>,
    'edits must be record fields'
  > &
  Rule<
    Within<
      StringMember<Member<DefaultsPart<D>, 'sort'>, 'id'>,
      CollectionViewSortIds<D>
    >,
    'defaults.sort.id must be a sort id'
  > &
  Rule<
    Within<
      Exclude<Present<DefaultsPart<D>, 'groupBy'>, null>,
      CollectionViewGroupIds<D>
    >,
    'defaults.groupBy must be a grouping id'
  > &
  Rule<
    Within<
      Exclude<Present<DefaultsPart<D>, 'view'>, null>,
      CollectionViewViewIds<D>
    >,
    'defaults.view must be a view id'
  > &
  Rule<
    Within<
      keyof Member<DefaultsPart<D>, 'filters'>,
      CollectionViewFilterIds<D>
    >,
    'defaults.filters takes filter ids only'
  > &
  Rule<
    Within<
      IdsOfList<Member<DefaultsPart<D>, 'visibleColumns'>>,
      CollectionViewColumnIds<D>
    >,
    'defaults.visibleColumns takes column ids only'
  > &
  Rule<
    Within<Present<DefaultsPart<D>, 'layout'>, CollectionViewLayoutIds<D>>,
    'defaults.layout must be a declared layout'
  > &
  Rule<
    Within<Present<DefaultsPart<D>, 'pageSize'>, CollectionViewPageSizes<D>>,
    'defaults.pageSize must be one of pageSizes'
  >

export type CollectionViewDeepPartial<V> = V extends readonly unknown[]
  ? V
  : V extends object
    ? { readonly [K in keyof V]?: CollectionViewDeepPartial<V[K]> }
    : V

export interface CollectionViewLabelsOf<D> {
  readonly columns: { readonly [K in CollectionViewColumnIds<D>]: string }
  readonly sorts: { readonly [K in CollectionViewSortIds<D>]: string }
  readonly filters: { readonly [K in CollectionViewFilterIds<D>]: string }
  readonly actions: { readonly [K in CollectionViewActionIds<D>]: string }
  readonly views: { readonly [K in CollectionViewViewIds<D> | 'all']?: string }
  readonly options: {
    readonly [K in CollectionViewFilterIds<D>]?: CollectionViewLabelMap
  }
  readonly anyValue: { readonly [K in CollectionViewFilterIds<D>]?: string }
}

export interface CollectionViewChangeInput<D> {
  readonly columns?: {
    readonly [K in CollectionViewColumnIds<D>]?: Partial<
      Omit<CollectionViewColumnInput, 'id' | 'sort'>
    > & { readonly sort?: CollectionViewSortIds<D> }
  }
  readonly filters?: {
    readonly [K in CollectionViewFilterIds<D>]?: Partial<CollectionViewFilterInput>
  }
  readonly actions?: {
    readonly [K in CollectionViewActionIds<D>]?: Partial<CollectionViewActionInput>
  }
  readonly labels?: CollectionViewDeepPartial<CollectionViewLabelsOf<D>>
  readonly texts?: CollectionViewDeepPartial<CollectionViewTextsOf<D>>
  readonly defaults?: CollectionViewDefaultsOf<CollectionViewIdsOf<D>>
}

export interface CollectionViewRemoveInput<D> {
  readonly columns?: readonly CollectionViewColumnIds<D>[]
  readonly sorts?: readonly CollectionViewSortIds<D>[]
  readonly filters?: readonly CollectionViewFilterIds<D>[]
  readonly groupings?: readonly CollectionViewGroupIds<D>[]
  readonly actions?: readonly CollectionViewActionIds<D>[]
  readonly views?: readonly CollectionViewViewIds<D>[]
  readonly layouts?: readonly CollectionViewLayoutIds<D>[]
}

export interface CollectionViewAddInput {
  readonly columns?: readonly (CollectionViewColumnInput & {
    readonly after?: string
  })[]
  readonly sorts?: readonly string[]
  readonly filters?: { readonly [id: string]: CollectionViewFilterInput }
  readonly actions?: { readonly [id: string]: CollectionViewActionInput }
  readonly views?: readonly string[]
  readonly labels?: Partial<CollectionViewLabelsInput>
}

type MaybeRemoved<R, K extends string> = IdsOfList<Member<R, K>>
type ListIncludes<L, I> = L extends readonly unknown[]
  ? number extends L['length']
    ? false
    : I extends L[number]
      ? true
      : false
  : false
type SurelyRemoved<R, K extends string, TIds> = {
  [I in TIds & string]: [ListIncludes<Member<R, K>, I>] extends [true]
    ? I
    : never
}[TIds & string]
type AddedColumns<A> = Member<A, 'columns'> extends infer C
  ? StringMember<ElementOf<C>, 'id'>
  : never
type AddedList<A, K extends string> = IdsOfList<Member<A, K>>
type AddedKeys<A, K extends string> = keyof Member<A, K> & string

type RemainingFilters<D, R> = Omit<
  Member<D, 'filters'>,
  MaybeRemoved<R, 'filters'>
>
type RemainingColumnSorts<D, R> = StringMember<
  Exclude<ColumnsOf<D>, { readonly id: MaybeRemoved<R, 'columns'> }>,
  'sort'
>

export type CollectionViewExtendCheck<D, R, A> = Rule<
  Within<CollectionViewColumnIds<D> & AddedColumns<A>, never>,
  'add.columns: this id already exists; change it instead'
> &
  Rule<
    Within<CollectionViewSortIds<D> & AddedList<A, 'sorts'>, never>,
    'add.sorts: this id already exists'
  > &
  Rule<
    Within<CollectionViewFilterIds<D> & AddedKeys<A, 'filters'>, never>,
    'add.filters: this id already exists'
  > &
  Rule<
    Within<CollectionViewActionIds<D> & AddedKeys<A, 'actions'>, never>,
    'add.actions: this id already exists'
  > &
  Rule<
    Within<CollectionViewViewIds<D> & AddedList<A, 'views'>, never>,
    'add.views: this id already exists'
  > &
  Rule<
    Within<
      StringMember<ElementOf<Member<A, 'columns'>>, 'after'>,
      | Exclude<CollectionViewColumnIds<D>, MaybeRemoved<R, 'columns'>>
      | AddedColumns<A>
    >,
    'add.columns after must name a column that stays'
  > &
  Rule<
    Exactly<Member<Member<A, 'labels'>, 'columns'>, AddedColumns<A>>,
    'add.labels.columns must name every added column'
  > &
  Rule<
    Exactly<Member<Member<A, 'labels'>, 'sorts'>, AddedList<A, 'sorts'>>,
    'add.labels.sorts must name every added sort'
  > &
  Rule<
    Exactly<Member<Member<A, 'labels'>, 'filters'>, AddedKeys<A, 'filters'>>,
    'add.labels.filters must name every added filter'
  > &
  Rule<
    Exactly<Member<Member<A, 'labels'>, 'actions'>, AddedKeys<A, 'actions'>>,
    'add.labels.actions must name every added action'
  > &
  Rule<
    Within<
      MaybeRemoved<R, 'filters'> &
        ParentsOf<RemainingFilters<D, R>[keyof RemainingFilters<D, R>]>,
      never
    >,
    'remove.filters: another filter takes its options from this one'
  > &
  Rule<
    Within<MaybeRemoved<R, 'sorts'> & RemainingColumnSorts<D, R>, never>,
    'remove.sorts: a column header sorts by this one'
  > &
  Rule<
    Within<
      StringMember<ElementOf<Member<A, 'columns'>>, 'sort'>,
      | Exclude<CollectionViewSortIds<D>, MaybeRemoved<R, 'sorts'>>
      | AddedList<A, 'sorts'>
    >,
    'add.columns sort must name a sort that stays or one added'
  > &
  Rule<
    Within<
      MaybeRemoved<R, 'sorts'> &
        StringMember<Member<DefaultsPart<D>, 'sort'>, 'id'>,
      never
    >,
    'remove.sorts: the definition defaults to this sort'
  > &
  Rule<
    Within<MaybeRemoved<R, 'groupings'> & KanbanGroup<D>, never>,
    'remove.groupings: the kanban groups by this one'
  > &
  Rule<
    ReorderRule<D, Within<MaybeRemoved<R, 'layouts'> & 'datatable', never>>,
    'remove.layouts: reorder draws on the datatable'
  > &
  Rule<
    SubRecordsRule<
      D,
      [
        Exclude<
          TableLayout & CollectionViewLayoutIds<D>,
          MaybeRemoved<R, 'layouts'>
        >,
      ] extends [never]
        ? false
        : true
    >,
    'remove.layouts: sub-records need the datatable or the datagrid layout'
  >

export type CollectionViewChangeCheck<D, C> = Rule<
  Within<keyof Member<C, 'columns'>, CollectionViewColumnIds<D>>,
  'change.columns takes existing column ids only'
> &
  Rule<
    Within<keyof Member<C, 'filters'>, CollectionViewFilterIds<D>>,
    'change.filters takes existing filter ids only'
  > &
  Rule<
    Within<keyof Member<C, 'actions'>, CollectionViewActionIds<D>>,
    'change.actions takes existing action ids only'
  > &
  Rule<
    Within<
      keyof Member<Member<C, 'labels'>, 'columns'>,
      CollectionViewColumnIds<D>
    >,
    'change.labels.columns takes existing column ids only'
  > &
  Rule<
    Within<
      keyof Member<Member<C, 'labels'>, 'sorts'>,
      CollectionViewSortIds<D>
    >,
    'change.labels.sorts takes existing sort ids only'
  > &
  Rule<
    Within<
      keyof Member<Member<C, 'labels'>, 'filters'>,
      CollectionViewFilterIds<D>
    >,
    'change.labels.filters takes existing filter ids only'
  > &
  Rule<
    Within<
      keyof Member<Member<C, 'labels'>, 'actions'>,
      CollectionViewActionIds<D>
    >,
    'change.labels.actions takes existing action ids only'
  > &
  Rule<
    Within<
      keyof Member<Member<C, 'labels'>, 'views'>,
      CollectionViewViewIds<D> | 'all'
    >,
    'change.labels.views takes existing view ids only'
  > &
  Rule<
    Within<
      keyof Member<Member<C, 'labels'>, 'options'>,
      CollectionViewFilterIds<D>
    >,
    'change.labels.options takes existing filter ids only'
  > &
  Rule<
    Within<
      keyof Member<Member<C, 'labels'>, 'anyValue'>,
      CollectionViewFilterIds<D>
    >,
    'change.labels.anyValue takes existing filter ids only'
  > &
  Rule<
    Within<keyof Member<C, 'texts'>, keyof CollectionViewTextsOf<D>>,
    'change.texts takes existing text keys only'
  >

type Without<T, K extends PropertyKey> = {
  readonly [P in Exclude<keyof T, K>]: T[P]
}

export type CollectionViewExtended<D, R, A> = Without<
  D,
  | 'actions'
  | 'columns'
  | 'filters'
  | 'groupings'
  | 'layouts'
  | 'sorts'
  | 'views'
  | '__added'
> & {
  readonly columns: readonly (
    | Exclude<
        ElementOf<Member<D, 'columns'>>,
        { readonly id: SurelyRemoved<R, 'columns', CollectionViewColumnIds<D>> }
      >
    | ElementOf<Member<A, 'columns'>>
  )[]
  readonly sorts: readonly (
    | Exclude<
        CollectionViewSortIds<D>,
        SurelyRemoved<R, 'sorts', CollectionViewSortIds<D>>
      >
    | AddedList<A, 'sorts'>
  )[]
  readonly filters: Without<
    Member<D, 'filters'>,
    SurelyRemoved<R, 'filters', CollectionViewFilterIds<D>>
  > &
    Member<A, 'filters'>
  readonly groupings: Without<
    Member<D, 'groupings'>,
    SurelyRemoved<R, 'groupings', CollectionViewGroupIds<D>>
  >
  readonly actions: Without<
    Member<D, 'actions'>,
    SurelyRemoved<R, 'actions', CollectionViewActionIds<D>>
  > &
    Member<A, 'actions'>
  readonly layouts: Without<
    Member<D, 'layouts'>,
    SurelyRemoved<R, 'layouts', CollectionViewLayoutIds<D>>
  >
  readonly views: Without<Member<D, 'views'>, 'items'> & {
    readonly items: readonly (
      | Exclude<
          CollectionViewViewIds<D>,
          SurelyRemoved<R, 'views', CollectionViewViewIds<D>>
        >
      | AddedList<A, 'views'>
    )[]
  }
  readonly __added?: {
    readonly columns: CollectionViewAddedColumnIds<D> | AddedColumns<A>
    readonly actions: CollectionViewAddedActionIds<D> | AddedKeys<A, 'actions'>
  }
}

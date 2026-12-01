import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import type { ActionBarGroup } from '@tc96/ui/patterns/action-bar/components/action-bar'
import type {
  PropertyIcon,
  PropertyOption,
} from '@tc96/ui/patterns/properties/core'
import type { ReactNode } from 'react'
import type { DataCollectionSkeletonCell } from '../../shared/collection/data-collection-load-state'
import type {
  FinanceAccount,
  FinanceCategory,
  FinanceContext,
  FinanceContextLabels,
  FinanceDirection,
  FinanceExtraProps,
  FinanceLabels,
  FinanceOption,
  FinancePerson,
  FinanceRecordBase,
} from '../types'

export interface FinanceStageOption {
  icon?: PropertyOption['icon']
  id: string
  label: string
  tone?: PropertyOption['tone']
}

export interface FinanceAccountOption extends FinanceOption {
  icon?: PropertyIcon
}

export interface FinanceKindSource<TRecord, TColumn extends string> {
  column: Exclude<TColumn, 'title'>
  getKind: (record: TRecord) => string
  options: (labels: FinanceLabels) => { id: string; label: string }[]
}

export interface FinanceFilterState {
  account: string | null
  feeType: string | null
  kind: string | null
  method: string | null
  period: string | null
  type: string | null
}

export interface FinanceFieldContext {
  accounts: readonly FinanceAccount[]
  cases: readonly FinanceOption[]
  categories: readonly FinanceCategory[]
  clients: readonly FinanceOption[]
  formatAmount: (cents: number, direction?: FinanceDirection) => string
  labels: FinanceLabels
  locale: string
  onAccountChange?: (entryId: string, accountId: string | null) => void
  onAmountChange?: (entryId: string, amountCents: number) => void
  onCategoryChange?: (entryId: string, categoryId: string | null) => void
  onContact?: (receivableId: string) => void
  onDueChange?: (entryId: string, dueOn: string) => void
  onIssueCharge?: (receivableId: string) => void
  onMarkCollected?: (receivableIds: string[]) => void
  onOwnerChange?: (entryId: string, ownerId: string) => void
  onReissueCharge?: (receivableId: string) => void
  onStageChange?: (recordId: string, stage: string) => void
  owners: readonly FinancePerson[]
  stages: readonly FinanceStageOption[]
  timeZone?: string
}

export interface FinanceRuntime extends FinanceFieldContext {
  extras: FinanceExtraProps
  filters: FinanceFilterState
  setFilter: (key: keyof FinanceFilterState, value: string | null) => void
}

export interface FinanceExtraFilter {
  allLabel?: string
  icon: PhosphorIcon
  id: string
  label: string
  loading?: boolean
  onChange: (id: string | null) => void
  options: readonly FinanceAccountOption[]
  value: string | null
}

export interface FinanceField<TRecord> {
  accessor: (record: TRecord) => unknown
  icon: PhosphorIcon
  interactive?: boolean
  render: (
    record: TRecord,
    context: FinanceFieldContext,
    label: string,
  ) => ReactNode
  size: number
  skeleton: DataCollectionSkeletonCell
}

export interface FinanceSelectionOptions<TRecord> {
  extras: FinanceExtraProps
  labels: FinanceLabels
  onDone: () => void
  owners: readonly FinancePerson[]
  selectedRows: readonly TRecord[]
}

export interface FinanceCatalogSource<TRecord, TColumn extends string> {
  column: Exclude<TColumn, 'title'>
  getId: (record: TRecord) => string | null
}

export interface FinanceStageSource {
  labels: FinanceLabels
}

export interface FinanceDefinition<
  TRecord extends FinanceRecordBase,
  TColumn extends string,
  TView extends string,
  TSort extends string,
> {
  canSelect?: (extras: FinanceExtraProps) => boolean
  columns: readonly TColumn[]
  context: FinanceContext
  defaultVisibleColumns: readonly TColumn[]
  fields: Record<Exclude<TColumn, 'title'>, FinanceField<TRecord>>
  filters?: (runtime: FinanceRuntime) => FinanceExtraFilter[]
  case?: FinanceCatalogSource<TRecord, TColumn>
  client?: FinanceCatalogSource<TRecord, TColumn>
  getOpenId?: (record: TRecord) => string
  getOwnerId?: (record: TRecord) => string | null
  getRowCanOpen?: (record: TRecord) => boolean
  getStageId?: (record: TRecord) => string | null
  hasRowActions?: (extras: FinanceExtraProps) => boolean
  kind?: FinanceKindSource<TRecord, TColumn>
  labels: (labels: FinanceLabels) => FinanceContextLabels<TColumn, TView, TSort>
  notice?: (runtime: FinanceRuntime) => ReactNode
  rowActions?: (record: TRecord, context: FinanceFieldContext) => ReactNode
  selectionActions?: (
    options: FinanceSelectionOptions<TRecord>,
  ) => ActionBarGroup<TRecord>[]
  settingsColumns: readonly Exclude<TColumn, 'title'>[]
  sorts: readonly TSort[]
  stageColumn?: Exclude<TColumn, 'title'>
  stages?: (source: FinanceStageSource) => FinanceStageOption[]
  views: readonly TView[]
}

export function financeField<TRecord>(
  icon: PhosphorIcon,
  size: number,
  accessor: FinanceField<TRecord>['accessor'],
  render: FinanceField<TRecord>['render'],
  extra: Partial<FinanceField<TRecord>> = {},
): FinanceField<TRecord> {
  return { accessor, icon, render, size, skeleton: 'text', ...extra }
}

export function financeFixedStages<TStage extends string>(
  values: readonly TStage[],
  labels: Record<TStage, string>,
  appearance: Record<
    TStage,
    { icon: NonNullable<PropertyOption['icon']>; tone: PropertyOption['tone'] }
  >,
): FinanceStageOption[] {
  return values.map((value) => ({
    icon: appearance[value].icon,
    id: value,
    label: labels[value],
    tone: appearance[value].tone,
  }))
}

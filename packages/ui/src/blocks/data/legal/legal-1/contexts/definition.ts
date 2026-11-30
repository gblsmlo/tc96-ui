import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import type { ReactNode } from 'react'
import type { DataCollectionSkeletonCell } from '../../../shared/collection/data-collection-load-state'
import type {
  Legal1Context,
  Legal1ContextLabels,
  Legal1Labels,
  Legal1MatterKind,
  Legal1Option,
  Legal1Person,
  Legal1Phase,
  Legal1RecordBase,
} from '../types'

export interface Legal1StageOption {
  group?: string
  icon?: PropertyOption['icon']
  id: string
  kind?: Legal1MatterKind
  label: string
  tone?: PropertyOption['tone']
}

export interface Legal1CreateOption {
  description?: string
  id: string
  label: string
}

export interface Legal1CreateAction {
  accessibleName?: string
  kind?: string
  label: string
  options?: readonly Legal1CreateOption[]
}

export interface Legal1FieldContext {
  formatAmount: (cents: number) => string
  labels: Legal1Labels
  locale?: string
  onOwnerChange?: (recordId: string, ownerId: string) => void
  onStageChange?: (recordId: string, stageId: string) => void
  onTagsChange?: (recordId: string, tagIds: string[]) => void
  owners: readonly Legal1Person[]
  stages: readonly Legal1StageOption[]
  tags: readonly Legal1Option[]
  tagsLoading?: boolean
  timeZone?: string
}

export interface Legal1Field<TRecord> {
  accessor: (record: TRecord) => unknown
  icon: PhosphorIcon
  interactive?: boolean
  render: (
    record: TRecord,
    context: Legal1FieldContext,
    label: string,
  ) => ReactNode
  size: number
  skeleton: DataCollectionSkeletonCell
}

export interface Legal1KindSource<TRecord, TColumn extends string> {
  column: Exclude<TColumn, 'title'>
  getKind: (record: TRecord) => string
  options: (labels: Legal1Labels) => { id: string; label: string }[]
}

export interface Legal1StageSource {
  labels: Legal1Labels
  phases: readonly Legal1Phase[]
}

export interface Legal1Definition<
  TRecord extends Legal1RecordBase,
  TColumn extends string,
  TView extends string,
  TSort extends string,
> {
  columns: readonly TColumn[]
  context: Legal1Context
  create?: (labels: Legal1Labels, view: TView) => Legal1CreateAction
  defaultVisibleColumns: readonly TColumn[]
  fields: Record<Exclude<TColumn, 'title'>, Legal1Field<TRecord>>
  getOwnerId?: (record: TRecord) => string | null
  getStageId?: (record: TRecord) => string | null
  isArchived?: (record: TRecord) => boolean
  kind?: Legal1KindSource<TRecord, TColumn>
  labels: (labels: Legal1Labels) => Legal1ContextLabels<TColumn, TView, TSort>
  mark?: (record: TRecord, context: Legal1FieldContext) => ReactNode
  settingsColumns: readonly Exclude<TColumn, 'title'>[]
  sorts: readonly TSort[]
  stageColumn?: Exclude<TColumn, 'title'>
  stages?: (source: Legal1StageSource) => Legal1StageOption[]
  stagesForRecord?: (
    record: TRecord,
    stages: readonly Legal1StageOption[],
  ) => Legal1StageOption[]
  stagesForView?: (
    view: TView,
    stages: readonly Legal1StageOption[],
  ) => Legal1StageOption[]
  views: readonly TView[]
}

export function legal1Field<TRecord>(
  icon: PhosphorIcon,
  size: number,
  accessor: Legal1Field<TRecord>['accessor'],
  render: Legal1Field<TRecord>['render'],
  extra: Partial<Legal1Field<TRecord>> = {},
): Legal1Field<TRecord> {
  return { accessor, icon, render, size, skeleton: 'text', ...extra }
}

export function legal1FixedStages<TStage extends string>(
  values: readonly TStage[],
  labels: Record<TStage, string>,
  appearance: Record<
    TStage,
    { icon: NonNullable<PropertyOption['icon']>; tone: PropertyOption['tone'] }
  >,
): Legal1StageOption[] {
  return values.map((value) => ({
    icon: appearance[value].icon,
    id: value,
    label: labels[value],
    tone: appearance[value].tone,
  }))
}

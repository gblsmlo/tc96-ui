import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import type { ReactNode } from 'react'
import type { DataCollectionSkeletonCell } from '../../shared/collection/data-collection-load-state'
import type {
  LegalContext,
  LegalContextLabels,
  LegalLabels,
  LegalMatterKind,
  LegalOption,
  LegalPerson,
  LegalPhase,
  LegalRecordBase,
} from '../types'

export interface LegalStageOption {
  group?: string
  icon?: PropertyOption['icon']
  id: string
  kind?: LegalMatterKind
  label: string
  tone?: PropertyOption['tone']
}

export interface LegalCreateOption {
  description?: string
  id: string
  label: string
}

export interface LegalCreateAction {
  accessibleName?: string
  kind?: string
  label: string
  options?: readonly LegalCreateOption[]
}

export interface LegalFieldContext {
  formatAmount: (cents: number) => string
  labels: LegalLabels
  locale?: string
  onOwnerChange?: (recordId: string, ownerId: string) => void
  onStageChange?: (recordId: string, stageId: string) => void
  onTagsChange?: (recordId: string, tagIds: string[]) => void
  owners: readonly LegalPerson[]
  stages: readonly LegalStageOption[]
  tags: readonly LegalOption[]
  tagsLoading?: boolean
  timeZone?: string
}

export interface LegalField<TRecord> {
  accessor: (record: TRecord) => unknown
  icon: PhosphorIcon
  interactive?: boolean
  render: (
    record: TRecord,
    context: LegalFieldContext,
    label: string,
  ) => ReactNode
  size: number
  skeleton: DataCollectionSkeletonCell
}

export interface LegalKindSource<TRecord, TColumn extends string> {
  column: Exclude<TColumn, 'title'>
  getKind: (record: TRecord) => string
  options: (labels: LegalLabels) => { id: string; label: string }[]
}

export interface LegalStageSource {
  labels: LegalLabels
  phases: readonly LegalPhase[]
}

export interface LegalDefinition<
  TRecord extends LegalRecordBase,
  TColumn extends string,
  TView extends string,
  TSort extends string,
> {
  columns: readonly TColumn[]
  context: LegalContext
  create?: (labels: LegalLabels, view: TView) => LegalCreateAction
  defaultVisibleColumns: readonly TColumn[]
  fields: Record<Exclude<TColumn, 'title'>, LegalField<TRecord>>
  getOwnerId?: (record: TRecord) => string | null
  getStageId?: (record: TRecord) => string | null
  isArchived?: (record: TRecord) => boolean
  kind?: LegalKindSource<TRecord, TColumn>
  labels: (labels: LegalLabels) => LegalContextLabels<TColumn, TView, TSort>
  mark?: (record: TRecord, context: LegalFieldContext) => ReactNode
  settingsColumns: readonly Exclude<TColumn, 'title'>[]
  sorts: readonly TSort[]
  stageColumn?: Exclude<TColumn, 'title'>
  stages?: (source: LegalStageSource) => LegalStageOption[]
  stagesForRecord?: (
    record: TRecord,
    stages: readonly LegalStageOption[],
  ) => LegalStageOption[]
  stagesForView?: (
    view: TView,
    stages: readonly LegalStageOption[],
  ) => LegalStageOption[]
  views: readonly TView[]
}

export function legalField<TRecord>(
  icon: PhosphorIcon,
  size: number,
  accessor: LegalField<TRecord>['accessor'],
  render: LegalField<TRecord>['render'],
  extra: Partial<LegalField<TRecord>> = {},
): LegalField<TRecord> {
  return { accessor, icon, render, size, skeleton: 'text', ...extra }
}

export function legalFixedStages<TStage extends string>(
  values: readonly TStage[],
  labels: Record<TStage, string>,
  appearance: Record<
    TStage,
    { icon: NonNullable<PropertyOption['icon']>; tone: PropertyOption['tone'] }
  >,
): LegalStageOption[] {
  return values.map((value) => ({
    icon: appearance[value].icon,
    id: value,
    label: labels[value],
    tone: appearance[value].tone,
  }))
}

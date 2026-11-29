import type {
  RecordGroupActionsAlign,
  RecordGroupAddItem,
  RecordGroupFilterProps,
  RecordGroupVariant,
} from '@tc96/ui/patterns/records/group/core'
import type { ReactNode } from 'react'

export type RecordGroupBlockFilter = Omit<
  RecordGroupFilterProps,
  'clearLabel' | 'filterLabel' | 'label' | 'sortLabel'
>

export interface RecordGroupBlockProps {
  actionsAlign?: RecordGroupActionsAlign
  addItems?: readonly RecordGroupAddItem[]
  className?: string
  defaultOpen?: boolean
  error?: string
  filter?: RecordGroupBlockFilter
  loading?: boolean
  onAdd?: (itemId?: string) => void
  onOpenChange?: (open: boolean) => void
  onViewAll?: () => void
  open?: boolean
  variant?: RecordGroupVariant
}

export interface RecordGroupBlockLabels {
  add: string
  clearFilters: string
  empty: string
  filter: string
  filters: string
  loading: string
  noMatches: string
  sort: string
  title: string
  viewAll: string
}

export interface RecordGroupRowAction {
  destructive?: boolean
  icon?: ReactNode
  id: string
  label: string
}

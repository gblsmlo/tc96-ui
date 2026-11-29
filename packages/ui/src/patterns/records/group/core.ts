import type { useRender } from '@base-ui/react/use-render'
import type { ReactNode } from 'react'
import type { PropertyIcon } from '../../properties/shared/property-catalog'
import type {
  ViewSettingsFilter,
  ViewSettingsFilterValues,
} from '../../view-settings/components/view-settings-filter-section'
import type { ViewSettingsOption } from '../../view-settings/components/view-settings-submenu'

export type RecordGroupVariant = 'card' | 'inset' | 'plain'

export type RecordGroupRowAlign = 'between' | 'start'

export type RecordGroupActionsAlign = 'between' | 'start'

export interface RecordGroupViewAll {
  label: string
  onClick: () => void
}

export interface RecordGroupAddItem {
  icon?: ReactNode
  id: string
  label: string
}

export interface RecordGroupAdd {
  disabled?: boolean
  icon?: PropertyIcon
  items?: readonly RecordGroupAddItem[]
  label: string
  onClick?: () => void
  onSelect?: (id: string) => void
}

export interface RecordGroupProps {
  actions?: ReactNode
  actionsAlign?: RecordGroupActionsAlign
  add?: RecordGroupAdd
  chevron?: 'start' | 'end'
  children?: ReactNode
  className?: string
  collapsible?: boolean
  count?: ReactNode
  defaultOpen?: boolean
  empty?: boolean
  emptyLabel?: ReactNode
  error?: ReactNode
  filter?: RecordGroupFilterProps
  footer?: ReactNode
  loading?: boolean
  loadingLabel?: string
  onOpenChange?: (open: boolean) => void
  open?: boolean
  title?: ReactNode
  variant?: RecordGroupVariant
  viewAll?: RecordGroupViewAll
}

export interface RecordGroupRowProps {
  align?: RecordGroupRowAlign
  children?: ReactNode
  className?: string
  label: ReactNode
  leading?: ReactNode
  loading?: boolean
}

export interface RecordGroupActionProps {
  disabled?: boolean
  icon: PropertyIcon
  label: string
  onClick?: () => void
}

export interface RecordGroupDividerProps {
  className?: string
}

export type RecordGroupFilterOption = ViewSettingsOption

export type RecordGroupFilterField = ViewSettingsFilter

export type RecordGroupFilterValues = ViewSettingsFilterValues

export interface RecordGroupFilterProps {
  clearLabel?: string
  filterLabel?: string
  filters?: readonly RecordGroupFilterField[]
  filterValues?: RecordGroupFilterValues
  label: string
  onFilterValuesChange?: (values: RecordGroupFilterValues) => void
  onSortChange?: (value: string) => void
  sortLabel?: string
  sortOptions?: readonly RecordGroupFilterOption[]
  sortValue?: string
}

export interface RecordGroupItemProps {
  children?: ReactNode
  className?: string
  interactive?: boolean
  leading?: ReactNode
  title: ReactNode
}

export interface RecordGroupLinkProps extends useRender.ComponentProps<'a'> {
  leading?: ReactNode
  meta?: ReactNode
}

export interface RecordStatusBadgeProps {
  children: ReactNode
  className?: string
  color?: string
}

export interface RecordGroupSubgroupProps {
  chevron?: 'start' | 'end'
  children?: ReactNode
  className?: string
  collapsible?: boolean
  count?: ReactNode
  defaultOpen?: boolean
  meta?: ReactNode
  onOpenChange?: (open: boolean) => void
  open?: boolean
  title: ReactNode
}

export type RecordGroupMetricsColumns = 1 | 2

export interface RecordGroupMetricsProps {
  children?: ReactNode
  className?: string
  columns?: RecordGroupMetricsColumns
}

export interface RecordGroupMetricProps {
  className?: string
  icon?: ReactNode
  label: ReactNode
  progress?: number
  target?: ReactNode
  value: ReactNode
}

export const countActiveRecordGroupFilters = (
  values: RecordGroupFilterValues | undefined,
) =>
  Object.values(values ?? {}).reduce(
    (count, selected) => count + selected.length,
    0,
  )

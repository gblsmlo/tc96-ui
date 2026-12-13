'use client'

import {
  ArrowCounterClockwiseIcon,
  FunnelSimpleIcon,
  SortAscendingIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import type { ReactElement } from 'react'
import { ViewSettingsFilterSection } from '../../../collection-toolbar/view-settings/components/view-settings-filter-section'
import { ViewSettingsSubmenu } from '../../../collection-toolbar/view-settings/components/view-settings-submenu'
import type { ActivityDefinition, ActivityFilterProps } from '../../core'
import {
  defaultActivityFilterIcons,
  resolveActivityIcon,
} from '../../lib/activity-icons'
import {
  activityFilterRecord,
  clearActivityFilters,
  countActiveActivityFilters,
  readActivityFilters,
  resolveActivityFilters,
  setActivitySort,
} from '../../lib/activity-schema'

/** The filter and sort popover of the feed, built from the `ViewSettings` parts as `RecordGroupFilter` is. The trigger is a ghost icon button that becomes `label (n)` with the count of selected values. It applies nothing: it reports the next `ActivityValue` and the consumer passes the entries already filtered and sorted. */
export function ActivityFilter<D extends ActivityDefinition>({
  className,
  icons,
  onValueChange,
  people,
  schema,
  value,
}: Readonly<ActivityFilterProps<D>>): ReactElement | null {
  const { labels, sort } = schema
  const fields = resolveActivityFilters(schema, { people })
  const activeCount = countActiveActivityFilters(value)
  const filters = fields.map((field) => ({
    allLabel: field.allLabel,
    icon:
      resolveActivityIcon(field.icon, icons) ??
      defaultActivityFilterIcons[field.id],
    id: field.id,
    label: field.label,
    options: field.options.map((option) => {
      const Icon = resolveActivityIcon(option.icon, icons)
      return {
        icon: Icon ? <Icon aria-hidden="true" /> : undefined,
        label: option.label,
        value: option.value,
      }
    }),
  }))

  if (filters.length === 0 && !sort) return null

  return (
    <Menu>
      <MenuTrigger
        aria-label={
          activeCount ? `${labels.filter} (${activeCount})` : labels.filter
        }
        className={className}
        data-active={activeCount ? 'true' : undefined}
        data-slot="activity-filter-trigger"
        render={
          <Button size={activeCount ? 'sm' : 'icon-sm'} variant="ghost" />
        }
      >
        <FunnelSimpleIcon aria-hidden="true" />
        {activeCount ? (
          <span aria-hidden="true" className="tabular-nums">
            {activeCount}
          </span>
        ) : null}
      </MenuTrigger>
      <MenuPopup
        align="end"
        aria-label={labels.filter}
        className="w-64"
        data-slot="activity-filter"
      >
        {filters.length > 0 ? (
          <ViewSettingsFilterSection
            filters={filters}
            filterValues={activityFilterRecord(value)}
            label={labels.filterSection ?? labels.filter}
            onFilterValuesChange={(values) =>
              onValueChange({
                ...value,
                filters: readActivityFilters<D>(values),
              })
            }
          />
        ) : null}
        {sort ? (
          <>
            {filters.length > 0 ? <MenuSeparator /> : null}
            <ViewSettingsSubmenu
              icon={SortAscendingIcon}
              label={sort.label}
              onValueChange={(next) =>
                onValueChange(setActivitySort(schema, value, next))
              }
              options={sort.options}
              value={value.sort}
            />
          </>
        ) : null}
        {filters.length > 0 && labels.clearFilters ? (
          <>
            <MenuSeparator />
            <MenuItem
              closeOnClick={false}
              disabled={!activeCount}
              onClick={() => onValueChange(clearActivityFilters(value))}
            >
              <ArrowCounterClockwiseIcon aria-hidden="true" />
              {labels.clearFilters}
            </MenuItem>
          </>
        ) : null}
      </MenuPopup>
    </Menu>
  )
}

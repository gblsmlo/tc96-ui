'use client'

import { PlusIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { RecordGroupAction } from '../composition/record-group-action/record-group-action'
import { RecordGroupActionMenu } from '../composition/record-group-action-menu/record-group-action-menu'
import { RecordGroupFilter } from '../composition/record-group-filter/record-group-filter'
import type { RecordGroupViewLabels, RecordGroupViewProps } from '../core'
import type {
  RecordGroupDefinition,
  RecordGroupSchemaOption,
} from '../lib/record-group-schema'
import { resolveRecordGroupIcon } from '../lib/view'
import { recordGroupIconElement } from './record-group-icon-element'

interface RecordGroupViewActionsProps extends Pick<
  RecordGroupViewProps,
  | 'filterValues'
  | 'icons'
  | 'onAdd'
  | 'onFilterValuesChange'
  | 'onSortChange'
  | 'onViewAll'
  | 'sortValue'
> {
  labels: RecordGroupViewLabels
  schema: RecordGroupDefinition
}

const hasFilter = ({ filters, sortOptions }: RecordGroupDefinition) =>
  Boolean(filters?.length || sortOptions?.length)

export const hasRecordGroupViewActions = ({
  onAdd,
  onViewAll,
  schema,
}: Pick<RecordGroupViewActionsProps, 'onAdd' | 'onViewAll' | 'schema'>) =>
  Boolean(onAdd || onViewAll || hasFilter(schema))

export function RecordGroupViewActions({
  filterValues,
  icons,
  labels,
  onAdd,
  onFilterValuesChange,
  onSortChange,
  onViewAll,
  schema,
  sortValue,
}: Readonly<RecordGroupViewActionsProps>): ReactElement {
  const option = ({ icon, label, value }: RecordGroupSchemaOption) => ({
    icon: recordGroupIconElement(icon, icons),
    label,
    value,
  })

  return (
    <>
      {onViewAll ? (
        <RecordGroupAction label={labels.viewAll} onClick={() => onViewAll()} />
      ) : null}
      {hasFilter(schema) ? (
        <RecordGroupFilter
          clearLabel={labels.clearFilters}
          filterLabel={labels.filters}
          filterValues={filterValues}
          filters={schema.filters?.map(({ allLabel, id, label, options }) => ({
            allLabel: allLabel ?? label,
            id,
            label,
            options: options.map(option),
          }))}
          label={labels.filter}
          onFilterValuesChange={onFilterValuesChange}
          onSortChange={onSortChange}
          sortLabel={labels.sort}
          sortOptions={schema.sortOptions?.map(option)}
          sortValue={sortValue}
        />
      ) : null}
      {onAdd && schema.add?.items ? (
        <RecordGroupActionMenu
          icon={PlusIcon}
          items={schema.add.items.map((item) =>
            'type' in item
              ? item
              : { ...item, icon: resolveRecordGroupIcon(item.icon, icons) },
          )}
          label={labels.add}
          onSelect={onAdd}
        />
      ) : null}
      {onAdd && !schema.add?.items ? (
        <RecordGroupAction
          icon={PlusIcon}
          label={labels.add}
          onClick={() => onAdd()}
        />
      ) : null}
    </>
  )
}

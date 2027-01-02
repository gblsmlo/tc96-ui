'use client'

import type { ReactElement, ReactNode } from 'react'
import {
  hasRecordGroupViewActions,
  RecordGroupViewActions,
} from '../../components/record-group-view-actions'
import { RecordGroupViewFields } from '../../components/record-group-view-fields'
import { RecordGroupViewItem } from '../../components/record-group-view-item'
import { RecordGroupViewMetrics } from '../../components/record-group-view-metrics'
import {
  countActiveRecordGroupFilters,
  type RecordGroupViewLabels,
  type RecordGroupViewProps,
} from '../../core'
import {
  countRecordGroupValue,
  type RecordGroupDefinition,
  type RecordGroupListItem,
  type RecordGroupMetricValue,
  type RecordGroupRawFieldValue,
} from '../../lib/record-group-schema'
import { isShown } from '../../lib/is-shown'
import { defaultRecordGroupViewLabels } from '../../lib/view'
import { RecordGroup } from '../record-group/record-group'
import { RecordGroupSubgroup } from '../record-group-subgroup/record-group-subgroup'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'

type ById<T> = Readonly<Record<string, T | undefined>>

function Entries({
  labels,
  props,
}: Readonly<{ labels: RecordGroupViewLabels; props: RecordGroupViewProps }>) {
  const texts = usePatternTexts('recordGroup', defaultRecordGroupViewLabels)
  const { icons, loading = false, schema, value } = props
  if (schema.display === 'fields')
    return (
      <RecordGroupViewFields
        icons={icons}
        loading={loading}
        props={props}
        schema={schema}
        value={(value ?? {}) as ById<RecordGroupRawFieldValue>}
      />
    )
  if (schema.display === 'metrics')
    return (
      <RecordGroupViewMetrics
        icons={icons}
        schema={schema}
        value={(value ?? {}) as ById<RecordGroupMetricValue>}
      />
    )

  const items = (value ?? []) as readonly RecordGroupListItem[]
  const sections = schema.sections ?? []
  const sectionIds = new Set(sections.map((section) => section.id))
  const row = (item: RecordGroupListItem) => (
    <RecordGroupViewItem
      actionOptions={props.options}
      actionsLabel={labels.itemActions}
      checkLabel={labels.itemCheck ?? texts.itemCheck}
      emptyLabel={labels.itemEmpty ?? texts.itemEmpty}
      icons={icons}
      item={item}
      key={item.id}
      onItemAction={props.onItemAction}
      onItemCheckedChange={props.onItemCheckedChange}
      onItemOpen={props.onItemOpen}
      renderLink={props.renderLink}
      schema={schema}
    />
  )

  return (
    <>
      {items
        .filter(({ section }) => !section || !sectionIds.has(section))
        .map(row)}
      {sections.map(({ collapsible, count, id, label }) => {
        const own = items.filter((item) => item.section === id)
        return own.length > 0 ? (
          <RecordGroupSubgroup
            collapsible={collapsible}
            count={count === false ? undefined : own.length}
            defaultOpen
            key={id}
            title={label}
          >
            {own.map(row)}
          </RecordGroupSubgroup>
        ) : null
      })}
    </>
  )
}

/** A `RecordGroup` built from a schema made with `defineRecordGroup` and a value: `fields` renders one `RecordGroupRow` per field with the property display of its `kind` (or a `StatusBadge` for `badge`), `list` one `RecordGroupItem` per entry with an icon, a title, a badge and a text (or one `RecordGroupCollapsibleItem` for an entry with `items`), and `metrics` one `RecordGroupMetric` per metric. The count, the empty and no matches texts, the filter and the header actions come from the schema and the handlers passed. */
export function RecordGroupView<S extends RecordGroupDefinition>(
  props: Readonly<RecordGroupViewProps<S>>,
): ReactElement {
  const texts = usePatternTexts('recordGroup', defaultRecordGroupViewLabels)
  const { filterValues, icons, loading = false, onAdd, onViewAll } = props
  const { schema, value } = props
  const labels: RecordGroupViewLabels = {
    ...texts,
    ...props.labels,
    ...schema.labels,
  }
  const slots = (props.slots ?? {}) as Readonly<Record<string, ReactNode>>
  const size =
    countRecordGroupValue(schema, value) +
    Object.values(slots).filter(isShown).length
  const listCount = props.error && size === 0 ? undefined : size
  const hasEntries = size > 0 || (loading && schema.display === 'fields')
  const filtered = countActiveRecordGroupFilters(filterValues) > 0

  return (
    <RecordGroup
      actions={
        hasRecordGroupViewActions({ onAdd, onViewAll, schema }) ? (
          <RecordGroupViewActions
            filterValues={filterValues}
            icons={icons}
            labels={labels}
            onAdd={onAdd}
            onFilterValuesChange={props.onFilterValuesChange}
            onSortChange={props.onSortChange}
            onViewAll={onViewAll}
            schema={schema}
            sortValue={props.sortValue}
          />
        ) : undefined
      }
      actionsAlign={props.actionsAlign}
      className={props.className}
      collapsible={props.collapsible}
      count={
        schema.display !== 'list' || props.count === false
          ? undefined
          : (props.count ?? listCount)
      }
      defaultOpen={props.defaultOpen}
      empty={!loading && size === 0}
      emptyLabel={filtered ? labels.noMatches : labels.empty}
      error={props.error}
      footer={props.footer}
      loading={loading}
      loadingLabel={labels.loading}
      onOpenChange={props.onOpenChange}
      open={props.open}
      title={schema.title}
      chevron={props.chevron}
      variant={props.variant}
    >
      {hasEntries ? (
        <Entries
          labels={labels}
          props={props as unknown as RecordGroupViewProps}
        />
      ) : null}
    </RecordGroup>
  )
}

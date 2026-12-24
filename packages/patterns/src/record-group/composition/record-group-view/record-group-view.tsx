'use client'

import { useRender } from '@base-ui/react/use-render'
import { formatDate, parseIsoDate } from '@tc96/core/helpers/date'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { PlusIcon } from '@phosphor-icons/react'
import type { ReactElement, ReactNode } from 'react'
import {
  type RecordPropertyRawValue,
  RecordPropertyValue,
} from '../../../properties/composition/record-property-value/record-property-value'
import { DateProperty } from '../../../properties/display/date/date-property'
import { TextProperty } from '../../../properties/display/text/text-property'
import type { RecordProperty } from '../../../properties/lib/record-properties-schema'
import type { PropertyIcon } from '../../../properties/shared/property-catalog'
import {
  type RecordGroupItemActionEntry,
  RecordGroupItemActions,
} from '../../components/record-group-item-actions'
import { RecordGroupTimeSlot } from '../../components/record-group-time-slot'
import {
  countActiveRecordGroupFilters,
  type RecordGroupFilterProps,
  type RecordGroupViewLabels,
  type RecordGroupViewProps,
} from '../../core'
import {
  countRecordGroupValue,
  type RecordGroupBadgeValue,
  type RecordGroupDefinition,
  type RecordGroupField,
  type RecordGroupFieldsDefinition,
  type RecordGroupListDefinition,
  type RecordGroupListItem,
  type RecordGroupMetricsDefinition,
  type RecordGroupMetricValue,
  type RecordGroupRawFieldValue,
  type RecordGroupScheduleValue,
  type RecordGroupTone,
} from '../../lib/record-group-schema'
import {
  defaultRecordGroupViewLabels,
  recordGroupToneColor,
  resolveRecordGroupIcon,
} from '../../lib/view'
import { RecordGroup } from '../record-group/record-group'
import { RecordGroupAction } from '../record-group-action/record-group-action'
import { RecordGroupActionMenu } from '../record-group-action-menu/record-group-action-menu'
import { RecordGroupFilter } from '../record-group-filter/record-group-filter'
import { RecordGroupItem } from '../record-group-item/record-group-item'
import { RecordGroupLink } from '../record-group-link/record-group-link'
import { RecordGroupMetric } from '../record-group-metric/record-group-metric'
import { RecordGroupMetrics } from '../record-group-metrics/record-group-metrics'
import { RecordGroupRow } from '../record-group-row/record-group-row'
import { RecordStatusBadge } from '../record-status-badge/record-status-badge'

type IconMap = RecordGroupViewProps['icons']

function iconElement(Icon: PropertyIcon | undefined) {
  return Icon ? <Icon aria-hidden="true" /> : undefined
}

function Badge({
  label,
  tone,
}: Readonly<{ label: string; tone?: RecordGroupTone }>) {
  return (
    <RecordStatusBadge color={recordGroupToneColor(tone)}>
      {label}
    </RecordStatusBadge>
  )
}

function MutedText({ text }: Readonly<{ text: string }>) {
  return (
    <span
      className="truncate text-muted-foreground tabular-nums"
      data-slot="record-group-view-text"
    >
      {text}
    </span>
  )
}

function TextAndBadge({
  badge,
  text,
}: Readonly<{
  badge?: { label: string; tone?: RecordGroupTone }
  text?: string
}>) {
  if (!text && !badge) return null

  return (
    <span className="flex min-w-0 items-center justify-end gap-2">
      {text ? <MutedText text={text} /> : null}
      {badge ? <Badge {...badge} /> : null}
    </span>
  )
}

function BadgeAndText({ label, text, tone }: Readonly<RecordGroupBadgeValue>) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Badge label={label} tone={tone} />
      {text ? <MutedText text={text} /> : null}
    </span>
  )
}

interface FieldsProps {
  icons: IconMap
  loading: boolean
  props: RecordGroupViewProps
  schema: RecordGroupFieldsDefinition
  value: Readonly<Record<string, RecordGroupRawFieldValue | undefined>>
}

function FieldValue({
  field,
  icons,
  props,
  value,
  onChange,
}: Readonly<{
  field: RecordGroupField
  icons: IconMap
  props: RecordGroupViewProps
  value: RecordGroupRawFieldValue | undefined
  onChange?: (next: RecordGroupRawFieldValue) => void
}>) {
  if (field.kind === 'badge') {
    const badge = value as RecordGroupBadgeValue | null | undefined
    return badge ? <BadgeAndText {...badge} /> : null
  }

  if (field.kind === 'date') {
    return (
      <DateProperty
        allowClear={field.allowClear}
        ariaLabel={field.label}
        calendarLocale={props.calendarLocale}
        labels={{
          ...props.displayLabels?.date,
          ...(field.placeholder ? { fallback: field.placeholder } : {}),
        }}
        locale={props.locale}
        onValueChange={onChange}
        readOnly={!onChange}
        timeZone={props.timeZone}
        value={typeof value === 'string' ? value : null}
        variant="plain"
      />
    )
  }

  if (field.kind === 'dateTime') {
    const instant = parseIsoDate(typeof value === 'string' ? value : null)
    return (
      <TextProperty
        ariaLabel={field.label}
        labels={{
          ...props.displayLabels?.text,
          ...(field.placeholder ? { fallback: field.placeholder } : {}),
        }}
        value={
          instant
            ? formatDate(instant, 'dateTimeNumeric', {
                locale: props.locale,
                timeZone: props.timeZone,
              })
            : null
        }
        variant="plain"
      />
    )
  }

  if (field.kind === 'schedule') {
    return (
      <RecordGroupTimeSlot
        ariaLabel={field.label}
        calendarLocale={props.calendarLocale}
        labels={props.displayLabels?.schedule}
        locale={props.locale}
        onValueChange={onChange}
        value={(value ?? null) as RecordGroupScheduleValue | null}
      />
    )
  }

  const countLabel = field.kind === 'tags' ? field.countLabel : undefined
  const labels = countLabel
    ? {
        ...props.displayLabels,
        tags: {
          ...props.displayLabels?.tags,
          count: (count: number) =>
            (count === 1 ? countLabel.one : countLabel.other).replace(
              '{count}',
              String(count),
            ),
        },
      }
    : props.displayLabels

  return (
    <RecordPropertyValue
      icons={icons}
      labels={labels}
      locale={props.locale}
      onValueChange={
        onChange as ((value: RecordPropertyRawValue) => void) | undefined
      }
      options={
        (props.options as Readonly<Record<string, never>> | undefined)?.[
          field.id
        ]
      }
      property={field as RecordProperty}
      timeZone={props.timeZone}
      value={(value ?? null) as RecordPropertyRawValue}
      variant="plain"
    />
  )
}

function Fields({ icons, loading, props, schema, value }: FieldsProps) {
  const fields = loading
    ? schema.fields
    : schema.fields.filter((field) => value[field.id] !== undefined)
  const change = props.onValueChange as
    ((next: unknown, details: { id: string }) => void) | undefined

  return fields.map((field) => (
    <RecordGroupRow
      align={schema.align}
      key={field.id}
      label={field.label}
      leading={iconElement(resolveRecordGroupIcon(field.icon, icons))}
    >
      <FieldValue
        field={field}
        icons={icons}
        onChange={
          change && !field.readOnly
            ? (next) => change({ ...value, [field.id]: next }, { id: field.id })
            : undefined
        }
        props={props}
        value={value[field.id]}
      />
    </RecordGroupRow>
  ))
}

const stretchedTitleClassName =
  "rounded-md outline-none after:absolute after:inset-0 after:rounded-md after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-ring"

function ItemTitleLink({
  href,
  renderLink,
  title,
}: Readonly<{
  href: string
  renderLink?: (href: string) => ReactElement
  title: string
}>) {
  return useRender({
    defaultTagName: 'a',
    props: {
      children: title,
      className: stretchedTitleClassName,
      'data-slot': 'record-group-view-item-title',
      href: renderLink ? undefined : href,
    },
    render: renderLink?.(href),
  })
}

function itemActionsOf(
  schema: RecordGroupListDefinition,
  item: RecordGroupListItem,
  icons: IconMap,
): RecordGroupItemActionEntry[] {
  return (schema.actions ?? [])
    .filter((action) => item.actions?.includes(action.id) ?? true)
    .map((action) => ({
      destructive: action.destructive,
      icon: iconElement(resolveRecordGroupIcon(action.icon, icons)),
      id: action.id,
      label: action.label,
    }))
}

function ListItem({
  actionsLabel,
  icons,
  item,
  onItemAction,
  onItemOpen,
  renderLink,
  schema,
}: Readonly<{
  actionsLabel: string
  icons: IconMap
  item: RecordGroupListItem
  onItemAction?: (itemId: string, actionId: string) => void
  onItemOpen?: (itemId: string) => void
  renderLink?: (href: string) => ReactElement
  schema: RecordGroupListDefinition
}>) {
  const Icon = resolveRecordGroupIcon(item.icon ?? schema.icon, icons)
  const leading = Icon ? (
    <IconFrame
      color={recordGroupToneColor(item.tone)}
      shape="rounded"
      size="sm"
    >
      <Icon aria-hidden="true" />
    </IconFrame>
  ) : undefined
  const meta = <TextAndBadge badge={item.badge} text={item.text} />
  const hasMeta = item.text !== undefined || item.badge !== undefined
  const actions = onItemAction ? itemActionsOf(schema, item, icons) : []

  if (onItemAction && actions.length > 0) {
    let title: ReactNode = item.title
    if (item.href !== undefined) {
      title = (
        <ItemTitleLink
          href={item.href}
          renderLink={renderLink}
          title={item.title}
        />
      )
    } else if (onItemOpen) {
      title = (
        <button
          className={stretchedTitleClassName}
          data-slot="record-group-view-item-title"
          onClick={() => onItemOpen(item.id)}
          type="button"
        >
          {item.title}
        </button>
      )
    }

    return (
      <RecordGroupItem
        className="relative"
        interactive={item.href !== undefined || onItemOpen !== undefined}
        leading={leading}
        title={title}
      >
        {hasMeta ? meta : null}
        <RecordGroupItemActions
          actions={actions}
          itemTitle={item.title}
          menuLabel={actionsLabel}
          onAction={(actionId) => onItemAction(item.id, actionId)}
        />
      </RecordGroupItem>
    )
  }

  if (item.href !== undefined) {
    return (
      <RecordGroupLink
        href={renderLink ? undefined : item.href}
        leading={leading}
        meta={hasMeta ? meta : undefined}
        render={renderLink?.(item.href)}
      >
        {item.title}
      </RecordGroupLink>
    )
  }

  if (onItemOpen) {
    return (
      <RecordGroupLink
        leading={leading}
        meta={hasMeta ? meta : undefined}
        onClick={() => onItemOpen(item.id)}
        render={<button type="button" />}
      >
        {item.title}
      </RecordGroupLink>
    )
  }

  return (
    <RecordGroupItem leading={leading} title={item.title}>
      {hasMeta ? meta : null}
    </RecordGroupItem>
  )
}

function Metrics({
  icons,
  schema,
  value,
}: Readonly<{
  icons: IconMap
  schema: RecordGroupMetricsDefinition
  value: Readonly<Record<string, RecordGroupMetricValue | undefined>>
}>) {
  const metrics = schema.metrics.flatMap((metric) => {
    const entry = value[metric.id]
    return entry ? [{ entry, metric }] : []
  })
  if (metrics.length === 0) return null

  return (
    <RecordGroupMetrics>
      {metrics.map(({ entry, metric }) => (
        <RecordGroupMetric
          icon={iconElement(resolveRecordGroupIcon(metric.icon, icons))}
          key={metric.id}
          label={metric.label}
          progress={entry.progress}
          target={entry.target}
          value={entry.value}
        />
      ))}
    </RecordGroupMetrics>
  )
}

function filterOf(
  schema: RecordGroupDefinition,
  labels: RecordGroupViewLabels,
  icons: IconMap,
  props: RecordGroupViewProps,
): RecordGroupFilterProps | undefined {
  if (!schema.filters?.length && !schema.sortOptions?.length) return undefined
  const option = (entry: { icon?: string; label: string; value: string }) => ({
    icon: iconElement(resolveRecordGroupIcon(entry.icon, icons)),
    label: entry.label,
    value: entry.value,
  })

  return {
    clearLabel: labels.clearFilters,
    filterLabel: labels.filters,
    filters: schema.filters?.map((filter) => ({
      allLabel: filter.allLabel ?? filter.label,
      id: filter.id,
      label: filter.label,
      options: filter.options.map(option),
    })),
    filterValues: props.filterValues ?? {},
    label: labels.filter,
    onFilterValuesChange: props.onFilterValuesChange,
    onSortChange: props.onSortChange,
    sortLabel: labels.sort,
    sortOptions: schema.sortOptions?.map(option),
    sortValue: props.sortValue,
  }
}

function AddAction({
  icons,
  label,
  onAdd,
  schema,
}: Readonly<{
  icons: IconMap
  label: string
  onAdd: (itemId?: string) => void
  schema: RecordGroupDefinition
}>) {
  const items = schema.add?.items
  if (!items)
    return (
      <RecordGroupAction
        icon={PlusIcon}
        label={label}
        onClick={() => onAdd()}
      />
    )

  return (
    <RecordGroupActionMenu
      icon={PlusIcon}
      items={items.map((item) =>
        'type' in item
          ? item
          : { ...item, icon: resolveRecordGroupIcon(item.icon, icons) },
      )}
      label={label}
      onSelect={onAdd}
    />
  )
}

function body(
  props: RecordGroupViewProps,
  icons: IconMap,
  loading: boolean,
  labels: RecordGroupViewLabels,
): ReactNode {
  const { schema, value } = props
  if (schema.display === 'fields') {
    return (
      <Fields
        icons={icons}
        loading={loading}
        props={props}
        schema={schema}
        value={(value ?? {}) as FieldsProps['value']}
      />
    )
  }
  if (schema.display === 'metrics') {
    return (
      <Metrics
        icons={icons}
        schema={schema}
        value={
          (value ?? {}) as Readonly<
            Record<string, RecordGroupMetricValue | undefined>
          >
        }
      />
    )
  }
  return ((value ?? []) as readonly RecordGroupListItem[]).map((item) => (
    <ListItem
      actionsLabel={labels.itemActions}
      icons={icons}
      item={item}
      key={item.id}
      onItemAction={props.onItemAction}
      onItemOpen={props.onItemOpen}
      renderLink={props.renderLink}
      schema={schema}
    />
  ))
}

/** A `RecordGroup` built from a schema made with `defineRecordGroup` and a value: `fields` renders one `RecordGroupRow` per field with the property display of its `kind` (or a `RecordStatusBadge` for `badge`), `list` one link, button or item per entry with an icon, a title, a text and a badge, and `metrics` one `RecordGroupMetric` per metric. The count, the empty and no matches texts, the filter and the header actions come from the schema and the handlers passed. */
export function RecordGroupView<S extends RecordGroupDefinition>(
  props: Readonly<RecordGroupViewProps<S>>,
): ReactElement {
  const {
    actionsAlign,
    className,
    collapsible,
    defaultOpen,
    error,
    filterValues,
    icons,
    labels: labelsProp,
    loading = false,
    onAdd,
    onOpenChange,
    onViewAll,
    open,
    schema,
    value,
    variant,
  } = props
  const labels: RecordGroupViewLabels = {
    ...defaultRecordGroupViewLabels,
    ...labelsProp,
    ...schema.labels,
  }
  const size = countRecordGroupValue(schema, value)
  const filtered = countActiveRecordGroupFilters(filterValues) > 0
  const general = props as unknown as RecordGroupViewProps
  const filter = filterOf(schema, labels, icons, general)

  return (
    <RecordGroup
      actions={
        onViewAll || filter || onAdd ? (
          <>
            {onViewAll ? (
              <RecordGroupAction label={labels.viewAll} onClick={onViewAll} />
            ) : null}
            {filter ? <RecordGroupFilter {...filter} /> : null}
            {onAdd ? (
              <AddAction
                icons={icons}
                label={labels.add}
                onAdd={onAdd}
                schema={schema}
              />
            ) : null}
          </>
        ) : undefined
      }
      actionsAlign={actionsAlign}
      className={className}
      collapsible={collapsible}
      count={schema.display === 'list' ? size : undefined}
      defaultOpen={defaultOpen}
      empty={!loading && size === 0}
      emptyLabel={filtered ? labels.noMatches : labels.empty}
      error={error}
      loading={loading}
      loadingLabel={labels.loading}
      onOpenChange={onOpenChange}
      open={open}
      title={schema.title}
      variant={variant}
    >
      {body(general, icons, loading, labels)}
    </RecordGroup>
  )
}

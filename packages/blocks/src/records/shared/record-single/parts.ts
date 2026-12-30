import type {
  ActivityFeedProps,
  ActivityIconMap,
} from '@tc96/patterns/activity/core'
import type { RecordGroupViewProps } from '@tc96/patterns/record-group/core'
import type { RecordPropertiesProps } from '@tc96/patterns/record-properties/core'
import {
  defaultRecordPropertiesLocale,
  resolveRecordPropertiesDisplayLabels,
} from '../record-properties/labels'
import { recordGroupIcons } from '../record-group/icons'
import { defaultRecordSingleGroupLabels } from './labels'
import type {
  RecordSingleGroupIdOf,
  RecordSingleGroupsValue,
  RecordSingleProps,
  RecordSingleSchemas,
} from './types'

type GroupProps<
  S extends RecordSingleSchemas,
  Id extends RecordSingleGroupIdOf<S>,
> = RecordGroupViewProps<S['groups'][Id]>

/** The props the patterns of a page share, from the props of the page: `attention` for `RecordSingleAttention`, `feed` for `RecordGroupActivity`, `properties` for `RecordProperties` and `group(id)` for a `RecordGroupView`. */
export function recordSingleParts<S extends RecordSingleSchemas>(
  schemas: S,
  page: Readonly<
    Omit<RecordSingleProps<S>, 'labels'> & { propertiesLabel: string }
  >,
) {
  const {
    groups = {} as RecordSingleGroupsValue<S>,
    locale = defaultRecordPropertiesLocale,
    onActivityEntryRead,
    onAdd,
    onGroupsChange,
    onItemAction,
    onItemCheckedChange,
    onItemOpen,
    pending = false,
    timeZone,
  } = page
  const displayLabels = {
    ...page.displayLabels,
    ...resolveRecordPropertiesDisplayLabels(page.displayLabels),
  }
  const icons = { ...recordGroupIcons, ...page.icons }
  const labels = { ...defaultRecordSingleGroupLabels, ...page.groupLabels }

  const attention = {
    actionsLabel: labels.itemActions,
    icons,
    items: pending ? [] : (page.attention ?? []),
    onAction: page.onAttentionAction,
    onSelect: page.onAttentionSelect,
  }

  const feed = {
    count: pending ? undefined : page.activityCount,
    icons: icons as ActivityIconMap,
    loading: pending,
    loadingMore: page.activityLoadingMore,
    locale,
    now: page.now,
    onLoadMore: page.onActivityLoadMore,
    onMarkEntryRead: onActivityEntryRead
      ? ({ id }) => onActivityEntryRead(id)
      : undefined,
    onMarkRead: page.onActivityRead,
    onValueChange: page.onActivityValueChange,
    people: page.people,
    readIds: page.activityReadIds,
    seenAt: page.activitySeenAt,
    timeZone,
    value: page.activityValue,
  } satisfies Partial<ActivityFeedProps<S['activity']>> & {
    loadingMore?: boolean
    onLoadMore?: () => void
  }

  const properties: RecordPropertiesProps<S['properties']> = {
    ariaLabel: page.propertiesLabel,
    displayLabels,
    icons,
    labels: { loadingValue: () => labels.loading },
    loading: pending,
    locale,
    onValueChange: page.onPropertiesChange,
    options: page.propertyOptions,
    schema: schemas.properties,
    timeZone,
    value: page.properties,
  }

  const group = <Id extends RecordSingleGroupIdOf<S>>(id: Id) => {
    const schema = schemas.groups[id]
    return {
      displayLabels,
      icons,
      labels,
      loading: pending,
      locale,
      onAdd:
        onAdd && schema?.add
          ? (itemId?: string) => onAdd(id, itemId)
          : undefined,
      onItemAction: onItemAction
        ? (item: string, action: string, value?: string) =>
            onItemAction(id, item, action, value)
        : undefined,
      onItemCheckedChange: onItemCheckedChange
        ? (item: string, checked: boolean) =>
            onItemCheckedChange(id, item, checked)
        : undefined,
      onItemOpen: onItemOpen
        ? (item: string) => onItemOpen(id, item)
        : undefined,
      onValueChange: onGroupsChange
        ? (next: unknown, details: { readonly id: string }) =>
            onGroupsChange(
              { ...groups, [id]: next },
              {
                field: details.id,
                group: id,
              },
            )
        : undefined,
      options: page.groupOptions?.[id],
      renderLink: page.renderLink,
      schema,
      timeZone,
      value: groups[id],
      variant: 'card',
    } as unknown as GroupProps<S, Id>
  }

  return { attention, feed, group, icons, properties }
}

import type { ActivityIconMap } from '@tc96/patterns/activity/core'
import type { RecordGroupViewProps } from '@tc96/patterns/record-group/core'
import type { RecordPropertiesProps } from '@tc96/patterns/record-properties/core'
import {
  defaultRecordPropertiesLocale,
  resolveRecordPropertiesDisplayLabels,
} from '../record-properties/labels'
import { fittedProperties } from '../record-properties/fitted-properties'
import { recordGroupIcons } from '../record-group/icons'
import type { RecordGroupActivityProps } from '../record-group/record-group-activity'
import { defaultRecordSingleGroupLabels } from './labels'
import type {
  RecordSingleGroupIdOf,
  RecordSingleGroupsValue,
  RecordSingleHeadingProps,
  RecordSingleLabels,
  RecordSingleProps,
  RecordSingleSchemas,
} from './types'

type GroupProps<
  S extends RecordSingleSchemas,
  Id extends RecordSingleGroupIdOf<S>,
> = RecordGroupViewProps<S['groups'][Id]>

type PageProps<
  S extends RecordSingleSchemas,
  Labels extends RecordSingleLabels,
> = Omit<RecordSingleProps<S>, 'labels'> &
  RecordSingleHeadingProps & {
    /** Every text of the page; `title` names the title when it can be edited. */
    labels: Labels & { readonly title?: string }
    onTitleChange?: (title: string) => void
  }

/** The props each part of a page takes, from the props of the page: `shell` for `SingleShell`, `heading` for `RecordSingleTitle` or `RecordSingleHeading`, `properties` for `RecordProperties`, `group(id)` for a `RecordGroupView`, `attention` for `RecordSingleAttention` and `feed` for `RecordGroupActivity`. While the page is pending no part shows a value, not even one of the record before. */
export function recordSingleParts<
  S extends RecordSingleSchemas,
  Labels extends RecordSingleLabels,
>(schemas: S, page: Readonly<PageProps<S, Labels>>) {
  const {
    addableGroups,
    labels: texts,
    locale = defaultRecordPropertiesLocale,
    onActivityEntryRead,
    onAdd,
    onGroupsChange,
    onItemAction,
    onItemCheckedChange,
    onItemOpen,
    onTitleChange,
    pending = false,
    timeZone,
    title,
  } = page
  const groups =
    (pending ? undefined : page.groups) ?? ({} as RecordSingleGroupsValue<S>)
  const displayLabels = {
    ...page.displayLabels,
    ...resolveRecordPropertiesDisplayLabels(page.displayLabels),
  }
  const icons = { ...recordGroupIcons, ...page.icons }
  const labels = { ...defaultRecordSingleGroupLabels, ...page.groupLabels }

  const shell = {
    'aria-label': pending ? undefined : title,
    className: page.className,
  }

  const heading = {
    editing:
      onTitleChange && texts.title
        ? { label: texts.title, onChange: onTitleChange }
        : undefined,
    icons,
    imageUrl: page.imageUrl,
    labels: texts,
    moreActions: page.moreActions,
    onMoreAction: page.onMoreAction,
    pending,
    subtitle: page.subtitle,
    title,
  }

  const attention = {
    actionsLabel: labels.itemActions,
    icons,
    items: pending ? [] : (page.attention ?? []),
    labels: texts,
    onAction: page.onAttentionAction,
    onSelect: page.onAttentionSelect,
  }

  const feed: RecordGroupActivityProps<S['activity']> & { locale: string } = {
    collapsible: true,
    defaultOpen: false,
    entries: pending ? [] : (page.activities ?? []),
    foldUpdates: false,
    icons: icons as ActivityIconMap,
    labels: texts,
    loading: pending,
    loadingMore: page.activityLoadingMore,
    locale,
    now: page.now,
    onComment: page.onComment,
    onLoadMore: page.onActivityLoadMore,
    onMarkEntryRead: onActivityEntryRead
      ? ({ id }) => onActivityEntryRead(id)
      : undefined,
    onMarkRead: page.onActivityRead,
    onReply: page.onReply,
    onValueChange: page.onActivityValueChange,
    people: page.people,
    readIds: page.activityReadIds,
    schema: schemas.activity,
    seenAt: page.activitySeenAt,
    timeZone,
    value: page.activityValue,
    viewer: page.viewer,
  }

  const properties: RecordPropertiesProps<S['properties']> = {
    ariaLabel: texts.properties,
    copyText: page.propertyCopyText,
    displayLabels,
    icons,
    labels: { loadingValue: () => labels.loading },
    loading: pending,
    locale,
    onValueChange: page.onPropertiesChange,
    options: page.propertyOptions,
    schema: page.propertyAccess
      ? fittedProperties(schemas.properties, page.properties, {
          access: page.propertyAccess,
        })
      : schemas.properties,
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
        onAdd && schema?.add && (addableGroups?.includes(id) ?? true)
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

  return { attention, feed, group, heading, icons, properties, shell }
}

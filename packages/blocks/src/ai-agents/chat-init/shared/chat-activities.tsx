import {
  DotsThreeIcon,
  EnvelopeOpenIcon,
  EnvelopeSimpleIcon,
} from '@phosphor-icons/react'
import { formatRelativeTime, parseIsoDate } from '@tc96/core/helpers/date'
import { propertyToneColor } from '@tc96/core/property-tone'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { RecordGroupFilter } from '@tc96/patterns/record-group/composition/record-group-filter/record-group-filter'
import { RecordGroupItem } from '@tc96/patterns/record-group/composition/record-group-item/record-group-item'
import type { RecordGroupFilterValues } from '@tc96/patterns/record-group/core'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Badge } from '@tc96/primitives/badge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { type ReactElement, useState } from 'react'
import { ChatHistorySkeleton } from '../../shared/chat-history/chat-history-skeleton'
import { ChatLoadError } from '../../shared/chat-history/chat-load-error'
import { ChatRecentList } from './chat-recent-list'
import type {
  ChatActivitiesLabels,
  ChatActivitiesOptions,
  ChatActivity,
  ChatActivityStatus,
} from './chat-activities-types'

const readActionId = 'read'

export interface ChatActivitiesProps extends ChatActivitiesOptions {
  /** Where an activity can stand. With it the row shows its status as a badge, the filter lists the statuses, and an unread title is bold instead of having its own badge. */
  activityStatuses?: readonly ChatActivityStatus[]
  /** Puts the icon of each kind in a frame. */
  framed?: boolean
  /** Texts of the list. */
  labels: ChatActivitiesLabels & { allStatuses?: string; status?: string }
}

/** What reached the person, one row per activity with its kind, its time and its menu, and a filter by kind and by read state. Keeps only the filter. Renders nothing without an activity. */
export function ChatActivities({
  activities,
  activityActions = [],
  activityStatuses,
  activityTypes,
  error = false,
  framed = false,
  labels,
  locale,
  now = new Date(),
  onActivityAction,
  onRetry,
  onUnreadChange,
  pending = false,
  renderLink = renderAnchor,
}: Readonly<ChatActivitiesProps>): ReactElement | null {
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({})

  if (pending) return <ChatHistorySkeleton label={labels.loading} />
  if (error) return <ChatLoadError labels={labels} onRetry={onRetry} />
  if (activities.length === 0) return null

  const accepts = (filterId: string, value: string) => {
    const selected = filterValues[filterId] ?? []
    return selected.length === 0 || selected.includes(value)
  }
  const shown = activities.filter(
    (activity) =>
      accepts('type', activity.typeId) &&
      accepts('status', activity.statusId ?? '') &&
      accepts('read', activity.unread ? 'unread' : 'read'),
  )

  const menuOf = (activity: ChatActivity) => [
    ...(onUnreadChange
      ? [
          {
            icon: activity.unread ? EnvelopeOpenIcon : EnvelopeSimpleIcon,
            id: readActionId,
            label: activity.unread ? labels.markRead : labels.markUnread,
          },
        ]
      : []),
    ...(onActivityAction ? activityActions : []),
  ]

  return (
    <ChatRecentList
      actions={
        <RecordGroupFilter
          clearLabel={labels.clearFilters}
          filters={[
            {
              allLabel: labels.allTypes,
              icon: propertyIcons.type,
              id: 'type',
              label: labels.type,
              options: activityTypes.map(({ icon, id, label }) => ({
                icon,
                label,
                value: id,
              })),
            },
            ...(activityStatuses
              ? [
                  {
                    allLabel: labels.allStatuses ?? '',
                    icon: propertyIcons.status,
                    id: 'status',
                    label: labels.status ?? '',
                    options: activityStatuses.map(({ id, label }) => ({
                      label,
                      value: id,
                    })),
                  },
                ]
              : []),
            {
              allLabel: labels.allReadStates,
              icon: EnvelopeSimpleIcon,
              id: 'read',
              label: labels.readState,
              options: [
                { label: labels.unread, value: 'unread' },
                { label: labels.read, value: 'read' },
              ],
            },
          ]}
          filterValues={filterValues}
          label={labels.filter}
          onFilterValuesChange={setFilterValues}
        />
      }
      emptyLabel={labels.noMatches}
      items={shown}
      labels={labels}
      renderItem={(activity) => {
        const createdAt = parseIsoDate(activity.createdAt)
        const menu = menuOf(activity)
        const type = activityTypes.find(({ id }) => id === activity.typeId)
        const status = activityStatuses?.find(
          ({ id }) => id === activity.statusId,
        )
        return (
          <RecordGroupItem
            leading={
              framed && type?.icon ? (
                <IconFrame
                  color={type.tone && propertyToneColor[type.tone]}
                  shape="rounded"
                  size="xs"
                >
                  {type.icon}
                </IconFrame>
              ) : (
                type?.icon
              )
            }
            meta={
              <>
                {status ? (
                  <StatusBadge className="sm:me-2" status={status.type}>
                    {status.label}
                  </StatusBadge>
                ) : null}
                {activity.unread && !activityStatuses ? (
                  <Badge className="sm:me-2" variant="secondary">
                    {labels.unread}
                  </Badge>
                ) : null}
                {createdAt ? (
                  <time className="max-sm:hidden" dateTime={activity.createdAt}>
                    {formatRelativeTime(createdAt, now, locale)}
                  </time>
                ) : null}
              </>
            }
            render={renderLink(activity.href)}
            title={
              activity.unread && activityStatuses ? (
                <strong className="font-semibold">
                  {activity.title}
                  <span className="sr-only">, {labels.unread}</span>
                </strong>
              ) : (
                activity.title
              )
            }
            trailing={
              menu.length > 0 ? (
                <RecordGroupActionMenu
                  icon={DotsThreeIcon}
                  items={menu}
                  label={labels.activityActions(activity.title)}
                  onSelect={(actionId) =>
                    actionId === readActionId
                      ? onUnreadChange?.(activity.id, !activity.unread)
                      : onActivityAction?.(actionId, activity.id)
                  }
                />
              ) : undefined
            }
          />
        )
      }}
      title={labels.activities}
    />
  )
}

import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import type { ArgTypes } from '@storybook/react-vite'
import type {
  RecordSingleSchemas,
  RecordSingleProps,
} from '@tc96/blocks/records/shared/record-single/types'
import {
  type ActivityEntry,
  type ActivityValue,
  defaultActivityValue,
  type RecordGroupListItem,
} from '@tc96/patterns'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { type ComponentType, useState } from 'react'
import { fn } from 'storybook/test'
import { marina, now, people, viewer } from './record-single-data.ts'
import { useRecordActivity } from './use-record-activity.ts'

export const recordSingleArgs = {
  labels: recordSingleLabels,
  timeZone: 'America/Sao_Paulo',
  now,
  onActivityEntryRead: fn(),
  onActivityLoadMore: fn(),
  onActivityRead: fn(),
  onActivityValueChange: fn(),
  onAdd: fn(),
  onAttentionAction: fn(),
  onAttentionSelect: fn(),
  onComment: fn(),
  onGroupsChange: fn(),
  onItemCheckedChange: fn(),
  onItemOpen: fn(),
  onPropertiesChange: fn(),
  onReply: fn(),
  onRetry: fn(),
  people,
  viewer,
}

export const recordSingleArgTypes: Partial<ArgTypes> = {
  displayLabels: { control: false },
  groupLabels: { control: false },
  groupOptions: { control: false },
  icons: { control: false },
  propertyOptions: { control: false },
  renderLink: { control: false },
  schemas: { control: false },
}

export const recordSingleParameters = {
  layout: 'fullscreen' as const,
}

export type PageArgs = RecordSingleProps<RecordSingleSchemas> & {
  readonly onTitleChange?: (title: string) => void
  readonly schemas?: RecordSingleSchemas
}

const activitiesPerLoad = 5

const applyFilters = (
  entries: readonly ActivityEntry[],
  { filters }: ActivityValue,
) =>
  entries.filter(
    (entry) =>
      (!filters.kind?.length || filters.kind.includes(entry.kind)) &&
      (!filters.actor?.length ||
        ('actor' in entry &&
          'id' in entry.actor &&
          filters.actor.includes(entry.actor.id))),
  )

const applySort = (
  entries: readonly ActivityEntry[],
  { sort }: ActivityValue,
) => (sort === 'newest' ? [...entries].reverse() : entries)

/** Keeps in state what an app would keep in its data, and gives the activities five at a time, from the newest. */
export function useRecordSingle(args: PageArgs): PageArgs {
  const writer = args.viewer
    ? {
        id: args.viewer.id,
        imageUrl: args.viewer.imageUrl,
        kind: 'person' as const,
        label: args.viewer.name,
      }
    : marina
  const writtenAt = (args.now ?? now).toISOString()
  const [activities, setActivities] = useState(() =>
    [...(args.activities ?? [])].sort((a, b) => a.at.localeCompare(b.at)),
  )
  const [readIds, setReadIds] = useState(args.activityReadIds ?? [])
  const [seenAt, setSeenAt] = useState(args.activitySeenAt)
  const [value, setValue] = useState<ActivityValue>(() =>
    args.schemas
      ? defaultActivityValue(args.schemas.activity)
      : { filters: {} },
  )
  const [groups, setGroups] = useState(args.groups)
  const [properties, setProperties] = useState(args.properties)
  const [title, setTitle] = useState(args.title)
  const [loaded, setLoaded] = useState(activitiesPerLoad)

  const visible = applyFilters(activities, value)

  return {
    ...args,
    activities: applySort(visible.slice(-loaded), value),
    activityCount: activities.length,
    activityReadIds: readIds,
    activitySeenAt: seenAt,
    activityValue: value,
    groups,
    onActivityEntryRead: (id) => {
      setReadIds((current) => [...current, id])
      args.onActivityEntryRead?.(id)
    },
    onActivityLoadMore:
      visible.length > loaded
        ? () => {
            setLoaded(loaded + activitiesPerLoad)
            args.onActivityLoadMore?.()
          }
        : undefined,
    onActivityRead: () => {
      setSeenAt(writtenAt)
      args.onActivityRead?.()
    },
    onActivityValueChange: (next) => {
      setValue(next)
      args.onActivityValueChange?.(next)
    },
    onComment: (body) => {
      setActivities((current) => [
        ...current,
        {
          actor: writer,
          at: writtenAt,
          body,
          id: `comment-${current.length + 1}`,
          kind: 'comment',
        },
      ])
      setSeenAt(writtenAt)
      return args.onComment?.(body)
    },
    onGroupsChange: (next, details) => {
      setGroups(next)
      args.onGroupsChange?.(next, details)
    },
    onItemAction: args.onItemAction
      ? (group, id, action, choice) => {
          if (choice !== undefined)
            setGroups((current) => ({
              ...current,
              [group]: (
                (current?.[group] ?? []) as readonly RecordGroupListItem[]
              ).map((item) =>
                item.id === id
                  ? {
                      ...item,
                      actionValues: { ...item.actionValues, [action]: choice },
                    }
                  : item,
              ),
            }))
          args.onItemAction?.(group, id, action, choice)
        }
      : undefined,
    onItemCheckedChange: (group, id, checked) => {
      setGroups((current) => ({
        ...current,
        [group]: (
          (current?.[group] ?? []) as readonly RecordGroupListItem[]
        ).map((item) =>
          item.id === id
            ? { ...item, checked, section: checked ? 'done' : 'upcoming' }
            : item,
        ),
      }))
      args.onItemCheckedChange?.(group, id, checked)
    },
    onPropertiesChange: (next, details) => {
      setProperties(next)
      args.onPropertiesChange?.(next, details)
    },
    onReply: (commentId, body) => {
      setActivities((current) =>
        current.map((entry) =>
          entry.id === commentId && entry.kind === 'comment'
            ? {
                ...entry,
                replies: [
                  ...(entry.replies ?? []),
                  {
                    actor: writer,
                    at: writtenAt,
                    body,
                    id: `${commentId}-${(entry.replies?.length ?? 0) + 1}`,
                    kind: 'comment',
                    verb: 'respondeu',
                  },
                ],
              }
            : entry,
        ),
      )
      return args.onReply?.(commentId, body)
    },
    onTitleChange: args.onTitleChange
      ? (next) => {
          setTitle(next)
          args.onTitleChange?.(next)
        }
      : undefined,
    properties,
    title: args.onTitleChange ? title : args.title,
  }
}

/** The page inside the main region of an app, with its height. */
export function RecordSingleCanvas<P extends object>({
  block: Block,
  props,
}: Readonly<{ block: ComponentType<P>; props: object }>) {
  return (
    <main className="flex h-dvh flex-col">
      <ScrollArea className="min-h-0 flex-1">
        <Block {...(props as P)} />
      </ScrollArea>
    </main>
  )
}

/** Mounts a record page with its state and the activity of `record` from the mocked server. */
export function StatefulRecordSingle<P extends object>({
  args,
  block,
  record,
}: Readonly<{ args: P; block: ComponentType<P>; record: string }>) {
  const props = useRecordActivity(
    record,
    useRecordSingle(args as unknown as PageArgs),
  )
  return <RecordSingleCanvas block={block} props={props} />
}

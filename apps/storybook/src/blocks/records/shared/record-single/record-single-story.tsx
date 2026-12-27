import type { ArgTypes } from '@storybook/react-vite'
import type {
  RecordSingleSchemas,
  RecordSingleViewsProps,
} from '@tc96/blocks/records/shared/record-single/types'
import {
  type ActivityEntry,
  type ActivityValue,
  type RecordGroupListItem,
} from '@tc96/patterns'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { type ComponentType, useState } from 'react'
import { fn } from 'storybook/test'
import { marina, now, people, viewer } from './record-single-data.ts'
import { recordSinglePtBr } from './record-single-texts.ts'

export const recordSingleArgs = {
  ...recordSinglePtBr,
  now,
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

export type PageArgs = RecordSingleViewsProps<RecordSingleSchemas, string>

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

/** Keeps in state what an app would keep in its data and in the address. A row of `attention`, and the `open` command of its menu, opens the view of the same id. */
export function useRecordSingle(args: PageArgs): PageArgs {
  const [activities, setActivities] = useState(() =>
    [...(args.activities ?? [])].sort((a, b) => a.at.localeCompare(b.at)),
  )
  const [seenAt, setSeenAt] = useState(args.activitySeenAt)
  const [value, setValue] = useState<ActivityValue>({ filters: {} })
  const [groups, setGroups] = useState(args.groups)
  const [properties, setProperties] = useState(args.properties)
  const [view, setView] = useState(args.view ?? 'overview')

  return {
    ...args,
    activities: applyFilters(activities, value),
    activityCount: activities.length,
    activitySeenAt: seenAt,
    activityValue: value,
    groups,
    onActivityRead: () => {
      setSeenAt(now.toISOString())
      args.onActivityRead?.()
    },
    onActivityValueChange: (next) => {
      setValue(next)
      args.onActivityValueChange?.(next)
    },
    onAttentionAction: (id, action) => {
      if (action === 'open') setView(id)
      args.onAttentionAction?.(id, action)
    },
    onAttentionSelect: (id) => {
      setView(id)
      args.onAttentionSelect?.(id)
    },
    onComment: (body) => {
      setActivities((current) => [
        ...current,
        {
          actor: marina,
          at: now.toISOString(),
          body,
          id: `comment-${current.length + 1}`,
          kind: 'comment',
        },
      ])
      setSeenAt(now.toISOString())
      return args.onComment?.(body)
    },
    onGroupsChange: (next, details) => {
      setGroups(next)
      args.onGroupsChange?.(next, details)
    },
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
                    actor: marina,
                    at: now.toISOString(),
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
    onViewChange: (next) => {
      setView(next)
      args.onViewChange?.(next)
    },
    properties,
    recentActivities: applyFilters(activities, value).slice(-5),
    view,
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

/** Mounts a record page with its state. */
export function StatefulRecordSingle<P extends object>({
  args,
  block,
}: Readonly<{ args: P; block: ComponentType<P> }>) {
  const props = useRecordSingle(args as unknown as PageArgs)
  return <RecordSingleCanvas block={block} props={props} />
}

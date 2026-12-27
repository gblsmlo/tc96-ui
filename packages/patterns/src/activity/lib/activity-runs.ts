import {
  type ActivityDefinition,
  type ActivityEntry,
  resolveConnectorState,
} from './activity-schema'

function isUpdate(schema: ActivityDefinition, entry: ActivityEntry): boolean {
  if (entry.kind === 'comment') return false
  return !(
    entry.kind === 'connector' &&
    resolveConnectorState(schema, entry.state).category === 'blocked'
  )
}

/** Splits entries into runs, in the order received: the updates in a row share one, and each comment and each failed connector action has its own. */
export function splitActivityRuns<D extends ActivityDefinition>(
  schema: D,
  entries: readonly ActivityEntry<D>[],
): readonly (readonly ActivityEntry<D>[])[]
export function splitActivityRuns(
  schema: ActivityDefinition,
  entries: readonly ActivityEntry[],
): readonly (readonly ActivityEntry[])[] {
  const runs: ActivityEntry[][] = []
  let open: ActivityEntry[] | undefined
  for (const entry of entries) {
    if (!isUpdate(schema, entry)) {
      runs.push([entry])
      open = undefined
    } else if (open) {
      open.push(entry)
    } else {
      open = [entry]
      runs.push(open)
    }
  }
  return runs
}

/** Lists who made the entries, by label and without repeats, in the order received. */
export function activityActorLabels<D extends ActivityDefinition>(
  schema: D,
  entries: readonly ActivityEntry<D>[],
): readonly string[]
export function activityActorLabels(
  schema: ActivityDefinition,
  entries: readonly ActivityEntry[],
): readonly string[] {
  const connectorLabel = (id: string) =>
    schema.connectors?.find((connector) => connector.id === id)?.label ?? id
  const labels = entries.map((entry) => {
    if (entry.kind === 'connector') return connectorLabel(entry.connector)
    return entry.actor.kind === 'connector'
      ? connectorLabel(entry.actor.connector)
      : entry.actor.label
  })
  return [...new Set(labels)]
}

export interface ActivitySplit<E> {
  readonly after: readonly E[]
  readonly before: readonly E[]
  /** How many of `unread` someone else made. */
  readonly count: number
  readonly unread: readonly E[]
}

/** Cuts the unread entries out of the list, from the first to the last one made after `seenAt` by someone other than the viewer, so the order received holds in either sort. */
export function splitUnreadActivities<D extends ActivityDefinition>(
  entries: readonly ActivityEntry<D>[],
  seenAt: string | undefined,
  viewerId: string | undefined,
): ActivitySplit<ActivityEntry<D>>
export function splitUnreadActivities(
  entries: readonly ActivityEntry[],
  seenAt: string | undefined,
  viewerId: string | undefined,
): ActivitySplit<ActivityEntry> {
  const seen = seenAt === undefined ? Number.NaN : Date.parse(seenAt)
  const isUnread = (entry: ActivityEntry) =>
    Date.parse(entry.at) > seen &&
    !(
      entry.kind !== 'connector' &&
      entry.actor.kind === 'person' &&
      entry.actor.id === viewerId
    )
  const first = entries.findIndex(isUnread)
  if (first < 0) return { after: [], before: entries, count: 0, unread: [] }
  const end = entries.length - [...entries].reverse().findIndex(isUnread)
  const unread = entries.slice(first, end)
  return {
    after: entries.slice(end),
    before: entries.slice(0, first),
    count: unread.filter(isUnread).length,
    unread,
  }
}

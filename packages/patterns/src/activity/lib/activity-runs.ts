import {
  type ActivityDefinition,
  type ActivityEntry,
  resolveConnectorState,
} from './activity-schema'

function isUpdate(schema: ActivityDefinition, entry: ActivityEntry): boolean {
  if (entry.kind === 'comment') return false
  return !(
    entry.kind === 'connector' &&
    (entry.body !== undefined ||
      resolveConnectorState(schema, entry.state).category === 'blocked')
  )
}

/** Splits entries into runs, in the order received: the updates in a row share one, and each comment, each failed connector action and each one with a `body` has its own. */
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

/** Gives the ids of what someone other than the viewer did after `seenAt`, without the ones in `readIds`. */
export function unreadActivityIds<D extends ActivityDefinition>(
  entries: readonly ActivityEntry<D>[],
  seenAt: string | undefined,
  viewerId: string | undefined,
  readIds?: readonly string[],
): ReadonlySet<string>
export function unreadActivityIds(
  entries: readonly ActivityEntry[],
  seenAt: string | undefined,
  viewerId: string | undefined,
  readIds: readonly string[] = [],
): ReadonlySet<string> {
  const seen = seenAt === undefined ? Number.NaN : Date.parse(seenAt)
  return new Set(
    entries
      .filter(
        (entry) =>
          Date.parse(entry.at) > seen &&
          !readIds.includes(entry.id) &&
          !(
            entry.kind !== 'connector' &&
            entry.actor.kind === 'person' &&
            entry.actor.id === viewerId
          ),
      )
      .map(({ id }) => id),
  )
}

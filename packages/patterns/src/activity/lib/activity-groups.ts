import type {
  ActivityDefinition,
  ActivityEntry,
  ActivityGroupBy,
} from './activity-schema'

export interface ActivityEntryGroup<E> {
  readonly entries: readonly E[]
  readonly key: string
  readonly label: string
}

function groupOf(
  schema: ActivityDefinition,
  entry: ActivityEntry,
  groupBy: 'actor' | 'kind',
): { readonly key: string; readonly label: string } {
  if (groupBy === 'kind') {
    return {
      key: entry.kind,
      label: schema.labels.kind?.[entry.kind] ?? entry.kind,
    }
  }
  const actor = entry.kind === 'connector' ? entry : entry.actor
  if (actor.kind === 'connector') {
    const { connector } = actor
    return {
      key: `connector:${connector}`,
      label:
        schema.connectors?.find(({ id }) => id === connector)?.label ??
        connector,
    }
  }
  return { key: `${actor.kind}:${actor.id}`, label: actor.label }
}

/** Gathers the entries of each person, system and connector, or of each kind, in one group. The groups and their entries keep the order received. */
export function groupActivitiesBy<D extends ActivityDefinition>(
  schema: D,
  entries: readonly ActivityEntry<D>[],
  groupBy: Extract<ActivityGroupBy, 'actor' | 'kind'>,
): readonly ActivityEntryGroup<ActivityEntry<D>>[]
export function groupActivitiesBy(
  schema: ActivityDefinition,
  entries: readonly ActivityEntry[],
  groupBy: Extract<ActivityGroupBy, 'actor' | 'kind'>,
): readonly ActivityEntryGroup<ActivityEntry>[] {
  const groups = new Map<
    string,
    { entries: ActivityEntry[]; key: string; label: string }
  >()
  for (const entry of entries) {
    const { key, label } = groupOf(schema, entry, groupBy)
    const group = groups.get(key)
    if (group) group.entries.push(entry)
    else groups.set(key, { entries: [entry], key, label })
  }
  return [...groups.values()]
}

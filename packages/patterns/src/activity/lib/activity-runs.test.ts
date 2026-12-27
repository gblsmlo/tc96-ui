import { describe, expect, test } from 'bun:test'
import {
  activityActorLabels,
  splitActivityRuns,
  splitUnreadActivities,
} from './activity-runs'
import { type ActivityEntry, defineActivity } from './activity-schema'

const schema = defineActivity({
  version: 1,
  labels: { title: 'Activity', filter: 'Filter', empty: 'Nothing yet' },
  connectors: [{ id: 'gmail', label: 'Gmail' }],
  connectorStates: [
    { id: 'sent', category: 'done' },
    { id: 'failed', category: 'failed' },
  ],
})

type Entry = ActivityEntry<typeof schema>

const ana = { id: 'ana', kind: 'person', label: 'Ana' } as const
const bia = { id: 'bia', kind: 'person', label: 'Bia' } as const

const action = (
  id: string,
  at: string,
  actor = ana as typeof ana | typeof bia,
) => ({ actor, at, id, kind: 'action', verb: 'changed' }) satisfies Entry

const comment = (id: string, at: string) =>
  ({ actor: bia, at, body: 'Hi', id, kind: 'comment' }) satisfies Entry

const mail = (id: string, at: string, state: 'failed' | 'sent') =>
  ({
    at,
    connector: 'gmail',
    id,
    kind: 'connector',
    state,
    verb: 'sent',
  }) satisfies Entry

const at = (hour: number) =>
  `2026-12-06T${String(hour).padStart(2, '0')}:00:00.000Z`

const idsOf = (entries: readonly { readonly id: string }[]) =>
  entries.map(({ id }) => id)

describe('splitActivityRuns', () => {
  test('joins the updates in a row and leaves comments and failures alone', () => {
    const runs = splitActivityRuns(schema, [
      action('a', at(1)),
      mail('b', at(2), 'sent'),
      comment('c', at(3)),
      action('d', at(4)),
      mail('e', at(5), 'failed'),
      action('f', at(6)),
    ])
    expect(runs.map(idsOf)).toEqual([['a', 'b'], ['c'], ['d'], ['e'], ['f']])
  })
})

describe('activityActorLabels', () => {
  test('names people and connectors once each', () => {
    expect(
      activityActorLabels(schema, [
        action('a', at(1)),
        mail('b', at(2), 'sent'),
        action('c', at(3)),
      ]),
    ).toEqual(['Ana', 'Gmail'])
  })
})

describe('splitUnreadActivities', () => {
  const entries = [
    comment('old', at(1)),
    action('mine-before', at(3)),
    comment('new', at(4)),
    action('mine-between', at(5)),
    mail('newest', at(6), 'sent'),
    action('mine-after', at(7)),
  ]

  test('counts only what others did after the last visit', () => {
    const split = splitUnreadActivities(entries, at(2), 'ana')
    expect(idsOf(split.before)).toEqual(['old', 'mine-before'])
    expect(idsOf(split.unread)).toEqual(['new', 'mine-between', 'newest'])
    expect(idsOf(split.after)).toEqual(['mine-after'])
    expect(split.count).toBe(2)
  })

  test('keeps the order received when the newest come first', () => {
    const split = splitUnreadActivities([...entries].reverse(), at(2), 'ana')
    expect(idsOf(split.before)).toEqual(['mine-after'])
    expect(idsOf(split.unread)).toEqual(['newest', 'mine-between', 'new'])
    expect(idsOf(split.after)).toEqual(['mine-before', 'old'])
  })

  test('has nothing unread without a last visit or after it', () => {
    for (const seenAt of [undefined, at(8)]) {
      const split = splitUnreadActivities(entries, seenAt, 'ana')
      expect(split.before).toBe(entries)
      expect(split.unread).toEqual([])
      expect(split.count).toBe(0)
    }
  })
})

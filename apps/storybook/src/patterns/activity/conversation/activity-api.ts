import type { ActivityEntry } from '@tc96/patterns'
import { delay, http, HttpResponse } from 'msw'
import { activityArgs, entries } from '../activity-fixtures.tsx'

export type RecordActivitySchema = typeof activityArgs.schema
export type RecordActivityEntry = ActivityEntry<RecordActivitySchema>

export interface RecordActivityState {
  /** Newest first. */
  readonly entries: readonly RecordActivityEntry[]
  readonly seenAt: string
  readonly version: number
}

export type ActivityCommand =
  | {
      readonly body: string
      readonly replyTo?: string
      readonly type: 'comment'
    }
  | { readonly entryId: string; readonly type: 'retry' }
  | { readonly type: 'see' }

export interface ActivityIntent {
  readonly command: ActivityCommand
  readonly key: string
}

interface ActivityWrite extends ActivityIntent {
  readonly expectedVersion: number
}

export const me = {
  id: 'rafael',
  kind: 'person',
  label: 'Rafael Souza',
} as const

const sentAt = activityArgs.now.toISOString()

const question: RecordActivityEntry = {
  actor: me,
  at: '2026-12-05T20:00:00.000Z',
  body: '@Marina Alves, pode confirmar com o Carlos o horário da audiência?',
  id: 'question',
  kind: 'comment',
}

const seed: RecordActivityState = {
  entries: [...entries, question].sort((a, b) => b.at.localeCompare(a.at)),
  seenAt: '2026-12-06T16:30:00.000Z',
  version: 1,
}

const hasEntry = (state: RecordActivityState, id: string) =>
  state.entries.some(
    (entry) =>
      entry.id === id ||
      (entry.kind === 'comment' &&
        entry.replies?.some((reply) => reply.id === id)),
  )

/** The state after an intent. The screen predicts with it and the mocked server applies it; the same intent twice changes nothing. */
export function applyIntent(
  state: RecordActivityState,
  { command, key }: ActivityIntent,
): RecordActivityState {
  switch (command.type) {
    case 'comment': {
      if (hasEntry(state, key)) return state
      const { body, replyTo } = command
      const comment = {
        actor: me,
        at: sentAt,
        body,
        id: key,
        kind: 'comment',
      } as const
      return {
        ...state,
        entries: replyTo
          ? state.entries.map((entry) =>
              entry.id === replyTo && entry.kind === 'comment'
                ? {
                    ...entry,
                    replies: [
                      ...(entry.replies ?? []),
                      { ...comment, verb: 'respondeu' },
                    ],
                  }
                : entry,
            )
          : [comment, ...state.entries],
        seenAt: sentAt,
      }
    }
    case 'retry':
      return {
        ...state,
        entries: state.entries.map((entry) =>
          entry.id === command.entryId && entry.kind === 'connector'
            ? {
                ...entry,
                detail: 'Audiência em 10/12 às 14:00',
                state: 'scheduled',
                verb: 'criou',
              }
            : entry,
        ),
      }
    case 'see':
      return { ...state, seenAt: sentAt }
  }
}

export const recordActivityPath = (record: string) =>
  `/api/records/${record}/activity`

const latency = 600

/** The endpoints of the activity of one record, in memory: a reload starts over from the mocks of the pattern. A write with `?fail=1` answers 503. */
export function recordActivityHandlers(record: string) {
  const path = recordActivityPath(record)
  const applied = new Set<string>()
  let stored = seed
  return [
    http.get(path, async () => {
      await delay(latency)
      return HttpResponse.json(stored)
    }),
    http.post(path, async ({ request }) => {
      const { expectedVersion, ...intent } =
        (await request.json()) as ActivityWrite
      await delay(latency)
      if (new URL(request.url).searchParams.has('fail'))
        return new HttpResponse(null, { status: 503 })
      if (applied.has(intent.key)) return HttpResponse.json(stored)
      if (expectedVersion !== stored.version)
        return HttpResponse.json({ refusal: 'conflict' }, { status: 409 })
      applied.add(intent.key)
      stored = { ...applyIntent(stored, intent), version: stored.version + 1 }
      return HttpResponse.json(stored)
    }),
  ]
}

import type { ActivityCommentEntry, ActivityEntry } from '@tc96/patterns'
import { delay, http, HttpResponse } from 'msw'
import { marina, now } from './record-single-data.ts'

export interface RecordActivityPage {
  readonly entries: readonly ActivityEntry[]
  readonly hasMore: boolean
  readonly readIds: readonly string[]
  readonly seenAt?: string
}

export interface RecordActivitySeed {
  readonly entries: readonly ActivityEntry[]
  readonly seenAt?: string
}

export const recordActivityPath = (record: string) =>
  `/api/records/${record}/activity`

const latency = 400

const actorIdOf = (entry: ActivityEntry) =>
  'actor' in entry && 'id' in entry.actor ? entry.actor.id : undefined

/** The entries a query asks for: `kind` and `actor` repeat, one per chosen value, and `sort` is `newest` or `oldest`. */
function entriesOf(
  entries: readonly ActivityEntry[],
  query: URLSearchParams,
): readonly ActivityEntry[] {
  const kinds = query.getAll('kind')
  const actors = query.getAll('actor')
  const direction = query.get('sort') === 'oldest' ? 1 : -1
  return entries
    .filter(
      (entry) =>
        (kinds.length === 0 || kinds.includes(entry.kind)) &&
        (actors.length === 0 || actors.includes(actorIdOf(entry) ?? '')),
    )
    .sort((a, b) => direction * a.at.localeCompare(b.at))
}

/** The endpoints of the activity of one record, in memory: a reload starts over from `seed`. */
export function recordActivityHandlers(
  record: string,
  seed: RecordActivitySeed,
) {
  const path = recordActivityPath(record)
  let { entries, seenAt } = seed
  let readIds: readonly string[] = []
  let written = 0

  const commentFrom = async (
    request: Request,
  ): Promise<ActivityCommentEntry> => {
    const { body } = (await request.json()) as { body: string }
    written += 1
    return {
      actor: marina,
      at: new Date(now.getTime() + written).toISOString(),
      body,
      id: `written-${written}`,
      kind: 'comment',
    }
  }
  const done = () => new HttpResponse(null, { status: 204 })

  return [
    http.get(path, async ({ request }) => {
      const query = new URL(request.url).searchParams
      const limit = Number(query.get('limit'))
      const found = entriesOf(entries, query)
      await delay(latency)
      return HttpResponse.json({
        entries: found.slice(0, limit),
        hasMore: found.length > limit,
        readIds,
        seenAt,
      } satisfies RecordActivityPage)
    }),
    http.post(`${path}/comments`, async ({ request }) => {
      const comment = await commentFrom(request)
      await delay(latency)
      entries = [...entries, comment]
      return done()
    }),
    http.post(`${path}/comments/:id/replies`, async ({ params, request }) => {
      const reply = await commentFrom(request)
      await delay(latency)
      entries = entries.map((entry) =>
        entry.id === params.id && entry.kind === 'comment'
          ? {
              ...entry,
              replies: [
                ...(entry.replies ?? []),
                { ...reply, verb: 'respondeu' },
              ],
            }
          : entry,
      )
      return done()
    }),
    http.put(`${path}/seen`, () => {
      seenAt = now.toISOString()
      return done()
    }),
    http.put(`${path}/read/:id`, ({ params }) => {
      readIds = [...readIds, String(params.id)]
      return done()
    }),
  ]
}

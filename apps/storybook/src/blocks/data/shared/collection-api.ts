import { delay, http, HttpResponse } from 'msw'
import { mockTable } from '../../../mocks/database.ts'
import {
  type CollectionQuery,
  type CollectionRecord,
  type CollectionResource,
  type CollectionScreenAction,
  pageOf,
  reduceRecords,
} from './collection-resource.ts'
import type {
  CollectionSettings,
  StoredCollection,
  StoredCollectionView,
} from './collection-storage.ts'

export const collectionPath = (key: string) => `/api/collections/${key}`

const defaultLatency = 600

/** The endpoints that keep the preference and the saved views of one collection. Every write answers with what is stored after it. */
function settingsHandlers(
  key: string,
  initial: StoredCollection,
  latency: number,
) {
  const path = collectionPath(key)
  const table = mockTable<StoredCollection>(path, initial)
  const answer = async (stored: Promise<StoredCollection>) => {
    await delay(latency)
    return HttpResponse.json(await stored)
  }
  return [
    http.get(path, () => answer(table.read())),
    http.put(`${path}/preference`, async ({ request }) => {
      const preference = (await request.json()) as CollectionSettings
      return answer(table.update((stored) => ({ ...stored, preference })))
    }),
    http.put(`${path}/views/:id`, async ({ request }) => {
      const view = (await request.json()) as StoredCollectionView
      return answer(
        table.update((stored) => ({
          ...stored,
          views: stored.views.some(({ id }) => id === view.id)
            ? stored.views.map((other) => (other.id === view.id ? view : other))
            : [...stored.views, view],
        })),
      )
    }),
    http.delete(`${path}/views/:id`, ({ params }) =>
      answer(
        table.update((stored) => ({
          ...stored,
          views: stored.views.filter(({ id }) => id !== params.id),
        })),
      ),
    ),
  ]
}

/** The endpoints of the records of a resource and of the settings of its collection, over tables that outlive the page. */
export function collectionHandlers<TRecord extends CollectionRecord>(
  resource: CollectionResource<TRecord>,
  latency = defaultLatency,
) {
  const { definition, path, preference = null, records, views = [] } = resource
  const table = mockTable(path, records)
  return [
    http.get(path, async ({ request }) => {
      const query = new URL(request.url).searchParams.get('query')
      await delay(latency)
      return HttpResponse.json(
        pageOf(
          resource,
          await table.read(),
          JSON.parse(query ?? '{}') as CollectionQuery,
        ),
      )
    }),
    http.post(`${path}/actions`, async ({ request }) => {
      const action = (await request.json()) as CollectionScreenAction
      const refusal = resource.refusalOf?.(await table.read(), action)
      await delay(latency)
      if (refusal) return HttpResponse.json({ refusal }, { status: 409 })
      await table.update((stored) => reduceRecords(resource, stored, action))
      return new HttpResponse(null, { status: 204 })
    }),
    ...settingsHandlers(definition.key, { preference, views }, latency),
  ]
}

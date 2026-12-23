import { http, HttpResponse } from 'msw/http'
import type { Settings } from '../../api/settings.ts'
import { store } from '../store.ts'

export const settingsHandlers = [
  http.get('/api/settings', () => HttpResponse.json(store.settings)),
  http.patch('/api/settings', async ({ request }) => {
    Object.assign(store.settings, (await request.json()) as Partial<Settings>)
    return HttpResponse.json(store.settings)
  }),
]

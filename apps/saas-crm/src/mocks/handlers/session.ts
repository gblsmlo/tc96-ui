import { http, HttpResponse } from 'msw/http'

export const sessionHandlers = [
  http.post('/api/session', () =>
    HttpResponse.json({ name: 'Marina Costa' }, { status: 201 }),
  ),
]

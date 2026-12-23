import { http, HttpResponse } from 'msw/http'
import type { Notification } from '../../domain/types.ts'
import { requireFound, requirePerson } from '../access.ts'
import { store } from '../store.ts'

const mine = () => {
  const { id } = requirePerson()
  return store.notifications.filter(({ personId }) => personId === id)
}

export const notificationHandlers = [
  http.get('/api/notifications', () => HttpResponse.json(mine())),
  http.patch('/api/notifications/:id', async ({ params, request }) => {
    const notification = requireFound(
      mine().find(({ id }) => id === params.id),
      'Notificação não encontrada.',
    )
    const { read } = (await request.json()) as Pick<Notification, 'read'>
    notification.read = read
    return HttpResponse.json(notification)
  }),
  http.post('/api/notifications/read-all', () => {
    for (const notification of mine()) notification.read = true
    return HttpResponse.json(mine())
  }),
]

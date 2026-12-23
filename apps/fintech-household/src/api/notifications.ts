import { queryOptions } from '@tanstack/react-query'
import type { Notification } from '../domain/types.ts'
import { request, send } from './http.ts'

/** The notifications belong to the person and come from every workspace they see. */
export const notificationsQuery = queryOptions({
  queryFn: ({ signal }) =>
    request<Notification[]>('/api/notifications', { signal }),
  queryKey: ['notifications'],
})

export const markNotification = ({
  id,
  read,
}: Pick<Notification, 'id' | 'read'>) =>
  send<Notification>('PATCH', `/api/notifications/${id}`, { read })

export const markAllNotificationsRead = () =>
  send<Notification[]>('POST', '/api/notifications/read-all')

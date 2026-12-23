import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import {
  markAllNotificationsRead,
  markNotification,
  notificationsQuery,
} from '../api/notifications.ts'
import type { Notification } from '../domain/types.ts'
import { useChangeWorkspace, useSession } from './session.tsx'

const { queryKey } = notificationsQuery

/** What the bell and the page of notifications do with them. */
export function useNotifications() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { workspaceId } = useSession()
  const changeWorkspace = useChangeWorkspace()
  const query = useQuery(notificationsQuery)

  const mark = useMutation({
    mutationFn: markNotification,
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })
  const markAll = useMutation({
    mutationFn: markAllNotificationsRead,
    onSuccess: (notifications) => {
      queryClient.setQueryData(queryKey, notifications)
    },
  })

  /** Reads it and opens its page, in the workspace it came from. */
  const open = (notification: Notification) => {
    const { href, id, read } = notification
    if (!read) mark.mutate({ id, read: true })
    if (notification.workspaceId === workspaceId) void navigate({ href })
    else
      changeWorkspace.mutate(notification.workspaceId, {
        onSuccess: () => void navigate({ href }),
      })
  }

  return {
    error: mark.error ?? markAll.error ?? changeWorkspace.error,
    mark: mark.mutate,
    markAllRead: () => markAll.mutate(),
    open,
    query,
  }
}

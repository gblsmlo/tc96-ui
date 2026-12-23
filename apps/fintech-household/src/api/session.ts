import { queryOptions } from '@tanstack/react-query'
import type { Session } from '../domain/types.ts'
import { request, send } from './http.ts'

export interface Credentials {
  email: string
  password: string
}

export const sessionQuery = queryOptions({
  queryFn: ({ signal }) => request<Session>('/api/session', { signal }),
  queryKey: ['session'],
})

export const signIn = (credentials: Credentials) =>
  send<{ name: string }>('POST', '/api/session', credentials)

export const changeWorkspace = (workspaceId: string) =>
  send<Session>('PATCH', '/api/session', { workspaceId })

export const signOut = () => send<null>('DELETE', '/api/session')

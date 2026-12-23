import { queryOptions } from '@tanstack/react-query'
import { request, send } from './http.ts'

export interface WorkspaceDetails {
  name: string
  slug: string
  supportEmail: string
}

export interface WorkspacePreferences {
  currency: string
  landingView: string
  weeklyDigest: boolean
}

export interface Settings {
  details: WorkspaceDetails
  preferences: WorkspacePreferences
}

export const settingsQuery = queryOptions({
  queryFn: () => request<Settings>('/api/settings'),
  queryKey: ['settings'],
})

export const changeSettings = (values: Partial<Settings>) =>
  send<Settings>('PATCH', '/api/settings', values)

import type { ReactNode } from 'react'

export const STATE_SURFACE_KINDS = [
  'empty',
  'no-result',
  'error',
  'permission',
  'not-found',
] as const

export type StateSurfaceKind = (typeof STATE_SURFACE_KINDS)[number]

export type StateSurfaceRole = 'alert' | 'status'

export const STATE_SURFACE_ROLES = {
  empty: 'status',
  error: 'alert',
  'no-result': 'status',
  'not-found': 'status',
  permission: 'alert',
} as const satisfies Record<StateSurfaceKind, StateSurfaceRole>

export const STATE_SURFACE_ICON_COLORS: Partial<
  Record<StateSurfaceKind, string>
> = {
  error: 'var(--destructive)',
  permission: 'var(--destructive)',
}

export interface StateSurfaceProps {
  /** Consumer content in a row under the text, such as buttons; without it no row renders. */
  actions?: ReactNode
  /** Classes added to the root after its base classes. */
  className?: string
  /** Text under the title; there is no default text. */
  description: ReactNode
  /** Replaces the icon inside the frame; `null` removes the frame. */
  icon?: ReactNode
  /** Sets the role, the default icon and the color of the frame. */
  kind: StateSurfaceKind
  /** Title of the surface; there is no default text. */
  title: ReactNode
}

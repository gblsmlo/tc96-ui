export const stateSurfaceKindNames = [
  'empty',
  'no-result',
  'error',
  'permission',
  'not-found',
] as const
export type StateSurfaceContractKind = (typeof stateSurfaceKindNames)[number]

/** How a screen reader treats each kind: `alert` for a problem, `status` for the rest. */
export const stateSurfaceKindRoles = {
  empty: 'status',
  error: 'alert',
  'no-result': 'status',
  'not-found': 'status',
  permission: 'alert',
} as const satisfies Record<StateSurfaceContractKind, 'alert' | 'status'>

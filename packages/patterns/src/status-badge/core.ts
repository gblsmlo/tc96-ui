/** What a status means. The text of the badge never decides it. */
export const statusTypes = [
  'default',
  'plan',
  'run',
  'success',
  'warning',
  'error',
] as const

export type StatusType = (typeof statusTypes)[number]

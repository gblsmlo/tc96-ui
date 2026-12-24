import type { ReactNode } from 'react'

/** Whether a slot draws something: `false`, `null` and `''` are what `condition && node` leaves behind, and `0` is content. */
export const isShown = (node: ReactNode): boolean =>
  node !== undefined &&
  node !== null &&
  node !== '' &&
  typeof node !== 'boolean'

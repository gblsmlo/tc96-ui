import { statusAppearance } from '@tc96/ui/lib/vocabulary'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Projects2Status } from './types'

export const projects2Statuses: readonly Projects2Status[] = [
  'backlog',
  'todo',
  'in-progress',
  'in-review',
  'done',
]

export const projects2StatusAppearance: Record<
  Projects2Status,
  DataOptionAppearance
> = statusAppearance

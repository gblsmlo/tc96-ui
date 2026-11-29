import { statusAppearance } from '@tc96/ui/lib/vocabulary'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Projects1Status } from './types'

export const projects1Statuses: readonly Projects1Status[] = [
  'backlog',
  'todo',
  'in-progress',
  'in-review',
  'done',
]

export const projects1StatusAppearance: Record<
  Projects1Status,
  DataOptionAppearance
> = statusAppearance

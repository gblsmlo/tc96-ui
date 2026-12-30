import {
  type PriorityLevel,
  priorityAppearance,
  priorityLevels,
} from '@tc96/primitives/lib/vocabulary'
import type { DataOptionAppearance } from './types'

export type DataPriority = Exclude<PriorityLevel, 'none'>

export const dataPriorities: readonly DataPriority[] = priorityLevels.filter(
  (level): level is DataPriority => level !== 'none',
)

export const dataPriorityAppearance: Record<
  DataPriority,
  DataOptionAppearance
> = priorityAppearance

import { statusLabels } from '@tc96/primitives/lib/vocabulary'
import type { GamificationWidget5Labels } from './types'

export const defaultGamificationWidget5Labels: Omit<
  GamificationWidget5Labels,
  'errorDescription' | 'retry'
> = {
  done: statusLabels.done,
  empty: 'No quests',
  errorTitle: 'Could not load the quests',
  loading: 'Loading the quests',
}

import { defaultInlineLoadLabels } from '../shared/inline-load-state'
import type { GamificationWidget3Labels } from './types'

export const defaultGamificationWidget3Labels: GamificationWidget3Labels = {
  ...defaultInlineLoadLabels,
  errorTitle: 'Could not load the score',
  loading: 'Loading the score',
}

import type { EmptyState2Labels } from './types'

export const defaultEmptyState2Labels: EmptyState2Labels = {
  clear: 'Clear search',
  description: 'Check the spelling or try shorter, more general terms.',
  suggestions: 'Try searching for',
  title: (query) => `No results for “${query}”`,
}

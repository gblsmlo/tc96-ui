import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import type { SupportRuleRow } from './types'

export const support2Definition = defineCollection({
  key: 'support-rules',
  record: {
    type: collectionType<SupportRuleRow>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  reorder: true,
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  density: true,
  defaults: { pageSize: 20 },
  columns: [
    { id: 'rank', size: 56, loading: 'text' },
    { id: 'rule', size: 280, loading: 'title' },
    { id: 'scope', size: 130, loading: 'badge' },
    { id: 'condition', size: 200, loading: 'text' },
    { id: 'effect', size: 200, loading: 'text' },
    { id: 'matches', size: 150, loading: 'text' },
    { id: 'enabled', size: 100, loading: 'control' },
  ],
  edits: ['enabled'],
  events: { resetOrder: collectionType<null>() },
  labels: {
    columns: {
      rank: '#',
      rule: 'Rule',
      scope: 'Scope',
      condition: 'When',
      effect: 'Then',
      matches: 'Matches',
      enabled: 'Active',
    },
  },
  texts: {
    empty: 'No routing rules.',
    emptyFiltered: 'No routing rules.',
    enabledFor: 'Enable the rule {label}',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the rules',
    loading: 'Loading rules',
    matchesIn: '{matches} matches in the last 7 days',
    pagination: 'Routing rules pagination',
    period: '7d',
    reorder: {
      cancel: 'Move of the rule {label} canceled.',
      column: 'Reorder',
      drop: 'Rule {label} dropped at position {position} of {total}.',
      handle: 'Drag to reorder the rule {label}',
      instructions:
        'Press space to pick the rule up, use the arrow keys to move it, space to drop it and Esc to cancel.',
      over: 'Rule {label} over position {position} of {total}.',
      start: 'Rule {label} picked up at position {position} of {total}.',
    },
    resetOrder: 'Restore order',
    retry: 'Try again',
    title: 'Routing rules',
    toolbar: 'Routing rule controls',
  },
})

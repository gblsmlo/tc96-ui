import { expect, test } from 'bun:test'
import { defineSummary, type SummaryDefinition } from './summary-schema'

const labels = {
  empty: 'No data yet',
  errorDescription: 'Try again.',
  errorTitle: 'Could not load',
  loading: 'Loading',
  retry: 'Try again',
}
const stat = { icon: 'cost', id: 'cost', kind: 'trend', label: 'Cost' } as const
const split = {
  icon: 'tasks',
  id: 'tasks',
  kind: 'split',
  label: 'Tasks',
  parts: [
    { id: 'late', tone: 'danger' },
    { id: 'late', tone: 'neutral' },
  ],
} as const

test.each<[string, SummaryDefinition['stats'], string]>([
  ['no stat', [], 'a summary has no stat'],
  ['a repeated stat', [stat, stat], 'duplicate stat "cost"'],
  ['an empty id', [{ ...stat, id: '' }], 'a stat has an empty id'],
  ['a repeated part', [split], 'duplicate part of "tasks" "late"'],
])('refuses a schema with %s', (_, stats, message) => {
  expect(() => defineSummary({ labels, stats, title: 'Summary' })).toThrow(
    message,
  )
})

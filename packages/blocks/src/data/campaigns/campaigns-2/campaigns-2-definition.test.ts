import { expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { campaigns2Definition } from './campaigns-2-definition'

it('stays React-free across its module graph', () => {
  for (const file of [
    './campaigns-2-definition.ts',
    './campaigns-options.ts',
    './types.ts',
    '../shared/campaigns-texts.ts',
    '../shared/types.ts',
  ])
    expect(readFileSync(new URL(file, import.meta.url), 'utf8')).not.toMatch(
      /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
    )
})

it('repeats the vocabulary labels it cannot import', () => {
  const { columns, filters, options } = campaigns2Definition.labels
  expect(columns.status).toBe(propertyLabels.status)
  expect(filters.status).toBe(propertyLabels.status)
  expect<string>(options.status.active).toBe(stateLabels.active)
})

import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { campaigns3Definition } from './campaigns-3-definition'

describe('campaigns3Definition', () => {
  it('stays React-free across its module graph', () => {
    for (const file of [
      './campaigns-3-definition.ts',
      './campaigns-options.ts',
      './types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/primitives\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary labels it cannot import', () => {
    const { columns, filters, options } = campaigns3Definition.labels
    expect(columns.status).toBe(propertyLabels.status)
    expect(filters.status).toBe(propertyLabels.status)
    expect<string>(options.status.active).toBe(stateLabels.active)
    expect<string>(options.status.draft).toBe(stateLabels.draft)
  })
})

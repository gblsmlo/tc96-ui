import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { agendaDefinition } from './agenda-definition'

describe('agendaDefinition', () => {
  it('stays React-free across its module graph', () => {
    for (const file of ['./agenda-definition.ts', './types.ts']) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary property labels it cannot import', () => {
    expect<string>(agendaDefinition.labels.columns.owner).toBe(
      propertyLabels.owner,
    )
    expect<string>(agendaDefinition.texts.kinds.deadline).toBe(
      propertyLabels.dueDate,
    )
    expect<string>(agendaDefinition.texts.kinds.due).toBe(propertyLabels.due)
  })
})

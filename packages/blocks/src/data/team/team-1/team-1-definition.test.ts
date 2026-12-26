import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { defaultDataPriorityLabels } from '../../shared/properties/data-priority'
import { teamCatalogsOf } from './team-catalogs'
import { team1Definition } from './team-1-definition'
import type { TeamMember } from './types'

describe('team1Definition', () => {
  it('stays React-free across its module graph', () => {
    for (const file of [
      './team-1-definition.ts',
      './team-catalogs.ts',
      './types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary priority labels it cannot import', () => {
    expect(propertyLabels.priority).toBe(
      team1Definition.labels.columns.priority,
    )
    expect(defaultDataPriorityLabels).toMatchObject(
      team1Definition.texts.priorities,
    )
  })

  it('starts on the table at the medium density, twenty rows per page, without location and priority', () => {
    const state = initialCollectionState(team1Definition)
    expect(state.layout).toBe('datatable')
    expect(state.density).toBe('medium')
    expect(state.pageSize).toBe(20)
    expect(team1Definition.pageSizes).toEqual([10, 20, 50])
    expect(state.sort).toBeNull()
    expect(state.visibleColumns).toEqual([
      'member',
      'role',
      'team',
      'rating',
      'lastSeen',
      'activity',
      'joined',
    ])
  })
})

describe('teamCatalogsOf', () => {
  const member = (id: string, role: string, team: string) =>
    ({
      id,
      role: { label: role },
      team: { members: [], name: team },
    }) as unknown as TeamMember

  it('lists each role and team once, in order of appearance', () => {
    expect(
      teamCatalogsOf([
        member('a', 'Editor', 'Produto'),
        member('b', 'Leitor', 'Suporte'),
        member('c', 'Editor', 'Produto'),
      ]),
    ).toEqual({
      roles: [
        { id: 'Editor', label: 'Editor' },
        { id: 'Leitor', label: 'Leitor' },
      ],
      teams: [
        { id: 'Produto', label: 'Produto' },
        { id: 'Suporte', label: 'Suporte' },
      ],
    })
  })
})

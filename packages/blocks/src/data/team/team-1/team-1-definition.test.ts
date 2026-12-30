import { describe, expect, it } from 'bun:test'
import { teamCatalogsOf } from './team-catalogs'
import type { TeamMember } from './types'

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

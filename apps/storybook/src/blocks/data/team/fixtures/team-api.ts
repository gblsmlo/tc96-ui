import type { TeamMember } from '@tc96/blocks/data/team/team-1'
import type { TeamWorkload } from '@tc96/blocks/data/team/team-2'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { team1DefinitionPtBr } from './team-1-definition-texts.ts'
import { team2DefinitionPtBr } from './team-2-definition-texts.ts'
import { teamWorkload } from './team-2.ts'
import { members } from './team.ts'

export const membersResource: CollectionResource<TeamMember> = {
  definition: team1DefinitionPtBr,
  fields: {
    member: 'name',
    role: ({ role }) => role.label,
    team: ({ team }) => team.name,
  },
  path: '/api/team/members',
  records: members,
}

const weekLoad = ({ weeks: [week] }: TeamWorkload) =>
  week && week.capacity > 0 ? week.planned / week.capacity : 0

const hasRoomBelow = 0.8

function loadLevel(member: TeamWorkload) {
  const load = weekLoad(member)
  if (load > 1) return 'over'
  return load < hasRoomBelow ? 'free' : 'balanced'
}

export const workloadResource: CollectionResource<TeamWorkload> = {
  definition: team2DefinitionPtBr,
  fields: { load: weekLoad, member: 'name' },
  matches: (member, _filter, value) => loadLevel(member) === value,
  path: '/api/team/workload',
  records: teamWorkload,
}

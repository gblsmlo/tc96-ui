import type { TeamMember } from '@tc96/blocks/data/team/team-1'
import type { TeamWorkload } from '@tc96/blocks/data/team/team-2'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { teamWorkload } from './team-2.ts'
import { members } from './team.ts'
import { team1Definition } from '@tc96/blocks/data/team/team-1'
import { withTexts } from '@tc96/core/texts'
import { team1Texts, team2Texts } from '@tc96/locales/pt-BR/blocks/data/team'
import { team2Definition } from '@tc96/blocks/data/team/team-2'

export const membersResource: CollectionResource<TeamMember> = {
  definition: withTexts(team1Definition, team1Texts),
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
  definition: withTexts(team2Definition, team2Texts),
  fields: { load: weekLoad, member: 'name' },
  matches: (member, _filter, value) => loadLevel(member) === value,
  path: '/api/team/workload',
  records: teamWorkload,
}

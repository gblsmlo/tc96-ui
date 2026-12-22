import { IdentificationBadgeIcon, UsersThreeIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  TeamActivityCell,
  TeamJoinedCell,
  TeamLastSeenCell,
  TeamLocationCell,
  TeamMemberCell,
  TeamPriorityCell,
  TeamRatingCell,
  TeamRoleCell,
  TeamTeamCell,
} from './team-cells'
import { team1Definition } from './team-1-definition'
import { TeamShowPaused } from './team-slots'
import type { TeamPartsOptions } from './types'

export const team1Parts = defineCollectionParts<
  typeof team1Definition,
  TeamPartsOptions
>(team1Definition, {
  cells: {
    member: TeamMemberCell,
    role: TeamRoleCell,
    team: TeamTeamCell,
    rating: TeamRatingCell,
    lastSeen: TeamLastSeenCell,
    activity: TeamActivityCell,
    priority: TeamPriorityCell,
    location: TeamLocationCell,
    joined: TeamJoinedCell,
  },
  icons: { role: IdentificationBadgeIcon, team: UsersThreeIcon },
  slots: { toolbarStart: TeamShowPaused },
  options: {},
})

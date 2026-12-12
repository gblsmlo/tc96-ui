import { IdentificationBadgeIcon, UsersThreeIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/ui/patterns/collection/parts'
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
import { teamDefinition } from './team-definition'
import { TeamShowPaused } from './team-slots'
import type { TeamPartsOptions } from './types'

export const teamParts = defineCollectionParts<
  typeof teamDefinition,
  TeamPartsOptions
>(teamDefinition, {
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

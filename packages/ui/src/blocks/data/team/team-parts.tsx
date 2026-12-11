import { IdentificationBadgeIcon, UsersThreeIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/ui/patterns/collection-view/parts'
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
import { TeamPagination, TeamShowPaused } from './team-slots'
import { teamView } from './team-view'
import type { TeamPartsOptions } from './types'

export const teamParts = defineCollectionParts<
  typeof teamView,
  TeamPartsOptions
>(teamView, {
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
  slots: { footer: TeamPagination, toolbarStart: TeamShowPaused },
  options: { pageSizeOptions: [10, 20, 50] },
})

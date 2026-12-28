import {
  ArchiveIcon,
  HardDrivesIcon,
  PauseIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { agents1Definition } from './agents-1-definition'
import {
  AgentLastRunCell,
  AgentModelCell,
  AgentNameCell,
  AgentOwnerCell,
  AgentRuntimeCell,
  AgentStatusCell,
  AgentSuccessRateCell,
  AgentTeamCell,
} from './agents-cells'

export const agents1Parts = defineCollectionParts(agents1Definition, {
  cells: {
    agent: AgentNameCell,
    status: AgentStatusCell,
    runtime: AgentRuntimeCell,
    model: AgentModelCell,
    owner: AgentOwnerCell,
    team: AgentTeamCell,
    lastRun: AgentLastRunCell,
    successRate: AgentSuccessRateCell,
  },
  icons: {
    archive: ArchiveIcon,
    owner: propertyIcons.person,
    pause: PauseIcon,
    runtime: HardDrivesIcon,
    status: propertyIcons.status,
    team: UsersThreeIcon,
  },
})
